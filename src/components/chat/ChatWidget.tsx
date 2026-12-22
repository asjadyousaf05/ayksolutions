"use client";

/**
 * Novalix chat widget.
 *
 * One launcher, two tap targets. The old build stacked a green WhatsApp
 * circle above a red chat circle, which covered the edges of the Selected
 * Work cards and asked visitors to choose between two floating buttons.
 * This is a single ink pill in the software-house theme: chat on the left,
 * WhatsApp on the right, because WhatsApp is still the main enquiry route
 * in the Gulf and burying it inside the panel would cost real leads. The
 * pill drops its label while you scroll down a long page, then brings it
 * back when you scroll up.
 *
 * Answers come from the local brain first (brain.ts) — instant, and the
 * same honest numbers every time. /api/chat (Groq, server-side key) only sees free text the brain
 * can't answer confidently, in the visitor's language (EN/AR/FR/NL/UR),
 * with a short timeout, and a human handoff is
 * always one tap away. /api/contact requires a valid email, so only
 * email leads are posted there; a visitor who'd rather use WhatsApp gets
 * the brief prefilled for Asjad straight away, never a doomed request or
 * an error. If an email lead doesn't persist, the chat says so plainly
 * and offers the same brief on WhatsApp or email.
 *
 * No framer-motion, no react-markdown, no icon library: CSS transitions,
 * a twenty-line text renderer and inline SVG keep this off the critical
 * path for a site that sells speed.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GUIDED_STEPS,
  QUICK,
  answerIntent,
  leadServiceFor,
  matchIntent,
  openingTurn,
  proactiveLine,
  recommendationKind,
  recommendationTurn,
  respondFreeText,
  unknownTurn,
  type BotTurn,
  type ChatAction,
  type ChatCard,
  type ChatProfile,
  type QuickReply,
} from "./brain";
import {
  CHAT_CARE,
  CHAT_FACTS,
  CHAT_PRICES,
  CHAT_PROJECTS,
  DEFAULT_WHATSAPP_MESSAGE,
  belgiumWhatsapp,
  primaryWhatsapp,
} from "./knowledge";
import {
  detectLanguage,
  isRtl,
  languageFromPathname,
  localizedAnswer,
  localizedIntent,
  localizedOpening,
  localizedPlaceholder,
  localizedQuickLabel,
  localizedUnknown,
  type ChatLanguage,
} from "./language";
import { chatUi } from "./ui";
import "./chat.css";

type Entry = {
  id: number;
  role: "user" | "bot";
  text?: string;
  card?: ChatCard;
  actions?: ChatAction[];
};

type Mode =
  | { kind: "idle" }
  | { kind: "guided"; step: number }
  | { kind: "lead"; step: "name" | "contact" | "need" | "confirm" };

type Lead = { name: string; email: string; phone: string; contactRaw: string; need: string };

const EMPTY_LEAD: Lead = { name: "", email: "", phone: "", contactRaw: "", need: "" };
const SESSION_KEY = "novalix-chat-seen";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Icons (inline, so the chat carries no icon library)                 */
/* ------------------------------------------------------------------ */

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" {...stroke}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" {...stroke}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" {...stroke}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

function CloseIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...stroke}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" {...stroke}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Text and cards                                                      */
/* ------------------------------------------------------------------ */

/** Markdown-lite: **bold**, blank lines, and "• " bullets. That's all the brain emits. */
function renderText(text: string): ReactNode {
  const bold = (line: string, key: string) =>
    line
      .split(/(\*\*[^*]+\*\*)/g)
      .map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={`${key}-${i}`}>{part.slice(2, -2)}</strong>
        ) : (
          <span key={`${key}-${i}`}>{part}</span>
        ),
      );
  return text.split("\n\n").map((block, b) => {
    const lines = block.split("\n");
    const bullets = lines.filter((l) => l.startsWith("• "));
    const lead = lines.filter((l) => !l.startsWith("• "));
    return (
      <div key={b} className="nvchat-para">
        {lead.map((line, i) => (
          <p key={i}>{bold(line, `${b}-${i}`)}</p>
        ))}
        {bullets.length > 0 && (
          <ul>
            {bullets.map((line, i) => (
              <li key={i}>{bold(line.slice(2), `${b}-li-${i}`)}</li>
            ))}
          </ul>
        )}
      </div>
    );
  });
}

function ActionLink({ action }: { action: ChatAction }) {
  const className = `nvchat-action${action.primary ? " is-primary" : ""}${action.whatsapp ? " is-whatsapp" : ""}`;
  const inner = (
    <>
      {action.whatsapp && <WhatsAppIcon size={15} />}
      <span>{action.label}</span>
      {!action.whatsapp && <ArrowIcon />}
    </>
  );
  if (/^(https?:|mailto:|tel:)/.test(action.href)) {
    const external = action.href.startsWith("http");
    return (
      <a
        className={className}
        href={action.href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link className={className} href={action.href}>
      {inner}
    </Link>
  );
}

function Card({ card, lang }: { card: ChatCard; lang: ChatLanguage }) {
  const ui = chatUi(lang);
  if (card.kind === "pricing" || card.kind === "care") {
    const rows = card.kind === "pricing" ? CHAT_PRICES : CHAT_CARE;
    return (
      <div className="nvchat-card is-dark">
        <p className="nvchat-eyebrow">
          {card.kind === "pricing" ? ui.startingFrom : ui.monthlyCare}
        </p>
        {rows.map((row) => (
          <div className="nvchat-price" key={row.id}>
            <div>
              <b>{row.name}</b>
              <span>{row.note}</span>
            </div>
            <strong>{row.price}</strong>
          </div>
        ))}
        {card.kind === "pricing" && <p className="nvchat-card-foot">{ui.careFoot}</p>}
      </div>
    );
  }

  if (card.kind === "projects") {
    return (
      <div className="nvchat-card">
        <p className="nvchat-eyebrow">{ui.selectedWork}</p>
        {CHAT_PROJECTS.map((project) => (
          <Link className="nvchat-project" href={project.href} key={project.href}>
            <span className="nvchat-project-main">
              <span className="nvchat-project-kind">{project.kind}</span>
              <b>{project.name}</b>
              <span className="nvchat-project-detail">{project.detail}</span>
            </span>
            <span className="nvchat-project-arrow">
              <ArrowIcon />
            </span>
          </Link>
        ))}
      </div>
    );
  }

  if (card.kind === "human") {
    const message = DEFAULT_WHATSAPP_MESSAGE;
    return (
      <div className="nvchat-card">
        <p className="nvchat-eyebrow">{ui.talkTeam}</p>
        <a
          className="nvchat-contact is-whatsapp"
          href={primaryWhatsapp(message)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={19} />
          <span>
            <b>{ui.whatsappPrimary}</b>
            <small>
              {ui.pakistan} · {CHAT_FACTS.whatsappPakistan.phone}
            </small>
          </span>
          <ArrowIcon />
        </a>
        <a
          className="nvchat-contact"
          href={belgiumWhatsapp(message)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={19} />
          <span>
            <b>{ui.belgiumContact}</b>
            <small>
              {CHAT_FACTS.whatsappBelgium.phone} · {ui.brussels}
            </small>
          </span>
          <ArrowIcon />
        </a>
        <a className="nvchat-contact" href={`mailto:${CHAT_FACTS.email}`}>
          <span className="nvchat-contact-at" aria-hidden="true">
            @
          </span>
          <span>
            <b>{CHAT_FACTS.email}</b>
            <small>{ui.humanReplies}</small>
          </span>
          <ArrowIcon />
        </a>
      </div>
    );
  }

  if (card.kind === "recommendation") {
    return (
      <div className="nvchat-card is-reco">
        <p className="nvchat-eyebrow">{card.eyebrow}</p>
        <h3>{card.title}</h3>
        <p className="nvchat-reco-price">{card.price}</p>
        <ul className="nvchat-checks">
          {card.points.map((point) => (
            <li key={point}>
              <CheckIcon />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="nvchat-card-note">{card.note}</p>
      </div>
    );
  }

  return (
    <div className="nvchat-card">
      <p className="nvchat-eyebrow">{card.title}</p>
      {card.rows.map((row) => (
        <div className="nvchat-summary" key={row.label}>
          <span>{row.label}</span>
          <b>{row.value}</b>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Widget                                                              */
/* ------------------------------------------------------------------ */

export function ChatWidget() {
  // Page language from the first render — an Arabic page must never
  // flash English chrome while an effect catches up.
  const pathname = usePathname() ?? "/";
  const pageLanguage = languageFromPathname(pathname);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [proactive, setProactive] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [mode, setModeState] = useState<Mode>({ kind: "idle" });
  const [entries, setEntries] = useState<Entry[]>(() =>
    (localizedOpening(pageLanguage) ?? openingTurn()).messages.map((m, i) => ({
      id: i + 1,
      role: "bot" as const,
      ...m,
    })),
  );
  const [quick, setQuick] = useState<QuickReply[]>(
    () => (localizedOpening(pageLanguage) ?? openingTurn()).quick ?? [],
  );
  const [language, setLanguageState] = useState<ChatLanguage>(pageLanguage);
  const ui = chatUi(language);
  const languageRef = useRef<ChatLanguage>(pageLanguage);
  const setLanguage = useCallback((next: ChatLanguage) => {
    languageRef.current = next;
    setLanguageState(next);
  }, []);

  // Client-side navigation into another language's pages re-localises
  // the chrome too — unless a conversation is already under way, in
  // which case the visitor's own language wins.
  const pageLanguageRef = useRef(pageLanguage);
  useEffect(() => {
    if (pageLanguage === pageLanguageRef.current) return;
    pageLanguageRef.current = pageLanguage;
    if (entriesRef.current.some((e) => e.role === "user")) return;
    setLanguage(pageLanguage);
    const opening = localizedOpening(pageLanguage) ?? openingTurn();
    setEntries(opening.messages.map((m, i) => ({ id: i + 1, role: "bot" as const, ...m })));
    setQuick(opening.quick ?? []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageLanguage]);

  const idRef = useRef(100);
  const modeRef = useRef<Mode>({ kind: "idle" });
  const profileRef = useRef<ChatProfile>({});
  const leadRef = useRef<Lead>({ ...EMPTY_LEAD });
  const busyRef = useRef(false);
  const entriesRef = useRef(entries);
  entriesRef.current = entries;
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const setMode = useCallback((next: Mode) => {
    modeRef.current = next;
    setModeState(next);
  }, []);

  const nextId = () => ++idRef.current;

  const pushUser = useCallback((text: string) => {
    setQuick([]);
    setEntries((prev) => [...prev, { id: nextId(), role: "user", text }]);
  }, []);

  /** Show a bot turn with a brief typing beat, one bubble at a time. */
  const pushTurn = useCallback(async (turn: BotTurn, firstDelay = 520) => {
    const calm = reducedMotion();
    for (let i = 0; i < turn.messages.length; i++) {
      if (!calm) {
        setTyping(true);
        await sleep(i === 0 ? firstDelay : 340);
        setTyping(false);
      }
      const message = turn.messages[i];
      setEntries((prev) => [...prev, { id: nextId(), role: "bot", ...message }]);
    }
    setQuick(turn.quick ?? []);
  }, []);

  /* ---------------- guided flow ---------------- */

  const askGuidedStep = useCallback(
    async (step: number) => {
      const def = GUIDED_STEPS[step];
      setMode({ kind: "guided", step });
      await pushTurn({
        messages: [{ text: def.prompt }],
        quick: def.options.map((option, i) => ({ label: option.label, action: `guided:${i}` })),
      });
    },
    [pushTurn, setMode],
  );

  const startGuided = useCallback(
    async (entry: string) => {
      profileRef.current = { entry };
      const intro =
        entry === "redesign"
          ? "Let's look at it properly, then. I'll ask three quick questions, and if a fix beats a rebuild for you, I'll say so."
          : "Three quick questions and I'll point you at the right build, with a real starting price.";
      await pushTurn({ messages: [{ text: intro }] }, 420);
      await askGuidedStep(0);
    },
    [askGuidedStep, pushTurn],
  );

  const answerGuided = useCallback(
    async (step: number, value: string) => {
      const def = GUIDED_STEPS[step];
      profileRef.current = { ...profileRef.current, [def.key]: value };
      if (step + 1 < GUIDED_STEPS.length) {
        await askGuidedStep(step + 1);
        return;
      }
      setMode({ kind: "idle" });
      await pushTurn(recommendationTurn(profileRef.current), 700);
    },
    [askGuidedStep, pushTurn, setMode],
  );

  /* ---------------- lead capture ---------------- */

  const briefText = useCallback(() => {
    const lead = leadRef.current;
    const profile = profileRef.current;
    const lines = [
      lead.need,
      "",
      profile.businessType ? `Business: ${profile.businessType}` : "",
      profile.situation ? `Starting from: ${profile.situation}` : "",
      profile.goal ? `Goal: ${profile.goal}` : "",
      `Recommended in chat: ${recommendationKind(profile)}`,
      lead.phone ? `WhatsApp / phone: ${lead.phone}` : "",
      typeof window !== "undefined" ? `Sent from the chat on ${window.location.pathname}` : "",
    ];
    const brief = lines.filter(Boolean).join("\n");
    // /api/contact requires a 10-2000 character message. The chat context
    // above normally clears that on its own, but a terse need like "shop"
    // must never be able to fail validation, so pad explicitly.
    const padded =
      brief.length >= 10 ? brief : `${brief}\nWebsite enquiry from the Novalix chat.`.trim();
    return padded.slice(0, 2000);
  }, []);

  const whatsappBrief = useCallback(
    () => `Hi Asjad, I'm ${leadRef.current.name}. ${briefText()}`,
    [briefText],
  );

  /**
   * The confirm step's options. Email leads can post to /api/contact,
   * which requires a valid email; WhatsApp-only leads get the prefilled
   * handoff as the main route instead, with email as an option rather
   * than a gate.
   */
  const leadConfirmQuick = useCallback((): QuickReply[] => {
    if (leadRef.current.email) {
      return [
        { label: "Send my brief", action: "lead:send", primary: true },
        {
          label: "Send on WhatsApp instead",
          href: primaryWhatsapp(whatsappBrief()),
          whatsapp: true,
        },
        { label: "Start again", action: "lead:restart" },
      ];
    }
    return [
      {
        label: "Send this to Asjad on WhatsApp",
        href: primaryWhatsapp(whatsappBrief()),
        whatsapp: true,
        primary: true,
      },
      { label: "Add an email instead", action: "lead:add-email" },
      { label: "Start again", action: "lead:restart" },
    ];
  }, [whatsappBrief]);

  const startLead = useCallback(async () => {
    leadRef.current = { ...EMPTY_LEAD };
    setMode({ kind: "lead", step: "name" });
    await pushTurn({
      messages: [
        {
          text: "Perfect. Three short answers and the team has everything they need — no long form.\n\n**What's your name?**",
        },
      ],
      quick: [QUICK.whatsapp],
    });
  }, [pushTurn, setMode]);

  const confirmLead = useCallback(async () => {
    const lead = leadRef.current;
    setMode({ kind: "lead", step: "confirm" });
    await pushTurn({
      messages: [
        {
          text: lead.email
            ? "Here's what I'll send. Check it over — especially how we reach you."
            : `Your brief's ready, ${lead.name.split(" ")[0]}. Since WhatsApp's your preference, I've filled it in ready to send to Asjad — no form and no email needed.`,
        },
        {
          card: {
            kind: "summary",
            title: chatUi(languageRef.current).yourBrief,
            rows: [
              { label: chatUi(languageRef.current).summary.name, value: lead.name },
              ...(lead.email
                ? [{ label: chatUi(languageRef.current).summary.email, value: lead.email }]
                : []),
              ...(lead.phone
                ? [{ label: chatUi(languageRef.current).summary.whatsapp, value: lead.phone }]
                : []),
              { label: chatUi(languageRef.current).summary.need, value: lead.need },
              ...(profileRef.current.goal
                ? [
                    {
                      label: chatUi(languageRef.current).summary.goal,
                      value: profileRef.current.goal,
                    },
                  ]
                : []),
            ],
          },
        },
        // WhatsApp-only leads land here, not on an error: the API needs an
        // email, so the brief travels by WhatsApp with everything written.
        ...(!lead.email
          ? [
              {
                text:
                  "**Tap below to send this to Asjad on WhatsApp.** It opens with your brief " +
                  `already written, so you just press send there — the team replies ${CHAT_FACTS.replyTime}. ` +
                  "Prefer email after all? Add one and I'll keep your brief exactly as it is.",
                actions: [
                  {
                    label: "Send this to Asjad on WhatsApp",
                    href: primaryWhatsapp(whatsappBrief()),
                    primary: true,
                    whatsapp: true,
                  },
                ],
              },
            ]
          : []),
      ],
      quick: lead.email
        ? leadConfirmQuick()
        : [
            { label: "Add an email instead", action: "lead:add-email" },
            { label: "Start again", action: "lead:restart" },
          ],
    });
  }, [leadConfirmQuick, pushTurn, setMode, whatsappBrief]);

  const addLeadEmail = useCallback(async () => {
    setMode({ kind: "lead", step: "contact" });
    await pushTurn({
      messages: [
        {
          text: "Of course — **what's your email?** Your brief stays exactly as it is; I won't ask you for the details again.",
        },
      ],
      quick: [
        {
          label: "Send on WhatsApp instead",
          href: primaryWhatsapp(whatsappBrief()),
          whatsapp: true,
        },
      ],
    });
  }, [pushTurn, setMode, whatsappBrief]);

  const sendLead = useCallback(async () => {
    const lead = leadRef.current;
    // /api/contact requires a valid email (zod), so a WhatsApp-only lead
    // would only earn a 400. Never post it and never show an error for a
    // perfectly good preference — hand over the prefilled brief instead.
    // This covers typed "yes" answers as well as the buttons.
    if (!lead.email) {
      setMode({ kind: "lead", step: "confirm" });
      await pushTurn(
        {
          messages: [
            {
              text:
                "**Tap below to send this to Asjad on WhatsApp.** Your brief's already written " +
                "in the message, so there's nothing left to fill in — just press send there.",
              actions: [
                {
                  label: "Send this to Asjad on WhatsApp",
                  href: primaryWhatsapp(whatsappBrief()),
                  primary: true,
                  whatsapp: true,
                },
              ],
            },
          ],
          quick: [
            { label: "Add an email instead", action: "lead:add-email" },
            { label: "Start again", action: "lead:restart" },
          ],
        },
        300,
      );
      return;
    }
    setMode({ kind: "idle" });
    setTyping(true);
    let persisted = false;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          name: lead.name,
          email: lead.email,
          company: "", // business type travels in the message; we never asked for a company name
          service: leadServiceFor(profileRef.current),
          message: briefText(),
        }),
      });
      clearTimeout(timer);
      if (response.ok) {
        const result = (await response.json()) as { ok?: boolean; persisted?: boolean };
        // Honest means explicit: the unconfigured-Supabase path answers
        // persisted:false, and anything short of a clear true isn't a save.
        persisted = result.ok !== false && result.persisted === true;
      }
    } catch {
      persisted = false;
    }
    setTyping(false);

    if (persisted) {
      await pushTurn(
        {
          messages: [
            {
              text:
                `Done, ${lead.name.split(" ")[0]} — your brief is with the team. A human will reply ` +
                `${CHAT_FACTS.replyTime} with a practical next step, and the homepage concept is free.\n\n` +
                "If anything's urgent in the meantime, WhatsApp is the fastest way to reach us.",
              actions: [
                {
                  label: "WhatsApp us",
                  href: primaryWhatsapp(DEFAULT_WHATSAPP_MESSAGE),
                  whatsapp: true,
                },
                { label: "See our work", href: "/projects" },
              ],
            },
          ],
          quick: [QUICK.prices, QUICK.seo],
        },
        300,
      );
      return;
    }

    // Never claim a lead sent when it didn't. Hand over the same brief,
    // prefilled, and say plainly that the tap is what sends it.
    const waMessage = whatsappBrief();
    const mailto = `mailto:${CHAT_FACTS.email}?subject=${encodeURIComponent(
      `Project brief from ${lead.name}`,
    )}&body=${encodeURIComponent(`${briefText()}\n\nReach me at: ${lead.contactRaw}`)}`;
    await pushTurn(
      {
        messages: [
          {
            text:
              "I couldn't save that here, so **nothing has been sent yet** — I'd rather tell you than let you wait for a reply that isn't coming.\n\n" +
              "One tap below sends the exact same brief, already filled in for you.",
            actions: [
              {
                label: "Send it on WhatsApp",
                href: primaryWhatsapp(waMessage),
                primary: true,
                whatsapp: true,
              },
              { label: "Send it by email", href: mailto },
            ],
          },
        ],
        quick: [QUICK.prices, QUICK.work],
      },
      300,
    );
  }, [briefText, pushTurn, setMode, whatsappBrief]);

  const answerLead = useCallback(
    async (step: "name" | "contact" | "need" | "confirm", text: string) => {
      if (step === "name") {
        if (text.trim().length < 2 || /^[\d\s+]+$/.test(text.trim())) {
          await pushTurn({
            messages: [
              { text: "Just your name is fine here — whatever you'd like us to call you." },
            ],
          });
          return;
        }
        leadRef.current = { ...leadRef.current, name: text.trim().slice(0, 80) };
        setMode({ kind: "lead", step: "contact" });
        await pushTurn({
          messages: [
            {
              text: `Thanks, ${leadRef.current.name.split(" ")[0]}. **What's the best way to reach you** — an email, or your WhatsApp number with country code?`,
            },
          ],
          quick: [QUICK.whatsapp],
        });
        return;
      }

      if (step === "contact") {
        // Trim trailing sentence punctuation, or "marc@plumbing.be." would
        // sail through here and fail the API's email validation.
        const email = (text.match(/[^\s@]+@[^\s@]+\.[^\s@]{2,}/)?.[0] ?? "").replace(
          /[.,;:!?)\]]+$/,
          "",
        );
        const digits = text.replace(/[^\d]/g, "");
        const phone = !email && digits.length >= 7 && digits.length <= 15 ? text.trim() : "";
        if (!email && !phone) {
          await pushTurn({
            messages: [
              {
                text: "That doesn't look like an email or a phone number I can use. An email like name@business.com works, or a WhatsApp number with its country code, like +966 5x xxx xxxx.",
              },
            ],
            quick: [QUICK.whatsapp],
          });
          return;
        }
        leadRef.current = {
          ...leadRef.current,
          email: email || leadRef.current.email,
          phone: phone || leadRef.current.phone,
          contactRaw: email || phone || leadRef.current.contactRaw,
        };
        // Coming back from "add an email": the brief already exists, so go
        // straight to confirm instead of asking for the details twice.
        if (leadRef.current.need) {
          await confirmLead();
          return;
        }
        setMode({ kind: "lead", step: "need" });
        const known = profileRef.current.businessType || profileRef.current.goal;
        await pushTurn({
          messages: [
            {
              text: known
                ? "**Anything to add about the business?** Your current website if you have one is genuinely useful. Or just tap below and I'll use what you've already told me."
                : "**Tell me about the business in a sentence or two** — what you do, where your customers are, and your current website if you have one.",
            },
          ],
          quick: known ? [{ label: "Use what I told you", action: "lead:use-profile" }] : [],
        });
        return;
      }

      if (step === "need") {
        leadRef.current = { ...leadRef.current, need: text.trim().slice(0, 600) };
        await confirmLead();
        return;
      }

      // Free text at the confirm step: treat a clear yes as send.
      if (/^(yes|send|ok|okay|sure|go|confirm|perfect)\b/i.test(text.trim())) {
        await sendLead();
        return;
      }
      await pushTurn({
        messages: [
          {
            text: leadRef.current.email
              ? "Tap **Send my brief** when you're happy with it, or start again if something's wrong."
              : "Your brief's ready above — **tap below to send it to Asjad on WhatsApp**, add an email instead, or start again if something's wrong.",
          },
        ],
        quick: leadConfirmQuick(),
      });
    },
    [confirmLead, leadConfirmQuick, pushTurn, sendLead, setMode],
  );

  /* ---------------- optional AI enhancement ---------------- */

  /**
   * Ask /api/chat only what the local brain couldn't answer. Short timeout,
   * and the route labels its own fallback so we can ignore it and hand off
   * to a human instead — a generic paragraph is worse than an honest "ask us".
   */
  const askApi = useCallback(async (question: string, lang: ChatLanguage): Promise<boolean> => {
    setTyping(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    let entryId: number | null = null;
    let collected = "";
    try {
      const history = entriesRef.current
        .filter((e) => e.text)
        .slice(-8)
        .map((e) => ({
          role: e.role === "user" ? "user" : "assistant",
          content: (e.text ?? "").slice(0, 600),
        }));
      const response = await fetch("/api/chat/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: [...history, { role: "user", content: question }],
          language: lang,
          pathname: window.location.pathname,
        }),
      });
      if (!response.ok || !response.body) return false;
      if (response.headers.get("x-novalix-chat") !== "ai") return false;

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let newline: number;
        while ((newline = buffer.indexOf("\n")) !== -1) {
          const line = buffer.slice(0, newline).replace(/\r$/, "");
          buffer = buffer.slice(newline + 1);
          if (!line.startsWith("data:")) continue;
          const data = line.slice(5).trim();
          if (data === "[DONE]") continue;
          try {
            const delta = JSON.parse(data).choices?.[0]?.delta?.content as string | undefined;
            if (!delta) continue;
            collected += delta;
            if (entryId === null) {
              entryId = nextId();
              setTyping(false);
              const id = entryId;
              setEntries((prev) => [...prev, { id, role: "bot", text: collected }]);
            } else {
              const id = entryId;
              const text = collected;
              setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, text } : e)));
            }
          } catch {
            /* a partial SSE frame; the next chunk completes it */
          }
        }
      }
      if (collected.trim().length < 30) {
        if (entryId !== null) setEntries((prev) => prev.filter((e) => e.id !== entryId));
        return false;
      }
      setQuick([QUICK.concept, QUICK.human, QUICK.prices]);
      return true;
    } catch {
      if (entryId !== null && collected.trim().length < 30) {
        setEntries((prev) => prev.filter((e) => e.id !== entryId));
        return false;
      }
      return collected.trim().length >= 30;
    } finally {
      clearTimeout(timer);
      setTyping(false);
    }
  }, []);

  /* ---------------- dispatch ---------------- */

  const run = useCallback(async (work: () => Promise<void>) => {
    if (busyRef.current) return;
    busyRef.current = true;
    try {
      await work();
    } finally {
      busyRef.current = false;
    }
  }, []);

  const handleQuick = (reply: QuickReply) => {
    if (!reply.action || busyRef.current) return;
    const action = reply.action;
    void run(async () => {
      if (action.startsWith("guided:") && modeRef.current.kind === "guided") {
        const step = modeRef.current.step;
        const option = GUIDED_STEPS[step].options[Number(action.slice(7))];
        pushUser(option.label);
        await answerGuided(step, option.value);
        return;
      }
      pushUser(localizedQuickLabel(action, reply.label, languageRef.current));
      const lang = languageRef.current;
      if (lang !== "en" && action.startsWith("intent:")) {
        const intent = action.slice(7);
        const turn =
          intent === "pricing" || intent === "work" || intent === "human" || intent === "seo"
            ? localizedAnswer(intent, lang)
            : null;
        if (turn) {
          setMode({ kind: "idle" });
          await pushTurn(turn);
          return;
        }
      }
      if (action.startsWith("flow:")) await startGuided(action.slice(5));
      else if (action.startsWith("intent:")) {
        setMode({ kind: "idle" });
        await pushTurn(answerIntent(action.slice(7)));
      } else if (action === "lead:start" || action === "lead:restart") await startLead();
      else if (action === "lead:use-profile") {
        const p = profileRef.current;
        leadRef.current = {
          ...leadRef.current,
          need:
            [p.businessType, p.situation, p.goal].filter(Boolean).join(" · ") ||
            "Website enquiry from chat",
        };
        await confirmLead();
      } else if (action === "lead:add-email") await addLeadEmail();
      else if (action === "lead:send") await sendLead();
    });
  };

  const handleSend = (raw: string) => {
    const text = raw.trim();
    if (!text || busyRef.current) return;
    setInput("");
    if (inputRef.current) inputRef.current.style.height = "auto";
    void run(async () => {
      pushUser(text);
      const current = modeRef.current;

      // A real question in the middle of a flow deserves an answer, then
      // the question we were asking comes back. Nobody likes a form that
      // ignores them.
      const interrupting = /\?/.test(text) && matchIntent(text) && matchIntent(text) !== "plan";
      if (current.kind !== "idle" && interrupting) {
        await pushTurn(answerIntent(matchIntent(text) as string));
        if (current.kind === "guided") await askGuidedStep(current.step);
        else {
          const again = {
            name: "Back to your brief, then — **what's your name?**",
            contact:
              "Back to your brief — **what's the best way to reach you**, an email or your WhatsApp number with country code?",
            need: "Back to your brief — **tell me about the business in a sentence or two**, including your current website if you have one.",
            confirm: "Your brief is still ready above whenever you want to send it.",
          }[current.step];
          await pushTurn({
            messages: [{ text: again }],
            quick:
              current.step === "confirm"
                ? leadConfirmQuick()
                : current.step === "need" &&
                    (profileRef.current.businessType || profileRef.current.goal)
                  ? [{ label: "Use what I told you", action: "lead:use-profile" }]
                  : [],
          });
        }
        return;
      }

      if (current.kind === "guided") {
        await answerGuided(current.step, text.slice(0, 160));
        return;
      }
      if (current.kind === "lead") {
        await answerLead(current.step, text);
        return;
      }

      const lang = detectLanguage(text, languageRef.current);
      if (lang !== languageRef.current) setLanguage(lang);

      if (lang !== "en") {
        // Core questions answered locally in-language (exact numbers);
        // everything else goes to Groq with the language pinned.
        const intent = localizedIntent(text);
        const turn = intent ? localizedAnswer(intent, lang) : null;
        if (turn) {
          await pushTurn(turn);
          return;
        }
        const answered = await askApi(text, lang);
        if (!answered) {
          const unknown = localizedUnknown(lang, text);
          await pushTurn(unknown ?? unknownTurn(text), 260);
        }
        return;
      }

      const local = respondFreeText(text);
      if (local) {
        await pushTurn(local.turn);
        if (local.turn.effect === "guided") await askGuidedStep(0);
        return;
      }
      const answered = await askApi(text, lang);
      if (!answered) await pushTurn(unknownTurn(text), 260);
    });
  };

  /* ---------------- open, close, proactive, scroll ---------------- */

  const openChat = useCallback(() => {
    setProactive(null);
    setClosing(false);
    setOpen(true);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* private mode; the bubble just may reappear next page */
    }
  }, []);

  const wasOpenRef = useRef(false);
  const closeChat = useCallback(() => {
    if (reducedMotion()) {
      setOpen(false);
      return;
    }
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 190);
  }, []);

  // Focus goes back to the launcher once it has actually remounted.
  useEffect(() => {
    if (open) wasOpenRef.current = true;
    else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      launcherRef.current?.focus();
    }
  }, [open]);

  // Proactive bubble: once a session, never on the contact page (they're
  // already enquiring), and only after they've shown some interest.
  useEffect(() => {
    const pathname = window.location.pathname;
    if (pathname.startsWith("/contact")) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      return;
    }
    const started = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - started;
      const doc = document.documentElement;
      const scrolled = doc.scrollHeight - window.innerHeight;
      const ratio = scrolled > 0 ? window.scrollY / scrolled : 0;
      if (elapsed > 22000 || (elapsed > 7000 && ratio > 0.32)) {
        clearInterval(timer);
        setProactive((current) => current ?? proactiveLine(pathname));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // The pill drops its label while scrolling down, so it covers as little
  // of the work cards as possible, and expands again on the way back up.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    let compactNow = false;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const next = y > 520 && y > last + 4 ? true : y < last - 4 || y < 300 ? false : compactNow;
        if (next !== compactNow) {
          compactNow = next;
          setCompact(next);
        }
        last = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reducedMotion() ? "auto" : "smooth" });
  }, [entries, typing, quick, open]);

  useEffect(() => {
    if (!open) return;
    // Focus the composer on desktop; on a phone that would throw the
    // keyboard over the greeting before they've read a word.
    if (window.innerWidth > 640) inputRef.current?.focus();
    else panelRef.current?.querySelector<HTMLButtonElement>(".nvchat-close")?.focus();

    if (window.innerWidth > 640) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const onPanelKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      closeChat();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => el.offsetParent !== null);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const placeholder =
    mode.kind === "guided" && language === "en"
      ? GUIDED_STEPS[mode.step].placeholder
      : mode.kind === "lead"
        ? {
            name: ui.placeholder.yourName,
            contact: ui.placeholder.emailOrWhatsapp,
            need: ui.placeholder.aboutBusiness,
            confirm: leadRef.current.email ? ui.placeholder.typeYes : ui.placeholder.askAnything,
          }[mode.step]
        : (localizedPlaceholder(language) ?? ui.placeholder.askPrices);

  return (
    <div className="nvchat" lang={language} dir={isRtl(language) ? "rtl" : "ltr"}>
      {open && <div className="nvchat-backdrop" onClick={closeChat} aria-hidden="true" />}

      {!open && proactive && (
        <div className="nvchat-proactive" role="status">
          <button type="button" className="nvchat-proactive-main" onClick={openChat}>
            <span className="nvchat-proactive-label">{ui.assistantLabel}</span>
            <span>{language === "en" ? proactive : ui.proactive}</span>
          </button>
          <button
            type="button"
            className="nvchat-proactive-x"
            aria-label={ui.dismiss}
            onClick={() => {
              setProactive(null);
              try {
                sessionStorage.setItem(SESSION_KEY, "1");
              } catch {
                /* ignore */
              }
            }}
          >
            <CloseIcon size={14} />
          </button>
        </div>
      )}

      {!open && (
        <div className={`nvchat-launcher${compact ? " is-compact" : ""}`}>
          <button
            ref={launcherRef}
            type="button"
            className="nvchat-launcher-main"
            onClick={openChat}
            aria-label={ui.openAssistant}
            aria-haspopup="dialog"
          >
            <span className="nvchat-launcher-chip">
              <ChatIcon />
            </span>
            <span className="nvchat-launcher-text">
              <b>{ui.askNovalix}</b>
              <small>{ui.pricesInSeconds}</small>
            </span>
          </button>
          <a
            className="nvchat-launcher-wa"
            href={primaryWhatsapp(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ui.whatsappAria(CHAT_FACTS.whatsappPakistan.phone)}
            title={ui.whatsappUs}
          >
            <WhatsAppIcon size={20} />
          </a>
        </div>
      )}

      {open && (
        <div
          ref={panelRef}
          className={`nvchat-panel${closing ? " is-closing" : ""}`}
          role="dialog"
          lang={language}
          dir={isRtl(language) ? "rtl" : "ltr"}
          aria-modal="false"
          aria-label={ui.dialogLabel}
          onKeyDown={onPanelKeyDown}
        >
          <header className="nvchat-head">
            <div className="nvchat-head-main">
              <p className="nvchat-head-eyebrow">
                <span className="nvchat-dot" aria-hidden="true" />
                <span>
                  Novalix<i>.</i> · {ui.projectAssistant}
                </span>
              </p>
              <h2>{ui.planBuild}</h2>
              <p className="nvchat-head-sub">{ui.headSub}</p>
            </div>
            <div className="nvchat-head-actions">
              <a
                className="nvchat-head-wa"
                href={primaryWhatsapp(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ui.continueWhatsapp}
                title={ui.whatsappUs}
              >
                <WhatsAppIcon size={18} />
              </a>
              <button
                type="button"
                className="nvchat-close"
                onClick={closeChat}
                aria-label={ui.closeChat}
              >
                <CloseIcon />
              </button>
            </div>
          </header>

          <div className="nvchat-scroll" ref={scrollRef}>
            <div className="nvchat-log" role="log" aria-live="polite" aria-label={ui.conversation}>
              {entries.map((entry) =>
                entry.role === "user" ? (
                  <div className="nvchat-row is-user" key={entry.id}>
                    <div className="nvchat-bubble is-user">{entry.text}</div>
                  </div>
                ) : (
                  <div className="nvchat-row" key={entry.id}>
                    <span className="nvchat-avatar" aria-hidden="true">
                      N<i>.</i>
                    </span>
                    <div className="nvchat-bot">
                      {entry.text && <div className="nvchat-bubble">{renderText(entry.text)}</div>}
                      {entry.card && <Card card={entry.card} lang={language} />}
                      {entry.actions && entry.actions.length > 0 && (
                        <div className="nvchat-actions">
                          {entry.actions.map((action) => (
                            <ActionLink action={action} key={`${action.label}-${action.href}`} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ),
              )}
              {typing && (
                <div className="nvchat-row" role="status" aria-label={ui.typing}>
                  <span className="nvchat-avatar" aria-hidden="true">
                    N<i>.</i>
                  </span>
                  <div className="nvchat-typing">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              )}
            </div>

            {quick.length > 0 && !typing && (
              <div className="nvchat-quick" aria-label={ui.suggested}>
                {quick.map((reply) =>
                  reply.href ? (
                    <a
                      key={reply.label}
                      className={`nvchat-chip${reply.whatsapp ? " is-whatsapp" : ""}`}
                      href={reply.href}
                      target={reply.href.startsWith("http") ? "_blank" : undefined}
                      rel={reply.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {reply.whatsapp && <WhatsAppIcon size={14} />}
                      {(reply.action && ui.quick[reply.action]) ||
                        localizedQuickLabel(reply.action, reply.label, language)}
                    </a>
                  ) : (
                    <button
                      type="button"
                      key={reply.label}
                      className="nvchat-chip"
                      onClick={() => handleQuick(reply)}
                    >
                      {(reply.action && ui.quick[reply.action]) ||
                        localizedQuickLabel(reply.action, reply.label, language)}
                    </button>
                  ),
                )}
              </div>
            )}
          </div>

          <form
            className="nvchat-composer"
            onSubmit={(event) => {
              event.preventDefault();
              handleSend(input);
            }}
          >
            <label className="nvchat-sr" htmlFor="nvchat-input">
              {ui.messageLabel}
            </label>
            <textarea
              id="nvchat-input"
              ref={inputRef}
              rows={1}
              value={input}
              placeholder={placeholder}
              autoComplete="off"
              onChange={(event) => {
                setInput(event.target.value);
                const el = event.target;
                el.style.height = "auto";
                el.style.height = `${Math.min(el.scrollHeight, 110)}px`;
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  handleSend(input);
                }
              }}
            />
            <button
              type="submit"
              className="nvchat-send"
              disabled={!input.trim()}
              aria-label={ui.send}
            >
              <SendIcon />
            </button>
            <p className="nvchat-composer-note">
              {ui.composerNote}{" "}
              <a
                href={primaryWhatsapp(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ui.whatsappHuman}
              </a>
            </p>
          </form>
        </div>
      )}
    </div>
  );
}
