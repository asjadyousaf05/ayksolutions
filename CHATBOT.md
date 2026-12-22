# Novalix Chat Assistant — how it works and how to keep it current

Standing rule (Asjad, 2026-12-22): **every website change updates the
chatbot in the same change.** The architecture below makes most of that
automatic; the checklist covers the rest.

## Architecture

1. **Local brain first** (`src/components/chat/brain.ts` +
   `language.ts`) — core questions (prices, timeline, work, SEO,
   contact) are answered instantly, with exact numbers, in the
   visitor's language: English, Arabic, French, Dutch, Urdu. Language
   is detected from the message; Arabic/French/Dutch market pages greet
   in that language. No AI key needed for this layer.
2. **Groq second** (`src/app/api/chat/route.ts`) — free text the brain
   can't answer goes to Groq (`llama-3.3-70b-versatile`, override with
   `GROQ_MODEL`). The key is **server-only**: `GROQ_API_KEY` in Vercel
   project settings. Never in client code, never committed, never
   `NEXT_PUBLIC_`. Rate-limited per IP (12/min, 60/hr), same-origin
   only, 15s timeout, capped history.
3. **Fallback always** — key missing or Groq down → the local brain
   answers and the widget offers a WhatsApp human handoff. The visitor
   never sees a provider error.

## Knowledge = the site itself (auto-updated)

The Groq system prompt is built per request in
`src/components/chat/serverKnowledge.ts` from the same data files the
site renders:

| Site change              | Bot updates automatically via                                                    |
| ------------------------ | -------------------------------------------------------------------------------- |
| Prices / care plans      | `src/data/pricing.ts` (pricing page, teaser and bot all read it)                 |
| Services                 | `src/data/services.ts` (title, short, timeline only — marketing badges excluded) |
| Portfolio / case studies | `src/data/caseStudies.ts`                                                        |
| Blog posts               | `src/data/posts.ts` (latest 8 in prompt)                                         |
| Market / city pages      | `src/data/marketPages.ts`                                                        |
| Contact numbers / email  | `src/data/businessIdentity.ts`                                                   |

## Checklist for every future site change

- [ ] New market/city page → add it to `src/data/marketPages.ts` in the
      same PR (name, href, languages, honest note — no office claims).
- [ ] New service → it flows from `services.ts`; check the bot's local
      `CHAT_SERVICES` list in `knowledge.ts` still matches.
- [ ] Price change → edit **only** `src/data/pricing.ts`; grep the repo
      for the old number to catch hardcoded copies.
- [ ] New portfolio piece → flows from `caseStudies.ts`; if it has no
      case-study page (e.g. Climate Care), add it to `CHAT_PROJECTS`
      and `serverKnowledge.ts` manually.
- [ ] New claim anywhere on the site → the bot must not repeat it
      unless it's true and sourced. No partnership claims
      (Claude/Google/AWS), no ranking guarantees, no invented stats.
- [ ] New language/market page → widget chrome strings in
      `src/components/chat/ui.ts` for that language (header, launcher,
      cards, aria labels); page language drives the initial UI.
- [ ] After deploy, ask the live bot: one price question, one question
      about the thing you just changed, one in Arabic or French.
      Prices must match the pricing page digit for digit.

## Key setup (one-time)

Vercel → Novalix project → Settings → Environment Variables →
`GROQ_API_KEY` = the key from console.groq.com → Production (and
Preview if wanted) → redeploy. Until then the bot runs on the local
brain alone, which is fully functional.
