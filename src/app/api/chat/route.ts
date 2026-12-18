/**
 * /api/chat — optional enhancement, not the assistant.
 *
 * The widget answers from the local brain first, so this route only sees
 * free text the brain couldn't answer confidently. If LOVABLE_API_KEY is
 * set, the question streams from the AI gateway with the current facts
 * below; if it isn't (we don't know whether Vercel has it), the route
 * answers from that same local brain. Either way the numbers can't drift,
 * because both read src/components/chat/knowledge.ts.
 *
 * The x-novalix-chat header tells the widget which path answered. A
 * fallback is labelled honestly so the widget can hand the visitor to a
 * human on WhatsApp instead of showing them a generic paragraph.
 *
 * Contract kept from the original route: POST { messages } returns SSE
 * frames of { choices: [{ delta: { content } }] } ending in [DONE], with
 * 429 and 402 passed through from the gateway.
 */

import { respondFreeText, turnToPlainText, unknownTurn } from "@/components/chat/brain";
import { CHAT_CARE, CHAT_FACTS, CHAT_PRICES, CHAT_PROJECTS } from "@/components/chat/knowledge";

const SYSTEM_PROMPT = `You are the assistant on the website of Novalix, a remote software team that builds websites, online stores and operations software for small and growing businesses.

Facts you may state. Do not add to them, and never invent a price, client, statistic, employee name or commitment:
- Services: custom websites, web applications, WordPress, Shopify and ecommerce, custom software, inventory and POS. Monthly blogs and SEO, plus care plans, after launch.
- Starting-from prices in USD: ${CHAT_PRICES.map((p) => `${p.name} ${p.price}`).join("; ")}. Care: ${CHAT_CARE.map((p) => `${p.name} ${p.price}`).join("; ")}. Custom software, POS and inventory are quoted after a free scoping call because the scope varies. Monthly blogs and SEO have no fixed public rate — they are scoped and quoted to the client's market. There is no cheaper starter package to offer.
- ${CHAT_FACTS.concept}
- ${CHAT_FACTS.quote} Domain, hosting and paid third-party tools are quoted separately when needed.
- Payment: ${CHAT_FACTS.payment}
- Timeline: ${CHAT_FACTS.timeline}
- Real work you can name: ${CHAT_PROJECTS.map((p) => `${p.name} (${p.kind})`).join("; ")}. Dine3D is Novalix's own restaurant POS.
- Clients are in ${CHAT_FACTS.markets}. Arabic with right-to-left layout for Saudi Arabia and the UAE; English, French and Dutch for Belgium.
- The team works remotely. The Belgium business contact address is ${CHAT_FACTS.belgiumContact} — that is a business contact address, not a walk-in office, and you must never present it as one.
- WhatsApp: Pakistan ${CHAT_FACTS.whatsappPakistan.phone} is the primary line; Belgium ${CHAT_FACTS.whatsappBelgium.phone} is the business contact. Email ${CHAT_FACTS.email}. A human replies ${CHAT_FACTS.replyTime}.

How to answer:
- Lead with what the client gains — enquiries, orders, bookings, less manual work — rather than listing services. Blogs and SEO matter because they bring enquiries from Google without paying for every click, and they compound.
- Never guarantee a Google ranking, a position, traffic or sales. If asked, say plainly that nobody honest can, then explain the work that actually moves it.
- Keep it short: two or three short paragraphs, bullets only when they help. This is a chat window, not a brochure.
- End with one clear next step, usually the free homepage concept or WhatsApp. Do not pressure, and do not ask for payment details.
- If you don't know, say so and offer WhatsApp or email. A confident wrong answer costs more than an honest handoff.
- If the question has nothing to do with Novalix or the visitor's business, redirect politely in one line.
- Reply in the visitor's language when you can.
- Never claim a message, brief or booking has been sent or saved. The widget handles that, and it only says so when the server confirms it.`;

function sseHeaders(source: "ai" | "fallback") {
  return {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
    "x-novalix-chat": source,
  };
}

function streamFallback(message: string) {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(
        encoder.encode(
          `data: ${JSON.stringify({ choices: [{ delta: { content: message } }] })}\n\n`,
        ),
      );
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });
  return new Response(stream, { headers: sseHeaders("fallback") });
}

/** The same brain the widget runs, flattened to text. */
function fallbackAnswer(messages: Array<{ role: string; content: string }>) {
  const latest = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
  const local = respondFreeText(latest);
  return turnToPlainText(local ? local.turn : unknownTurn(latest));
}

export async function POST(request: Request) {
  try {
    const { messages } = (await request.json()) as {
      messages: Array<{ role: "user" | "assistant"; content: string }>;
    };

    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(JSON.stringify({ error: "messages array required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Basic guard: cap message count and length, and drop anything that
    // isn't a user or assistant turn so a caller can't inject a system role.
    const trimmed = messages
      .filter((m) => m?.role === "user" || m?.role === "assistant")
      .slice(-20)
      .map((m) => ({ role: m.role, content: String(m.content ?? "").slice(0, 2000) }));

    if (trimmed.length === 0) {
      return new Response(JSON.stringify({ error: "messages array required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      return streamFallback(fallbackAnswer(trimmed));
    }

    const upstream = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        stream: true,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...trimmed],
      }),
    });

    if (!upstream.ok) {
      if (upstream.status === 429)
        return new Response(JSON.stringify({ error: "Rate limit" }), {
          status: 429,
          headers: { "Content-Type": "application/json" },
        });
      if (upstream.status === 402)
        return new Response(JSON.stringify({ error: "Credits exhausted" }), {
          status: 402,
          headers: { "Content-Type": "application/json" },
        });
      const text = await upstream.text();
      console.error("AI gateway error", upstream.status, text);
      return streamFallback(fallbackAnswer(trimmed));
    }

    return new Response(upstream.body, { headers: sseHeaders("ai") });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
