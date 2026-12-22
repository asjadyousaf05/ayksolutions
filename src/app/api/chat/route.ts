/**
 * /api/chat — Groq-powered enhancement, not the whole assistant.
 *
 * The widget answers core questions from the local brain first (exact
 * prices, in the visitor's language), so this route only sees free text
 * the brain couldn't answer confidently. The Groq key lives ONLY in the
 * server environment (GROQ_API_KEY in Vercel) — never in client code,
 * never committed. If the key is missing or Groq is down, the route
 * answers from the same local brain and labels itself "fallback" via
 * the x-novalix-chat header, so the widget hands the visitor to a human
 * on WhatsApp instead of showing a generic paragraph.
 *
 * Contract: POST { messages, language?, pathname? } returns SSE frames
 * of { choices: [{ delta: { content } }] } ending in [DONE].
 */

import { respondFreeText, turnToPlainText, unknownTurn } from "@/components/chat/brain";
import {
  detectLanguage,
  localizedAnswer,
  localizedIntent,
  localizedUnknown,
  type ChatLanguage,
} from "@/components/chat/language";
import { buildSystemPrompt } from "@/components/chat/serverKnowledge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GROQ_URL = process.env.GROQ_API_BASE_URL ?? "https://api.groq.com/openai/v1";
const GROQ_MODEL = process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile";

/* ------------------------------------------------------------------ */
/* Rate limiting (per instance; Vercel may run several, so this is a   */
/* first line of defence, with Groq's own limits behind it).          */
/* ------------------------------------------------------------------ */

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 12;
const MAX_PER_HOUR = 60;
const hits = new Map<string, number[]>();

function rateLimited(request: Request): boolean {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  const inWindow = recent.filter((t) => now - t < WINDOW_MS).length;
  return inWindow > MAX_PER_WINDOW || recent.length > MAX_PER_HOUR;
}

function sseHeaders(source: "ai" | "fallback") {
  return {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
    "x-novalix-chat": source,
  };
}

function streamText(message: string, source: "ai" | "fallback") {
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
  return new Response(stream, { headers: sseHeaders(source) });
}

/** The same brain the widget runs, flattened to text, in-language. */
function fallbackAnswer(
  messages: Array<{ role: string; content: string }>,
  language: ChatLanguage,
) {
  const latest = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
  if (language !== "en") {
    const intent = localizedIntent(latest);
    const turn = intent ? localizedAnswer(intent, language) : localizedUnknown(language, latest);
    if (turn) return turnToPlainText(turn);
  }
  const local = respondFreeText(latest);
  return turnToPlainText(local ? local.turn : unknownTurn(latest));
}

export async function POST(request: Request) {
  try {
    // Same-origin only: the widget is the only intended caller.
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    if (origin && host) {
      try {
        if (new URL(origin).host !== host) {
          return new Response(JSON.stringify({ error: "Forbidden" }), {
            status: 403,
            headers: { "Content-Type": "application/json" },
          });
        }
      } catch {
        /* malformed origin — let the rate limiter handle abuse */
      }
    }

    if (rateLimited(request)) {
      return new Response(JSON.stringify({ error: "Rate limit" }), {
        status: 429,
        headers: { "Content-Type": "application/json", "Retry-After": "60" },
      });
    }

    const body = (await request.json()) as {
      messages: Array<{ role: "user" | "assistant"; content: string }>;
      language?: string;
      pathname?: string;
    };
    const { messages } = body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(JSON.stringify({ error: "messages array required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Cap count and length; drop anything that isn't a user/assistant
    // turn so a caller can't inject a system role.
    const trimmed = messages
      .filter((m) => m?.role === "user" || m?.role === "assistant")
      .slice(-12)
      .map((m) => ({ role: m.role, content: String(m.content ?? "").slice(0, 1500) }));

    if (trimmed.length === 0) {
      return new Response(JSON.stringify({ error: "messages array required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const latest = [...trimmed].reverse().find((m) => m.role === "user")?.content ?? "";
    const hinted = (["en", "ar", "fr", "nl", "ur"] as const).includes(body.language as ChatLanguage)
      ? (body.language as ChatLanguage)
      : "en";
    const language = detectLanguage(latest, hinted);
    const pathname = typeof body.pathname === "string" ? body.pathname.slice(0, 200) : undefined;

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return streamText(fallbackAnswer(trimmed, language), "fallback");
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15_000);
    let upstream: Response;
    try {
      upstream = await fetch(`${GROQ_URL}/chat/completions`, {
        method: "POST",
        signal: controller.signal,
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: GROQ_MODEL,
          stream: true,
          temperature: 0.35,
          max_completion_tokens: 450,
          messages: [
            { role: "system", content: buildSystemPrompt(language, pathname) },
            ...trimmed,
          ],
        }),
      });
    } catch (error) {
      console.error("Groq unreachable", error);
      return streamText(fallbackAnswer(trimmed, language), "fallback");
    } finally {
      clearTimeout(timer);
    }

    if (!upstream.ok || !upstream.body) {
      // Never surface provider errors (or the key's status) to visitors;
      // the local brain answers and the widget offers a human.
      console.error("Groq error", upstream.status);
      return streamText(fallbackAnswer(trimmed, language), "fallback");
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
