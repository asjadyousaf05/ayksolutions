/**
 * Novalix chat — the local guided brain.
 *
 * This is the primary assistant, and it's deliberately not an LLM. The
 * questions that decide whether someone enquires — price, timeline, where
 * you're based, "can you guarantee Google?" — need the exact same honest
 * answer every time, instantly, even if no AI key is configured in Vercel.
 * /api/chat only gets free text this file can't answer confidently, and the
 * widget treats that as an enhancement with a short timeout.
 *
 * The file is pure TypeScript with no browser or React imports on purpose:
 * the server route imports the same brain for its fallback, so the two
 * can't drift apart, and a node script can test intent matching directly.
 */

import {
  CHAT_CARE,
  CHAT_FACTS,
  CHAT_PRICES,
  CHAT_PROJECTS,
  DEFAULT_WHATSAPP_MESSAGE,
  LEAD_SERVICES,
  primaryWhatsapp,
} from "./knowledge";

export type ChatAction = {
  label: string;
  href: string;
  /** Red filled button. One per turn at most, or it stops meaning anything. */
  primary?: boolean;
  whatsapp?: boolean;
};

export type ChatCard =
  | { kind: "pricing" }
  | { kind: "care" }
  | { kind: "projects" }
  | { kind: "human" }
  | {
      kind: "recommendation";
      eyebrow: string;
      title: string;
      price: string;
      points: string[];
      note: string;
    }
  | { kind: "summary"; title: string; rows: { label: string; value: string }[] };

export type BotMessage = {
  /** Markdown-lite: blank line = paragraph, "• " = bullet, **bold**. */
  text?: string;
  card?: ChatCard;
  actions?: ChatAction[];
};

export type QuickReply = {
  label: string;
  /** Widget command, e.g. "flow:new", "intent:pricing", "lead:start". */
  action?: string;
  /** Or a real link, when the best next step leaves the chat. */
  href?: string;
  whatsapp?: boolean;
  /** The one next step we'd most like them to take. */
  primary?: boolean;
};

export type BotTurn = {
  messages: BotMessage[];
  quick?: QuickReply[];
  /** State the widget should move into after showing this turn. */
  effect?: "guided" | "lead";
};

export type ChatProfile = {
  entry?: string;
  businessType?: string;
  situation?: string;
  goal?: string;
};

const WA = primaryWhatsapp(DEFAULT_WHATSAPP_MESSAGE);

export const QUICK = {
  concept: { label: "Get my free concept", action: "lead:start", primary: true },
  scoping: { label: "Book a free scoping call", action: "lead:start", primary: true },
  lead: { label: "Send my brief", action: "lead:start" },
  prices: { label: "See prices", action: "intent:pricing" },
  work: { label: "See our work", action: "intent:work" },
  human: { label: "Talk to a human", action: "intent:human" },
  whatsapp: { label: "WhatsApp us", href: WA, whatsapp: true },
  plan: { label: "Plan my build", action: "flow:new" },
  seo: { label: "How blogs & SEO help", action: "intent:seo" },
} satisfies Record<string, QuickReply>;

/* ------------------------------------------------------------------ */
/* Opening                                                             */
/* ------------------------------------------------------------------ */

export function openingTurn(): BotTurn {
  return {
    messages: [
      {
        text:
          "Hi — I'm Novalix's assistant. I can price a build, show you real work, or take a brief for the team in about a minute.\n\n" +
          "The short version: **you see a free homepage concept before you commit**, the final price is in writing before work starts, and we handle design, build and Google basics so enquiries come to you.",
      },
      { text: "What are you hoping your website will do for the business?" },
    ],
    quick: [
      { label: "I need a website", action: "flow:new" },
      { label: "Redesign mine", action: "flow:redesign" },
      { label: "Prices", action: "intent:pricing" },
      { label: "See work", action: "intent:work" },
      { label: "Talk to a human", action: "intent:human" },
    ],
  };
}

/** Contextual line for the proactive bubble, based on where they are. */
export function proactiveLine(pathname: string): string {
  if (pathname.startsWith("/pricing"))
    return "Not sure which package fits? I'll narrow it down in three questions.";
  if (pathname.startsWith("/projects"))
    return "Want something like these for your business? I can price it.";
  if (pathname.startsWith("/services"))
    return "Questions about this service? Prices and timelines, no sales theatre.";
  if (pathname.startsWith("/sa"))
    return "We build Arabic + English sites for Saudi businesses. Ask me anything.";
  if (pathname.startsWith("/be"))
    return "We work in English, French and Dutch for Belgian businesses. Ask me anything.";
  if (pathname.startsWith("/ae"))
    return "Sharjah or Ajman business? Ask me prices in AED, in English or Arabic.";
  if (pathname.startsWith("/au"))
    return "Looking for a site that brings in local enquiries? I can help you scope it.";
  if (pathname.startsWith("/insights"))
    return "Reading about growth? I can show you what we'd build for your business.";
  return "Want a price for your website? Three quick questions and I'll point you at the right build.";
}

/* ------------------------------------------------------------------ */
/* Guided flow                                                         */
/* ------------------------------------------------------------------ */

export type GuidedStep = {
  key: keyof ChatProfile;
  prompt: string;
  options: { label: string; value: string }[];
  placeholder: string;
};

export const GUIDED_STEPS: GuidedStep[] = [
  {
    key: "businessType",
    prompt:
      "First — what kind of business is it? The build changes a lot between a clinic and a store.",
    placeholder: "Or type it, e.g. garage doors in Riyadh",
    options: [
      { label: "Local services or trades", value: "Local services or trades" },
      { label: "Clinic, salon or spa", value: "Clinic, salon or spa" },
      { label: "Restaurant or café", value: "Restaurant or café" },
      { label: "Retail or online store", value: "Retail or online store" },
      { label: "Professional firm", value: "Professional firm" },
      { label: "Something else", value: "Something else" },
    ],
  },
  {
    key: "situation",
    prompt:
      "And where are you starting from? Be honest — if the current site is fine and just needs content, I'll say so rather than sell you a rebuild.",
    placeholder: "Or describe where you are now",
    options: [
      { label: "No website yet", value: "No website yet" },
      { label: "Old or slow website", value: "Old or slow website" },
      { label: "Site exists, few enquiries", value: "Website exists but few enquiries" },
      { label: "Selling through socials", value: "Selling through social media" },
      { label: "Need POS or software", value: "Needs POS, inventory or custom software" },
    ],
  },
  {
    key: "goal",
    prompt: "Last one. What would make this worth the money in the first few months?",
    placeholder: "Or tell me the outcome you want",
    options: [
      { label: "More calls & enquiries", value: "More calls and enquiries" },
      { label: "Online orders", value: "Online orders" },
      { label: "Bookings or appointments", value: "Bookings or appointments" },
      { label: "Look credible, win bigger work", value: "Credibility and bigger clients" },
      { label: "Run operations better", value: "Better day-to-day operations" },
    ],
  },
];

function has(value: string | undefined, ...needles: string[]) {
  const v = (value ?? "").toLowerCase();
  return needles.some((n) => v.includes(n));
}

export type RecommendationKind = "website" | "ecommerce" | "software" | "restaurant-pos";

export function recommendationKind(profile: ChatProfile): RecommendationKind {
  const ops =
    has(profile.situation, "pos", "software", "inventory") ||
    has(profile.goal, "operations", "inventory", "stock") ||
    profile.entry === "software";
  if (ops)
    return has(profile.businessType, "restaurant", "café", "cafe", "food")
      ? "restaurant-pos"
      : "software";
  if (
    profile.entry === "store" ||
    has(profile.goal, "online orders", "sell") ||
    has(profile.situation, "social") ||
    has(profile.businessType, "retail", "online store", "shop")
  ) {
    return "ecommerce";
  }
  return "website";
}

export function leadServiceFor(profile: ChatProfile): string {
  switch (recommendationKind(profile)) {
    case "ecommerce":
      return LEAD_SERVICES.ecommerce;
    case "software":
      return LEAD_SERVICES.software;
    case "restaurant-pos":
      return LEAD_SERVICES.inventory;
    default:
      return LEAD_SERVICES.website;
  }
}

export function recommendationTurn(profile: ChatProfile): BotTurn {
  const kind = recommendationKind(profile);
  const fewEnquiries = has(profile.situation, "few enquiries", "few inquiries");
  const bookings = has(profile.goal, "booking", "appointment");

  if (kind === "restaurant-pos") {
    return {
      messages: [
        {
          text: "Then I'd start with **Dine3D**, the restaurant POS we build ourselves, rather than bolting together a till, a menu app and a stock spreadsheet. Orders, kitchen screens, QR ordering and inventory sit in one place, and the till keeps taking orders if the internet drops.",
        },
        {
          card: {
            kind: "recommendation",
            eyebrow: "Recommended · Restaurant POS",
            title: "Dine3D, scoped to your branches",
            price: "Quoted after a free scoping call",
            points: [
              "POS for dine-in, takeaway and delivery, with kitchen displays",
              "QR ordering, inventory and food-cost reporting",
              "A website can ride alongside it if you need one",
            ],
            note: "POS pricing depends on branches, tills and hardware, so we quote it in writing after scoping — no package guess.",
          },
          actions: [
            { label: "See Dine3D", href: "/projects/dine3d" },
            { label: "WhatsApp us", href: WA, whatsapp: true },
          ],
        },
        {
          text:
            "Want us to scope it? Leave a brief here and a human replies " +
            CHAT_FACTS.replyTime +
            ".",
        },
      ],
      quick: [QUICK.scoping, QUICK.work, QUICK.human],
    };
  }

  if (kind === "software") {
    return {
      messages: [
        {
          text: "That sounds like custom software rather than a marketing site — which is good news, because it means we shape it around how your team already works instead of forcing a template on you.",
        },
        {
          card: {
            kind: "recommendation",
            eyebrow: "Recommended · Custom software",
            title: "POS, inventory or internal system",
            price: "Quoted after a free scoping call",
            points: [
              "We map your current workflow first, then quote in writing",
              "Dine3D, our own restaurant POS, is the proof we ship operations software",
              "50% upfront, the rest after you've reviewed the agreed build",
            ],
            note: "Software scope varies too much for an honest package price, so the scoping call is free and the quote follows it.",
          },
          actions: [
            { label: "Custom software", href: "/services/custom-software" },
            { label: "Inventory & POS", href: "/services/inventory" },
          ],
        },
      ],
      quick: [QUICK.scoping, QUICK.work, QUICK.whatsapp],
    };
  }

  if (kind === "ecommerce") {
    return {
      messages: [
        {
          text: "A proper store is the move. Socials are great for discovery, but you don't own that audience, checkout happens in DMs, and Google can't find your products. Your own store fixes all three.",
        },
        {
          card: {
            kind: "recommendation",
            eyebrow: "Recommended · Ecommerce",
            title: "Online store, Shopify or custom",
            price: "from $899",
            points: [
              "Product and collection structure shoppers can actually browse",
              "Mobile-first product pages, cart and checkout, payment or COD",
              "WhatsApp order support and basic ecommerce SEO",
              "Free homepage concept first — you see the design before you commit",
            ],
            note: CHAT_FACTS.quote + " " + CHAT_FACTS.payment,
          },
          actions: [
            { label: "See Royal Essence", href: "/projects/royal-essence" },
            { label: "Full pricing", href: "/pricing" },
          ],
        },
        {
          text: "Shall I take a short brief? Name, a way to reach you, and what you sell — that's it.",
        },
      ],
      quick: [QUICK.concept, QUICK.whatsapp, QUICK.prices],
    };
  }

  return {
    messages: [
      {
        text: fewEnquiries
          ? "Here's the honest read: when a site exists but the phone stays quiet, the problem is usually findability and trust, not just looks. People either aren't finding you on Google, or they're finding you and not feeling confident enough to call. The build has to fix both."
          : "A business website built around enquiries is the right starting point — fast on a phone, clear about what you do and where, and easy to call or message from any page.",
      },
      {
        card: {
          kind: "recommendation",
          eyebrow: "Recommended · Business website",
          title: bookings
            ? "Website with bookings built in"
            : "Website that turns searches into enquiries",
          price: "from $699",
          points: [
            "Up to 10 custom pages, with service pages Google can rank individually",
            bookings
              ? "Booking or appointment requests wired to your inbox and WhatsApp"
              : "Lead forms and WhatsApp on every page, so contacting you takes one tap",
            "Blog included, because regular useful posts are how you keep showing up for new searches",
            "Free homepage concept first — you see the design before you commit",
          ],
          note: CHAT_FACTS.timeline + " " + CHAT_FACTS.payment,
        },
        actions: [
          { label: "See Tamkeen Zone", href: "/projects/tamkeen-zone" },
          { label: "Full pricing", href: "/pricing" },
        ],
      },
      {
        text: "We can also run the blogs and SEO monthly after launch, scoped to your market. **Shall I take a short brief for the free concept?**",
      },
    ],
    quick: [QUICK.concept, QUICK.seo, QUICK.whatsapp],
  };
}

/* ------------------------------------------------------------------ */
/* Answers                                                             */
/* ------------------------------------------------------------------ */

const pricingActions: ChatAction[] = [
  { label: "Full pricing page", href: "/pricing" },
  { label: "WhatsApp us", href: WA, whatsapp: true },
];

export const ANSWERS: Record<string, () => BotTurn> = {
  pricing: () => ({
    messages: [
      {
        text: 'Here are the real starting prices — no "it depends" without numbers. What you get for them is a site built to bring in enquiries, not just to exist.',
      },
      { card: { kind: "pricing" }, actions: pricingActions },
      {
        text: "**You see a free homepage concept before you commit**, the final total is confirmed in writing before work starts, and payment is 50% upfront, the rest after your review. Domain, hosting and paid tools are quoted separately when needed.",
      },
    ],
    quick: [QUICK.concept, QUICK.plan, { label: "Monthly care & blogs", action: "intent:care" }],
  }),

  care: () => ({
    messages: [
      {
        text: "After launch you have two different things you might want, and it's worth not confusing them: **care** keeps the site safe and up to date, while **blogs and SEO** are what make it bring in more enquiries over time.",
      },
      { card: { kind: "care" }, actions: [{ label: "Full pricing page", href: "/pricing" }] },
      {
        text: "Every build already includes a post-launch support period, so care is optional. Monthly blogs and SEO don't have a fixed public rate — the right volume depends on your market and competition, so we scope and quote that in writing instead of selling everyone the same package.",
      },
    ],
    quick: [QUICK.seo, QUICK.concept, QUICK.whatsapp],
  }),

  seo: () => ({
    messages: [
      {
        text: "Think of it this way: your homepage can only rank for so much. Every useful blog post is another door into your business — someone searching a specific problem, price or suburb lands on you instead of a competitor, and they arrive already wanting the service.\n\nThat's enquiries you don't pay ads for, and unlike ads they don't stop the day you stop spending.",
      },
      {
        text: "What we handle for you:\n\n• Service and location pages structured the way Google reads them\n• Regular posts written around what your customers actually search\n• Speed, mobile layout and internal links, because a slow site wastes good content\n• You approve the topics and the facts — we don't publish claims about your business we can't stand behind\n\nMonthly blogs and SEO are scoped and quoted to your market. And no, we won't guarantee a ranking — nobody honest can, because Google decides that.",
        actions: [
          { label: "Read our Insights", href: "/insights" },
          { label: "WhatsApp us", href: WA, whatsapp: true },
        ],
      },
    ],
    quick: [
      QUICK.concept,
      QUICK.prices,
      { label: "Can you guarantee Google?", action: "intent:guarantee" },
    ],
  }),

  guarantee: () => ({
    messages: [
      {
        text: "No — and I'd be careful with anyone who says yes. Google ranks pages, not agencies, and no one outside Google controls that or can promise you the top spot by a date.",
      },
      {
        text: "What we can promise is the work that actually moves it: a fast site, service pages for the things people search, regular useful blogs, and clean technical structure. That's how you earn enquiries from Google without paying for every click — it compounds, but it isn't instant, and we'd rather tell you that now than after you've paid.",
      },
    ],
    quick: [QUICK.seo, QUICK.concept, QUICK.human],
  }),

  timeline: () => ({
    messages: [
      {
        text:
          CHAT_FACTS.timeline +
          "\n\nThe thing that usually decides it isn't the code, it's content — photos, services, prices you're happy to publish. We help you pull that together, and you get review links along the way rather than a big reveal at the end.",
      },
      {
        text: "Stores with lots of products, several languages, or custom software take longer. You'll have the timeline in your written quote before work starts, so it isn't a guess you're left holding.",
      },
    ],
    quick: [QUICK.concept, QUICK.prices, QUICK.whatsapp],
  }),

  process: () => ({
    messages: [
      {
        text: "It's deliberately low-risk at the start:\n\n• **Brief** — a few questions here, on WhatsApp, or on a call\n• **Free homepage concept** — you see the design direction before you commit\n• **Written quote** — scope, price and timeline confirmed before work starts\n• **Build** — review links as we go, 50% upfront and the rest after your review\n• **Launch and grow** — support period included, then care or monthly blogs if you want them",
      },
      {
        text:
          "A human replies " +
          CHAT_FACTS.replyTime +
          ", with a practical next step rather than a sales script.",
      },
    ],
    quick: [QUICK.concept, QUICK.plan, QUICK.whatsapp],
  }),

  concept: () => ({
    messages: [
      {
        text:
          "Yes — " +
          CHAT_FACTS.concept.charAt(0).toLowerCase() +
          CHAT_FACTS.concept.slice(1) +
          " It's the fastest way to know whether we're the right fit, and it costs you nothing but a short brief.\n\nIf you like the direction, we confirm the full scope and price in writing. If you don't, you've lost an email.",
      },
    ],
    quick: [QUICK.concept, QUICK.work, QUICK.whatsapp],
  }),

  payment: () => ({
    messages: [
      {
        text:
          "Payment is " +
          CHAT_FACTS.payment.charAt(0).toLowerCase() +
          CHAT_FACTS.payment.slice(1) +
          " You're not paying in full for something you haven't seen, and the free homepage concept comes before any of it.\n\n" +
          CHAT_FACTS.quote +
          " Domain, hosting and paid tools are quoted separately when they're needed, so they don't appear later as a surprise.",
      },
      {
        text: "For the exact payment route for your country, a human will confirm it with your quote — I'd rather not improvise banking details in a chat window.",
      },
    ],
    quick: [QUICK.prices, QUICK.concept, QUICK.human],
  }),

  affordable: () => ({
    messages: [
      {
        text: "Fair question. We're a remote team without agency layers — no account managers passing messages to the people doing the work, and no city-centre office folded into your invoice. You talk to the team building it.",
      },
      {
        text: "The packages are also tightly scoped, which cuts both ways: a business website from $699 covers up to 10 custom pages and the enquiry setup, and if you need more we put it in the written quote rather than quietly thinning the work. The free concept and 50/50 payment exist so you can judge us on what you see.",
      },
    ],
    quick: [QUICK.concept, QUICK.work, QUICK.prices],
  }),

  expensive: () => ({
    messages: [
      {
        text: "I won't pretend it's the cheapest option — a template someone installs in an afternoon costs less. The difference is what happens after: service pages Google can rank, a phone-first layout, lead forms and WhatsApp wired properly, and a blog so the site keeps earning enquiries.",
      },
      {
        text: "If budget is the real constraint, tell us the number. We'd rather scope a smaller first phase honestly — fewer pages now, grow later — than sell you everything at once. The concept is free either way.",
      },
    ],
    quick: [QUICK.concept, QUICK.prices, QUICK.whatsapp],
  }),

  location: () => ({
    messages: [
      {
        text:
          "We're a remote team, and we work with clients across " +
          CHAT_FACTS.markets +
          ". Our Belgium business contact address is " +
          CHAT_FACTS.belgiumContact +
          " — that's a business contact address, not a walk-in office, and I won't dress it up as one.",
      },
      {
        text:
          "In practice you get the team directly on WhatsApp and email, review links as the build progresses, and a reply " +
          CHAT_FACTS.replyTime +
          ". Being remote is also a large part of why the prices look like they do.",
      },
      { card: { kind: "human" } },
    ],
    quick: [QUICK.concept, QUICK.work, QUICK.prices],
  }),

  human: () => ({
    messages: [
      {
        text:
          "Of course. WhatsApp is usually fastest, and a human replies " +
          CHAT_FACTS.replyTime +
          " — often sooner in business hours. You can also leave the brief here and we'll come back to you.",
      },
      { card: { kind: "human" } },
    ],
    quick: [QUICK.lead, QUICK.prices, QUICK.work],
  }),

  work: () => ({
    messages: [
      {
        text: "Here's work you can actually open and judge — Saudi corporate sites, a Shopify fragrance store, and two products we run ourselves: Dine3D, our restaurant POS, and Tool Mixo, 109 free tools in eight languages.",
      },
      {
        card: { kind: "projects" },
        actions: [{ label: "All projects", href: "/projects" }],
      },
      {
        text: "Want me to point at the closest match for your business and price something similar?",
      },
    ],
    quick: [QUICK.plan, QUICK.concept, QUICK.whatsapp],
  }),

  services: () => ({
    messages: [
      {
        text: "We build the website, the store, and the software behind the counter:\n\n• **Custom websites and WordPress** — built around enquiries, with service pages and a blog\n• **Shopify and ecommerce** — products, checkout, payment or COD, WhatsApp order support\n• **Web applications** — dashboards, portals and customer-facing tools\n• **Custom software, inventory and POS** — Dine3D is our own restaurant system\n• **Monthly blogs and SEO, plus care** — so the site keeps working after launch",
        actions: [{ label: "All services", href: "/services" }],
      },
      {
        text: "Tell me what your business needs more of — calls, orders, bookings — and I'll narrow it down.",
      },
    ],
    quick: [QUICK.plan, QUICK.prices, QUICK.work],
  }),

  wordpress: () => ({
    messages: [
      {
        text: "Both are good answers to different questions.\n\n**WordPress** suits you if you want to edit pages and publish posts yourself, or you need a familiar admin and plugins. **A custom build** suits you if speed, a distinctive design, or specific functionality matter more — there's no plugin stack to maintain, and we handle changes for you.",
      },
      {
        text: "We'll recommend one based on how often you'll actually update the site, not on which is easier for us. Either way the blog, service pages and enquiry setup are in from the start.",
        actions: [
          { label: "WordPress", href: "/services/wordpress" },
          { label: "Custom websites", href: "/services/custom-websites" },
        ],
      },
    ],
    quick: [QUICK.concept, QUICK.prices, QUICK.whatsapp],
  }),

  shopify: () => ({
    messages: [
      {
        text: "Yes — ecommerce stores start from **$899**, on Shopify or custom. Royal Essence is a Shopify fragrance store we built, so you can see the standard before you decide.",
      },
      {
        text: "The build covers product and collection structure, mobile product pages, cart and checkout improvements, payment or COD setup, shipping and policy pages, WhatsApp order support and basic ecommerce SEO. If you're selling through socials today, the win is owning the checkout and letting Google find your products.",
        actions: [
          { label: "See Royal Essence", href: "/projects/royal-essence" },
          { label: "Shopify & ecommerce", href: "/services/shopify-ecommerce" },
        ],
      },
    ],
    quick: [QUICK.concept, QUICK.prices, QUICK.whatsapp],
  }),

  pos: () => ({
    messages: [
      {
        text: "POS, inventory and custom software are quoted after a free scoping call rather than sold as a package — branches, tills, hardware and how your team works today change the price too much for an honest fixed number.",
      },
      {
        text: "Dine3D, our own restaurant POS, is the best proof here: dine-in, takeaway and delivery orders, kitchen screens, QR ordering, recipe-linked inventory and reporting, with the till still taking orders when the internet drops. For retail or warehousing we shape inventory around your workflow instead of the other way round.",
        actions: [
          { label: "See Dine3D", href: "/projects/dine3d" },
          { label: "Inventory & POS", href: "/services/inventory" },
        ],
      },
    ],
    quick: [QUICK.scoping, QUICK.work, QUICK.whatsapp],
  }),

  restaurant: () => ANSWERS.pos(),

  automation: () => ({
    messages: [
      {
        text: "AI lead automation starts from **$499** — and you're using a version of the idea right now. The point isn't a clever chatbot; it's that a visitor at 11pm gets a price, an answer and a way to leave their details instead of bouncing to a competitor.",
      },
      {
        text: "We set up the assistant around your real services and prices, capture leads into email or a sheet, and build in a human handoff so it never traps someone who wants a person. It can sit on a site we build or one you already have.",
      },
    ],
    quick: [QUICK.lead, QUICK.prices, QUICK.whatsapp],
  }),

  arabic: () => ({
    messages: [
      {
        text: "Yes — Arabic and English together is normal work for us in Saudi Arabia and the UAE. Proper right-to-left layout, not just translated text dropped into an English design, with WhatsApp front and centre because that's how your customers actually enquire.",
      },
      {
        text: "Tamkeen Zone and EBN AL ARAB are Saudi builds you can open and judge. Languages do affect the quote, so we'll confirm the exact scope in writing before work starts.",
        actions: [
          { label: "Web design in Saudi Arabia", href: "/sa/en/web-design-saudi-arabia" },
          { label: "See Tamkeen Zone", href: "/projects/tamkeen-zone" },
        ],
      },
    ],
    quick: [QUICK.concept, QUICK.whatsapp, QUICK.prices],
  }),

  belgium: () => ({
    messages: [
      {
        text: "Belgium is one of our core markets, and we build in English, French and Dutch — including the unglamorous part, which is service pages in the language your customers actually search in.",
      },
      {
        text:
          "Our Belgium business contact is in Brussels, with a Belgian WhatsApp line on " +
          CHAT_FACTS.whatsappBelgium.phone +
          ". The team works remotely, so I'll be straight with you: it isn't a walk-in office, and the saving shows up in the price.",
        actions: [
          { label: "Web design in Belgium", href: "/be/en/web-design-belgium" },
          { label: "En français", href: "/be/fr/creation-site-web-belgique" },
          { label: "In het Nederlands", href: "/be/nl/webdesign-belgie" },
        ],
      },
    ],
    quick: [QUICK.concept, QUICK.prices, QUICK.human],
  }),

  australia: () => ({
    messages: [
      {
        text: "Yes, Australia is a market we actively build for — mostly service businesses where the website has one job: turn a local Google search into a call or a quote request.",
      },
      {
        text:
          "That usually means a page per service, suburb and area coverage written properly rather than stuffed in a footer, and regular blogs so you keep showing up for new searches without paying for every click. Time zones are manageable — you get review links and a reply " +
          CHAT_FACTS.replyTime +
          ".",
        actions: [
          {
            label: "Small business web design in Australia",
            href: "/au/en/small-business-web-design",
          },
        ],
      },
    ],
    quick: [QUICK.concept, QUICK.seo, QUICK.prices],
  }),

  markets: () => ({
    messages: [
      {
        text:
          "We work with clients in " +
          CHAT_FACTS.markets +
          ". Remote is the model, so your country matters less than your customers': the languages they search in, whether they call or WhatsApp, and what your competitors' sites look like.",
      },
    ],
    quick: [QUICK.plan, QUICK.concept, QUICK.whatsapp],
  }),

  redesign: () => ({
    messages: [
      {
        text: "We look before we recommend. If the foundation is sound and the site is just missing service pages, blogs or a clear way to enquire, fixing it is cheaper and we'd rather say so. If it's slow, hard to use on a phone, or built on something nobody can maintain, a rebuild usually costs less over a year than patching it.",
      },
      {
        text: "Send us the current URL in your brief and you'll get a straight answer on which one you are — along with a free homepage concept if a rebuild makes sense.",
      },
    ],
    quick: [
      { label: "Review my current site", action: "lead:start" },
      QUICK.prices,
      QUICK.whatsapp,
    ],
  }),

  edit: () => ({
    messages: [
      {
        text: "If you want to edit it yourself, we'll build it that way — WordPress, or a custom site with content management for the parts you'll actually change, like blogs, products and prices.",
      },
      {
        text: "Plenty of owners would rather send a WhatsApp message and have it done, which is what Website Care at $59/mo covers, minor changes included. Tell us which person you are and we'll pick the build to match, rather than handing you an admin panel you'll open twice.",
      },
    ],
    quick: [
      QUICK.concept,
      { label: "WordPress or custom?", action: "intent:wordpress" },
      QUICK.prices,
    ],
  }),

  content: () => ({
    messages: [
      {
        text: "Yes, we help with the words — service pages written around what customers search, and blogs after launch if you take the monthly plan. You won't be handed blank pages and wished luck.",
      },
      {
        text: "What we need from you is the truth about the business: services, areas, photos, and anything you can prove. You approve topics and facts before anything publishes, because invented claims on your own site tend to come back and bite.",
      },
    ],
    quick: [QUICK.seo, QUICK.concept, QUICK.whatsapp],
  }),

  ownership: () => ({
    messages: [
      {
        text: "Your domain and business accounts stay in your name — that's non-negotiable, and it's the thing that traps people with the wrong agency. We help you register and connect everything, but we don't hold your domain hostage.",
      },
      {
        text: "The written quote spells out what's handed over at launch, including access and content, so you know where you stand before you pay anything. If a detail matters to you, ask for it in that quote and we'll put it there.",
      },
    ],
    quick: [QUICK.concept, QUICK.human, QUICK.prices],
  }),

  hosting: () => ({
    messages: [
      {
        text: "Domain, hosting and paid third-party tools are quoted separately when they're needed — they're small, but I'd rather name them now than surprise you later.",
      },
      {
        text: "We help you register the domain in your own name, connect hosting and email, and set up analytics. If you already have a domain and hosting you're happy with, we'll usually build on what you have.",
      },
    ],
    quick: [QUICK.prices, QUICK.concept, QUICK.whatsapp],
  }),

  bookings: () => ({
    messages: [
      {
        text: "Yes — booking and appointment requests are a common part of a business website, wired so the request lands in your inbox and, if you want it, on WhatsApp as well. For clinics and salons that's often the single biggest win, because people book at night when nobody's answering the phone.",
      },
      {
        text: "If you need real calendars, deposits or staff scheduling, that's a bigger scope and we'll quote it in writing rather than pretend a contact form is a booking system.",
      },
    ],
    quick: [QUICK.concept, QUICK.prices, QUICK.whatsapp],
  }),

  multilingual: () => ({
    messages: [
      {
        text: "Yes. We build Arabic with proper right-to-left layout for Saudi Arabia and the UAE, and English, French and Dutch for Belgium. The important part isn't the language switcher — it's service pages written in the language your customers search in, so each version can be found on Google in its own right.",
      },
      {
        text: "Languages affect the quote, so we'll confirm exactly which pages exist in which language before work starts.",
      },
    ],
    quick: [QUICK.concept, QUICK.prices, QUICK.whatsapp],
  }),

  app: () => ({
    messages: [
      {
        text: "We build web applications — dashboards, customer portals, internal tools and POS or inventory systems that run in the browser and work on phones, tablets and tills without an app-store install.",
      },
      {
        text: "If you specifically need a native iOS or Android app, tell a human what it has to do and you'll get a straight answer on whether we're the right team. Dine3D is a good example of the operations software we ship ourselves.",
        actions: [
          { label: "Web applications", href: "/services/web-apps" },
          { label: "See Dine3D", href: "/projects/dine3d" },
        ],
      },
    ],
    quick: [QUICK.scoping, QUICK.human, QUICK.work],
  }),

  speed: () => ({
    messages: [
      {
        text: "Speed is part of the build, not an upsell. Most of your visitors are on a phone, often on a mediocre connection, and a slow page loses them before they've read a word — it also works against you on Google.",
      },
      {
        text: "So images are compressed properly, pages aren't loaded down with plugins they don't need, and we check the key journeys across common screen sizes before launch. If your current site is the slow one, send the URL and we'll tell you whether it's fixable.",
      },
    ],
    quick: [
      { label: "Review my current site", action: "lead:start" },
      QUICK.prices,
      QUICK.whatsapp,
    ],
  }),

  revisions: () => ({
    messages: [
      {
        text: "The business website package includes two revision rounds, and you see review links as we build rather than one big reveal — so corrections happen while they're cheap.",
      },
      {
        text: "The free homepage concept does a lot of this work up front. If the direction is right there, the rest of the site rarely needs rescuing.",
      },
    ],
    quick: [QUICK.concept, QUICK.prices, QUICK.whatsapp],
  }),

  ads: () => ({
    messages: [
      {
        text: "Our focus is the site and the enquiries it earns from Google — service pages, blogs and a layout that makes calling you easy. That's the asset you keep, whereas ad traffic stops the day the budget does.",
      },
      {
        text: "If you're already running ads, a faster page with a clear offer will usually get more out of the same spend. For managing ad campaigns themselves, ask a human and you'll get an honest answer rather than a bundle.",
      },
    ],
    quick: [QUICK.seo, QUICK.concept, QUICK.human],
  }),

  branding: () => ({
    messages: [
      {
        text: "Design is included in the build — layout, type, colour and the way your business comes across on a phone. If you have a logo and brand colours, we design around them.",
      },
      {
        text: "A full identity from scratch is a separate conversation, so mention it in your brief and a human will scope it properly instead of me guessing a price here.",
      },
    ],
    quick: [QUICK.concept, QUICK.work, QUICK.whatsapp],
  }),

  greeting: () => ({
    messages: [
      {
        text: "Hi there. I can price a build, show you real work, or take a short brief for a free homepage concept. What's your business, and what do you need the site to do?",
      },
    ],
    quick: [QUICK.plan, QUICK.prices, QUICK.work, QUICK.human],
  }),

  thanks: () => ({
    messages: [
      {
        text:
          "You're welcome. If you'd like the team to look at your business properly, leave a short brief or message us on WhatsApp — a human replies " +
          CHAT_FACTS.replyTime +
          ", and the homepage concept is free.",
      },
    ],
    quick: [QUICK.concept, QUICK.whatsapp],
  }),

  offTopic: () => ({
    messages: [
      {
        text: "That's outside what I'm here for — I'm Novalix's assistant, so websites, stores, software and getting you found on Google are my territory.\n\nAnything about a build for your business I can probably answer on the spot.",
      },
    ],
    quick: [QUICK.plan, QUICK.prices, QUICK.human],
  }),
};

export function answerIntent(intent: string): BotTurn {
  return (ANSWERS[intent] ?? ANSWERS.offTopic)();
}

/** Graceful unknown: admit it, then make the human route effortless. */
export function unknownTurn(question: string): BotTurn {
  const brief = `Hi Novalix, I asked your website assistant: "${question.slice(0, 240)}" — could a human help?`;
  return {
    messages: [
      {
        text: "I don't have a confident answer for that, and I'd rather say so than invent one. A human can answer it properly — WhatsApp is fastest, and I've prefilled your question so you don't have to type it again.",
        actions: [
          { label: "Ask on WhatsApp", href: primaryWhatsapp(brief), primary: true, whatsapp: true },
          {
            label: "Email " + CHAT_FACTS.email,
            href: `mailto:${CHAT_FACTS.email}?subject=${encodeURIComponent("Question for Novalix")}&body=${encodeURIComponent(brief)}`,
          },
        ],
      },
      { text: "Or leave a brief here and we'll come back to you " + CHAT_FACTS.replyTime + "." },
    ],
    quick: [QUICK.lead, QUICK.prices, QUICK.plan],
  };
}

/* ------------------------------------------------------------------ */
/* Intent matching                                                     */
/* ------------------------------------------------------------------ */

/** Typos we actually expect from someone typing quickly on a phone. */
const TYPOS: Record<string, string> = {
  websight: "website",
  websit: "website",
  webiste: "website",
  wbsite: "website",
  prce: "price",
  prise: "price",
  pricng: "pricing",
  costt: "cost",
  coast: "cost",
  shopfy: "shopify",
  shopifi: "shopify",
  wordpres: "wordpress",
  wordprss: "wordpress",
  guarentee: "guarantee",
  garantee: "guarantee",
  gurantee: "guarantee",
  gaurantee: "guarantee",
  googel: "google",
  gogle: "google",
  resturant: "restaurant",
  restaurent: "restaurant",
  restraunt: "restaurant",
  timline: "timeline",
  watsapp: "whatsapp",
  whatsap: "whatsapp",
  whtsapp: "whatsapp",
  buisness: "business",
  bussiness: "business",
  invntory: "inventory",
  inventry: "inventory",
  eccomerce: "ecommerce",
  ecomerce: "ecommerce",
  ecommrce: "ecommerce",
  arabik: "arabic",
  belguim: "belgium",
  austrailia: "australia",
  austrlia: "australia",
  maintanance: "maintenance",
  maintainance: "maintenance",
  hostng: "hosting",
  domian: "domain",
  redesing: "redesign",
  redsign: "redesign",
  enquries: "enquiries",
  qoute: "quote",
  qoutation: "quotation",
  pakage: "package",
  pakages: "packages",
  apointment: "appointment",
  bokings: "bookings",
  langauges: "languages",
};

export function normalize(input: string): string {
  const base = input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .replace(/e-commerce/g, "ecommerce")
    .replace(/[^a-z0-9+$%./ -]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return base
    .split(" ")
    .map((word) => TYPOS[word] ?? word)
    .join(" ");
}

function editDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 1) return 2;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[b.length];
}

function hasWord(text: string, tokens: string[], word: string): boolean {
  if (text.includes(word)) return true;
  if (word.length < 6) return false;
  return tokens.some((t) => t.length >= 5 && editDistance(t, word) <= 1);
}

type Rule = { intent: string; patterns?: RegExp[]; words?: string[]; weight?: number };

/**
 * Order is the tiebreaker, so the questions with a right and wrong answer
 * (guarantees, location, ownership) sit above the broad sales topics.
 */
const RULES: Rule[] = [
  {
    intent: "guarantee",
    weight: 4,
    patterns: [
      /guarantee|guaranteed|promise.*(rank|google|first|top)/,
      /(rank|ranking).*(1|one|first|top|guarantee)/,
      /(first|top|number 1|#1).*(google|search)/,
      /how (fast|quickly|soon).*(rank|google|seo)/,
    ],
    words: ["guarantee"],
  },
  {
    intent: "human",
    weight: 3,
    patterns: [
      /(talk|speak|chat|connect).*(human|person|someone|team|real)/,
      /(human|real person|agent|representative|call me|phone number|contact (you|details|info)|email address)/,
      /^(whatsapp|email|phone|contact|call)\b/,
      /whatsapp (number|you|me)/,
    ],
    words: ["human"],
  },
  {
    intent: "location",
    weight: 3,
    patterns: [
      /where (are|r) (you|u|the team)/,
      /(your|the) (office|location|address)/,
      /(based|located) (where|in)/,
      /are you (in|from|based|real|legit)/,
      /(remote|walk in|visit your|meet in person|in person)/,
    ],
  },
  {
    intent: "ownership",
    weight: 3,
    patterns: [
      /(who owns|ownership|own (the|my) (site|website|domain|code)|domain (in|under) my)/,
      /(handover|hand over|source code|access to (the|my)|locked in|lock in|leave you|switch (agency|developer))/,
    ],
    words: ["ownership"],
  },
  {
    intent: "affordable",
    patterns: [
      /why (so |are you )?(cheap|affordable|inexpensive|low)/,
      /(too cheap|suspicious|scam|legit|trust you|catch\b|hidden (cost|charge|fee))/,
    ],
  },
  {
    intent: "expensive",
    patterns: [
      /(too expensive|too much|overpriced|cheaper|discount|lower price|best price|negotiate|budget is|can you do it for)/,
    ],
    words: ["expensive", "discount"],
  },
  {
    intent: "concept",
    patterns: [
      /(free )?(concept|mockup|mock up|demo|sample|preview|prototype)/,
      /see (it|the design) (first|before)/,
    ],
    words: ["concept", "mockup"],
  },
  {
    intent: "payment",
    patterns: [
      /(how do i pay|payment|deposit|upfront|advance|installment|instalment|pay in|50%|invoice|bank transfer|card\b|paypal|wise)/,
    ],
    words: ["payment", "deposit", "invoice"],
  },
  {
    intent: "timeline",
    patterns: [
      /how long|how (fast|quick|soon) (can|will|do)|timeline|turnaround|deadline|when (can|will) (it|you|i)|urgent|rush|days|weeks/,
    ],
    words: ["timeline"],
  },
  {
    intent: "care",
    patterns: [
      /(maintenance|care plan|support after|after launch|ongoing support|monthly (fee|charge|plan|support)|updates? (included|after)|backups?|security (checks|updates))/,
    ],
    words: ["maintenance"],
  },
  {
    intent: "seo",
    patterns: [
      /\bseo\b|blogs?|blogging|rank(ing)? (on|in) google|found on google|google (search|visibility|traffic)|more (traffic|visitors|enquiries|inquiries|customers|leads)|get (found|customers|leads|enquiries)|local (search|seo)|content marketing/,
    ],
    words: ["blogging"],
  },
  {
    intent: "redesign",
    patterns: [
      /(redesign|rebuild|revamp|fix my|improve my|existing (site|website)|current (site|website)|my (site|website) is (old|slow|outdated|ugly|bad|not)|old website|outdated|modernise|modernize)/,
    ],
    words: ["redesign", "rebuild"],
  },
  {
    intent: "arabic",
    patterns: [/arabic|rtl|right to left|saudi|riyadh|jeddah|uae|dubai|abu dhabi|emirates|gulf/],
    words: ["arabic", "saudi"],
  },
  {
    intent: "belgium",
    patterns: [
      /belgium|belgian|brussels|bruxelles|flanders|flemish|wallonia|antwerp|ghent|french|dutch|francais|nederlands/,
    ],
    words: ["belgium", "brussels"],
  },
  {
    intent: "australia",
    patterns: [/australia|australian|sydney|melbourne|brisbane|perth|adelaide|suburb/],
    words: ["australia"],
  },
  {
    intent: "markets",
    patterns: [
      /(which|what) (countries|markets)|do you work (with|in)|clients in|canada|canadian|toronto|united states|\busa\b|america|pakistan|karachi|lahore|international/,
    ],
  },
  {
    intent: "multilingual",
    patterns: [
      /(multilingual|multi lingual|two languages|several languages|other languages|languages do you|translation|translate)/,
    ],
    words: ["multilingual", "languages"],
  },
  {
    intent: "wordpress",
    patterns: [
      /wordpress|\bwp\b|custom (or|vs|versus)|vs custom|which platform|what platform|built (in|on|with) (what|which)|technology|tech stack|next\.?js|react/,
    ],
    words: ["wordpress"],
  },
  {
    intent: "shopify",
    patterns: [
      /shopify|ecommerce|online store|web ?shop|sell (online|products)|selling online|products online|checkout|woocommerce|store for/,
    ],
    words: ["shopify", "ecommerce"],
  },
  {
    intent: "pos",
    patterns: [
      /\bpos\b|point of sale|inventory|stock (system|management|control)|warehouse|till|billing (system|software)|invoicing system|erp\b|custom software|internal (system|tool)|management system/,
    ],
    words: ["inventory"],
  },
  {
    intent: "restaurant",
    patterns: [
      /restaurant|cafe|coffee shop|dine3d|kitchen|menu (system|app)|qr (menu|ordering)|food (business|cost)/,
    ],
    words: ["restaurant", "dine3d"],
  },
  {
    intent: "automation",
    patterns: [
      /chatbot|ai (assistant|automation|chat)|automation|automate|auto (reply|respond)|answer (customers|enquiries) automatically/,
    ],
    words: ["chatbot", "automation"],
  },
  {
    intent: "bookings",
    patterns: [
      /booking|appointment|reservation|schedule (clients|appointments)|calendar|clinic|salon|spa\b|dental|dentist/,
    ],
    words: ["bookings", "appointment"],
  },
  {
    intent: "edit",
    patterns: [
      /(edit|update|change) (it|the site|the website|content|pages)? ?(myself|my self|on my own)/,
      /(cms|admin panel|dashboard to|can i (edit|update|change|add))/,
    ],
  },
  {
    intent: "content",
    patterns: [
      /(write|writing) (the )?(content|copy|text|blogs)|content (included|writing|provided)|who writes|copywriting|photos|images (included|provided)|do i (need|have) to (write|provide)/,
    ],
    words: ["copywriting"],
  },
  {
    intent: "hosting",
    patterns: [
      /hosting|domain (name|included|cost|registration)?|server|ssl|email (setup|accounts|hosting)/,
    ],
    words: ["hosting", "domain"],
  },
  {
    intent: "speed",
    patterns: [
      /(site|website|page) (is |speed|slow|fast|loading)|performance|load (time|fast)|core web vitals|lighthouse|slow (site|website|loading)/,
    ],
    words: ["performance"],
  },
  {
    intent: "revisions",
    patterns: [
      /revision|changes (included|allowed)|how many (changes|rounds)|if i (dont|do not) like/,
    ],
    words: ["revisions"],
  },
  {
    intent: "ads",
    patterns: [
      /(google ads|facebook ads|instagram ads|meta ads|ppc|paid ads|advertising|run ads|social media marketing)/,
    ],
  },
  {
    intent: "branding",
    patterns: [/(logo|branding|brand identity|colours and fonts|colors and fonts)/],
    words: ["branding"],
  },
  {
    intent: "app",
    patterns: [
      /(mobile app|ios|android|app store|web app|web application|dashboard|portal|saas|platform)/,
    ],
    words: ["dashboard"],
  },
  {
    intent: "work",
    patterns: [
      /(portfolio|examples?|previous work|past work|case stud|clients|have you (built|done|worked)|show me|see (your|some) work|samples of|tamkeen|royal essence|ebn)/,
    ],
    words: ["portfolio"],
  },
  {
    intent: "services",
    patterns: [
      /(what (do you|services)|services do you|what can you (do|build|make)|do you (build|make|offer|do) (websites|sites|apps|software)|your services)/,
    ],
  },
  {
    intent: "process",
    patterns: [
      /(how (does|do) (it|this|we) (work|start)|get started|next steps?|process|what happens|how to start|start a project|begin)/,
    ],
    words: ["process"],
  },
  {
    intent: "pricing",
    patterns: [
      /(\bprice[sd]?\b|\bpricing\b|\bcosts?\b|how much|\bquotes?\b|\bquotation\b|\bestimate\b|\bpackages?\b|\brates?\b|\bcharges?\b|\bfees?\b|\$\d|\bbudget\b)/,
    ],
    words: ["pricing"],
  },
  {
    intent: "thanks",
    patterns: [/^(thanks|thank you|great|perfect|awesome|ok thanks|shukriya|merci|bedankt)\b/],
  },
  {
    intent: "greeting",
    patterns: [
      /^(hi|hello|hey|salam|assalam|aoa|good (morning|afternoon|evening)|bonjour|hallo)\b[\s!.]*$/,
    ],
  },
  {
    intent: "offTopic",
    patterns: [
      /(weather|news|football|cricket|recipe|joke|poem|homework|essay|translate this|write (me )?code|debug|who is the|capital of|stock price|bitcoin|movie|song)/,
    ],
  },
];

const PRICE_RE = /(price|pricing|cost|how much|quote|quotation|charge|fee|rate|package|\$)/;

/**
 * Match free text to an intent, or return null when we aren't confident.
 * Returning null matters: it's what sends a question to /api/chat, and then
 * to a human, instead of the chat confidently answering the wrong thing.
 */
export function matchIntent(input: string): string | null {
  const text = normalize(input);
  if (!text) return null;
  const tokens = text.split(" ");

  // A price question about a specific thing should answer that thing, not
  // dump the whole price list on someone who asked about a till.
  if (PRICE_RE.test(text)) {
    if (/\bpos\b|inventory|restaurant|dine3d|custom software|warehouse|till/.test(text))
      return "pos";
    if (/maintenance|care|monthly|support/.test(text)) return "care";
    if (/\bseo\b|blog/.test(text)) return "seo";
    if (/shopify|ecommerce|online store|store|shop/.test(text)) return "shopify";
    if (/chatbot|automation|ai\b/.test(text)) return "automation";
    if (/arabic|saudi|belgium|french|dutch|australia/.test(text)) return "pricing";
  }

  // Weather in Lahore is not a Pakistan-market question. Strong off-topic
  // signals win unless the person is clearly asking about a build.
  if (
    /(weather|recipe|joke|poem|homework|essay|sponsor|stock price|bitcoin|capital of|football teams?|cricket score)/.test(
      text,
    ) &&
    !/(website|site|store|software|build|design|price|cost)/.test(text)
  ) {
    return "offTopic";
  }

  let best: { intent: string; score: number } | null = null;
  for (const rule of RULES) {
    let score = 0;
    for (const pattern of rule.patterns ?? []) if (pattern.test(text)) score += 10;
    for (const word of rule.words ?? []) if (hasWord(text, tokens, word)) score += 3;
    if (!score) continue;
    score += rule.weight ?? 0;
    if (!best || score > best.score) best = { intent: rule.intent, score };
  }
  if (best && best.score >= 10) return best.intent;

  // Clear buying intent with no specific question: start the guided flow
  // rather than answering with a brochure.
  if (
    /(i need|i want|we need|we want|looking for|interested in|build me|make me|create|develop).*(website|site|store|shop|software|system)/.test(
      text,
    ) ||
    /(website|site) for (my|our|a)/.test(text) ||
    /^(website|new website|a website|web design)$/.test(text)
  ) {
    return "plan";
  }
  return null;
}

export type FreeTextResult = { intent: string; turn: BotTurn };

/** Answer free text locally, or return null if we shouldn't guess. */
export function respondFreeText(input: string): FreeTextResult | null {
  const intent = matchIntent(input);
  if (!intent) return null;
  if (intent === "plan") {
    return {
      intent,
      turn: {
        messages: [
          {
            text: "Good — let's scope it properly instead of me quoting blind. Three quick questions and I'll point you at the right build and price.",
          },
        ],
        effect: "guided",
      },
    };
  }
  return { intent, turn: answerIntent(intent) };
}

/** Flatten a turn to plain text, for the server fallback and API context. */
export function turnToPlainText(turn: BotTurn): string {
  const parts: string[] = [];
  for (const message of turn.messages) {
    if (message.text) parts.push(message.text.replace(/\*\*/g, ""));
    const card = message.card;
    if (!card) continue;
    if (card.kind === "pricing") {
      parts.push(CHAT_PRICES.map((p) => `• ${p.name}: ${p.price} — ${p.note}`).join("\n"));
    } else if (card.kind === "care") {
      parts.push(CHAT_CARE.map((p) => `• ${p.name}: ${p.price} — ${p.note}`).join("\n"));
    } else if (card.kind === "projects") {
      parts.push(CHAT_PROJECTS.map((p) => `• ${p.name} (${p.kind}) — ${p.detail}`).join("\n"));
    } else if (card.kind === "human") {
      parts.push(
        `WhatsApp (primary): ${CHAT_FACTS.whatsappPakistan.phone}\nBelgium business contact: ${CHAT_FACTS.whatsappBelgium.phone}\nEmail: ${CHAT_FACTS.email}`,
      );
    } else if (card.kind === "recommendation") {
      parts.push(
        `${card.title} — ${card.price}\n${card.points.map((p) => `• ${p}`).join("\n")}\n${card.note}`,
      );
    } else if (card.kind === "summary") {
      parts.push(card.rows.map((r) => `${r.label}: ${r.value}`).join("\n"));
    }
  }
  return parts.join("\n\n");
}
