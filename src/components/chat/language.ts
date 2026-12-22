/**
 * Chat language layer — English, Arabic, French, Dutch, Urdu.
 *
 * The visitor's language is detected from their message (script first,
 * then keyword signals for romanised Urdu / French / Dutch). Core
 * answers (prices, contact, work, SEO, timeline) are answered locally
 * in that language from the same knowledge file, so numbers stay exact
 * even when the AI route is down. Anything else goes to /api/chat with
 * the detected language, and the model is instructed to reply in it.
 */

import {
  CHAT_FACTS,
  CHAT_PRICES,
  CHAT_CARE,
  primaryWhatsapp,
  DEFAULT_WHATSAPP_MESSAGE,
} from "./knowledge";
import type { BotTurn } from "./brain";

export type ChatLanguage = "en" | "ar" | "fr" | "nl" | "ur";

export const LANGUAGE_NAMES: Record<ChatLanguage, string> = {
  en: "English",
  ar: "Arabic",
  fr: "French",
  nl: "Dutch",
  ur: "Urdu",
};

export const isRtl = (lang: ChatLanguage) => lang === "ar" || lang === "ur";

export function languageFromPathname(pathname: string): ChatLanguage {
  if (pathname.startsWith("/sa/ar") || pathname.startsWith("/ae/ar")) return "ar";
  if (pathname.startsWith("/be/fr")) return "fr";
  if (pathname.startsWith("/be/nl")) return "nl";
  return "en";
}

const URDU_SCRIPT = /[ٹڈڑےھںؤئۂۃ]/u;
const ARABIC_SCRIPT = /[\u0600-\u06FF]/;

export function detectLanguage(text: string, fallback: ChatLanguage = "en"): ChatLanguage {
  const t = ` ${text.toLowerCase()} `;
  if (ARABIC_SCRIPT.test(text)) return URDU_SCRIPT.test(text) ? "ur" : "ar";
  const score = (words: string[]) => words.reduce((n, w) => n + (t.includes(w) ? 1 : 0), 0);
  const ur = score([
    " mujhe ",
    " chahiye",
    " kitne",
    " kitna",
    " hai ",
    " hain ",
    " aap ",
    " website ban",
    " qeemat",
    " paisay",
    " kaam ",
    " karna",
    " batao",
    " assalam",
    " bhai ",
  ]);
  const fr = score([
    " bonjour",
    " combien",
    " prix",
    " je veux",
    " je voudrais",
    " site web",
    " merci",
    " pour mon",
    " entreprise",
    " devis",
    " coûter",
    " couter",
  ]);
  const nl = score([
    " hallo",
    " hoeveel",
    " prijs",
    " ik wil",
    " website laten",
    " bedankt",
    " voor mijn",
    " bedrijf",
    " offerte",
    " kosten",
    " maken",
  ]);
  const best = Math.max(ur, fr, nl);
  if (best === 0) return fallback;
  if (best === ur) return "ur";
  if (best === fr) return "fr";
  return "nl";
}

type Intent = "pricing" | "human" | "work" | "seo" | "timeline" | "services";

const INTENT_WORDS: Record<Intent, RegExp> = {
  pricing:
    /(price|pricing|cost|how much|سعر|أسعار|كم|تكلفة|prix|combien|coût|prijs|hoeveel|kosten|qeemat|kitne|kitna|قیمت|کتنے|کتنا)/i,
  human:
    /(human|whatsapp|contact|call|واتساب|تواصل|اتصال|contacter|appeler|contact|bellen|رابطہ|بات)/i,
  work: /(work|portfolio|examples|أعمال|نماذج|travaux|exemples|werk|voorbeelden|کام|مثالیں)/i,
  seo: /(seo|google|ranking|rank|جوجل|ظهور|référencement|vindbaar|رینک)/i,
  timeline: /(how long|timeline|مدة|متى|délai|combien de temps|hoe lang|termijn|کتنے دن|وقت)/i,
  services: /(services|خدمات|prestations|diensten|خدمات|سروس)/i,
};

export function localizedIntent(text: string): Intent | null {
  for (const [intent, re] of Object.entries(INTENT_WORDS) as [Intent, RegExp][]) {
    if (re.test(text)) return intent;
  }
  return null;
}

const priceLines = () =>
  CHAT_PRICES.map((p) => `• **${p.name}** — ${p.price}`).join("\n") +
  "\n" +
  CHAT_CARE.map((p) => `• **${p.name}** — ${p.price}`).join("\n");

const WA = primaryWhatsapp(DEFAULT_WHATSAPP_MESSAGE);

const STRINGS: Record<
  Exclude<ChatLanguage, "en">,
  {
    opening: string;
    ask: string;
    placeholder: string;
    unknown: string;
    pricing: string;
    human: string;
    work: string;
    seo: string;
    timeline: string;
    services: string;
    quick: Record<string, string>;
  }
> = {
  ar: {
    opening:
      "مرحباً — أنا مساعد Novalix. أستطيع إخبارك بالأسعار، أو عرض أعمال حقيقية، أو أخذ تفاصيل مشروعك للفريق.\n\nالخلاصة: **ترى تصميماً أولياً مجانياً للصفحة الرئيسية قبل أن تلتزم**، والسعر النهائي مكتوب قبل بدء العمل.",
    ask: "ما الذي تريد أن يحققه موقعك لعملك؟",
    placeholder: "اسأل عن الأسعار أو المدة أو SEO…",
    unknown: `لا أريد أن أخمّن إجابة خاطئة. أسرع طريقة هي واتساب: باكستان ${CHAT_FACTS.whatsappPakistan.phone} (الخط الرئيسي) أو بلجيكا ${CHAT_FACTS.whatsappBelgium.phone}، أو البريد ${CHAT_FACTS.email}. يرد إنسان ${"خلال يوم عمل واحد"}.`,
    pricing: `هذه أسعار البداية المنشورة بالدولار:\n\n${priceLines()}\n\nالبرمجيات المخصصة تُسعَّر بعد مكالمة مجانية لتحديد النطاق، والسعر النهائي يُؤكَّد كتابةً قبل بدء العمل. في الشارقة: موقع الأعمال يبدأ من AED 2,567 والمتجر من AED 3,302.`,
    human: `يمكنك التحدث مع إنسان على واتساب: باكستان ${CHAT_FACTS.whatsappPakistan.phone} (الخط الرئيسي للاستفسارات والدعم)، بلجيكا ${CHAT_FACTS.whatsappBelgium.phone} (استفسارات بلجيكا وأوروبا)، أو ${CHAT_FACTS.email}.`,
    work: "أعمال حقيقية يمكنك فتحها: Dine3D (نظام مطاعم خاص بنا)، EBN AL ARAB في السعودية، Climate Care Australia، وTool Mixo — 109 أدوات مجانية بثماني لغات.",
    seo: "لا أحد صادق يستطيع ضمان ترتيب في جوجل. ما نبنيه هو الأساس: صفحات سريعة، محتوى خدمات واضح، مدونة ومقالات منتظمة تجلب استفسارات مجانية مع الوقت.",
    timeline:
      "موقع أعمال قياسي يستغرق عادة 7–14 يوم عمل حسب المحتوى، والمدة تُؤكَّد في عرض السعر المكتوب.",
    services:
      "نبني مواقع مخصصة، متاجر إلكترونية، ووردبريس، برمجيات مخصصة وأنظمة POS ومخزون، مع مدونات وSEO شهرية وخطط رعاية بعد الإطلاق.",
    quick: {
      prices: "الأسعار",
      work: "أعمالنا",
      human: "تحدث مع إنسان",
      concept: "تصميم مجاني",
      seo: "المدونة وSEO",
      whatsapp: "واتساب",
    },
  },
  fr: {
    opening:
      "Bonjour — je suis l'assistant de Novalix. Je peux vous donner les prix, montrer des réalisations réelles ou prendre votre brief pour l'équipe.\n\nL'essentiel : **vous voyez un concept gratuit de page d'accueil avant de vous engager**, et le prix final est confirmé par écrit avant le début du travail.",
    ask: "Qu'attendez-vous de votre site pour votre entreprise ?",
    placeholder: "Prix, délais, SEO…",
    unknown: `Je préfère ne pas deviner. Le plus rapide : WhatsApp Pakistan ${CHAT_FACTS.whatsappPakistan.phone} (ligne principale) ou Belgique ${CHAT_FACTS.whatsappBelgium.phone}, ou ${CHAT_FACTS.email}. Un humain répond sous un jour ouvrable.`,
    pricing: `Nos prix de départ publiés, en USD :\n\n${priceLines()}\n\nLe sur-mesure est chiffré après un appel gratuit de cadrage, et le total final est confirmé par écrit avant le début du travail.`,
    human: `Parlez à un humain sur WhatsApp : Pakistan ${CHAT_FACTS.whatsappPakistan.phone} (ligne principale), Belgique ${CHAT_FACTS.whatsappBelgium.phone} (demandes Belgique/UE), ou ${CHAT_FACTS.email}.`,
    work: "Des réalisations réelles à ouvrir : Dine3D (notre POS restaurant), EBN AL ARAB en Arabie saoudite, Climate Care Australia et Tool Mixo — 109 outils gratuits en huit langues.",
    seo: "Personne d'honnête ne peut garantir un classement Google. Nous construisons la base : pages rapides, contenu de services clair, blog et articles réguliers qui amènent des demandes gratuites avec le temps.",
    timeline:
      "Un site d'entreprise standard prend en général 7 à 14 jours ouvrables selon le contenu ; le délai est confirmé dans le devis écrit.",
    services:
      "Sites sur mesure, boutiques en ligne, WordPress, logiciels sur mesure, POS et inventaire, plus blog/SEO mensuel et plans de maintenance après le lancement.",
    quick: {
      prices: "Voir les prix",
      work: "Nos réalisations",
      human: "Parler à un humain",
      concept: "Concept gratuit",
      seo: "Blog & SEO",
      whatsapp: "WhatsApp",
    },
  },
  nl: {
    opening:
      "Hallo — ik ben de assistent van Novalix. Ik kan prijzen geven, echt werk laten zien of uw briefing voor het team noteren.\n\nKort gezegd: **u ziet eerst een gratis homepage-concept voordat u zich vastlegt**, en de eindprijs staat schriftelijk vast vóór de start.",
    ask: "Wat moet uw website voor uw bedrijf opleveren?",
    placeholder: "Vraag naar prijzen, termijnen, SEO…",
    unknown: `Ik gok liever niet. Het snelst: WhatsApp Pakistan ${CHAT_FACTS.whatsappPakistan.phone} (hoofdlijn) of België ${CHAT_FACTS.whatsappBelgium.phone}, of ${CHAT_FACTS.email}. Een mens antwoordt binnen één werkdag.`,
    pricing: `Onze gepubliceerde vanaf-prijzen in USD:\n\n${priceLines()}\n\nMaatwerk wordt geprijsd na een gratis scopingsgesprek; het eindtotaal wordt schriftelijk bevestigd vóór de start.`,
    human: `Praat met een mens via WhatsApp: Pakistan ${CHAT_FACTS.whatsappPakistan.phone} (hoofdlijn), België ${CHAT_FACTS.whatsappBelgium.phone} (België/EU), of ${CHAT_FACTS.email}.`,
    work: "Echt werk om te openen: Dine3D (onze restaurant-POS), EBN AL ARAB in Saoedi-Arabië, Climate Care Australia en Tool Mixo — 109 gratis tools in acht talen.",
    seo: "Niemand die eerlijk is kan een Google-positie garanderen. Wij bouwen de basis: snelle pagina's, duidelijke servicecontent, blog en regelmatige artikelen die gratis aanvragen opleveren.",
    timeline:
      "Een standaard bedrijfswebsite duurt meestal 7–14 werkdagen, afhankelijk van de content; de termijn staat in de schriftelijke offerte.",
    services:
      "Websites op maat, webshops, WordPress, software op maat, POS en voorraad, plus maandelijkse blog/SEO en zorgplannen na lancering.",
    quick: {
      prices: "Prijzen",
      work: "Ons werk",
      human: "Praat met een mens",
      concept: "Gratis concept",
      seo: "Blog & SEO",
      whatsapp: "WhatsApp",
    },
  },
  ur: {
    opening:
      "Assalam-o-Alaikum — main Novalix ka assistant hoon. Main prices bata sakta hoon, asal kaam dikha sakta hoon, ya team ke liye aap ka brief le sakta hoon.\n\nKhulasa ye hai: **commit karne se pehle aap ko free homepage concept milta hai**, aur final price kaam shuru honay se pehle likh kar confirm hoti hai.",
    ask: "Aap apni website se business ke liye kya hasil karna chahte hain?",
    placeholder: "Prices, timeline, SEO poochain…",
    unknown: `Main ghalat andaza nahi lagana chahta. Sab se tez rasta WhatsApp hai: Pakistan ${CHAT_FACTS.whatsappPakistan.phone} (primary line) ya Belgium ${CHAT_FACTS.whatsappBelgium.phone}, ya ${CHAT_FACTS.email}. Insaan ek business day ke andar jawab deta hai.`,
    pricing: `Hamari published starting prices USD mein:\n\n${priceLines()}\n\nCustom software free scoping call ke baad quote hota hai, aur final total kaam se pehle likh kar confirm hota hai.`,
    human: `Insaan se WhatsApp par baat karein: Pakistan ${CHAT_FACTS.whatsappPakistan.phone} (primary line), Belgium ${CHAT_FACTS.whatsappBelgium.phone} (Belgium/EU enquiries), ya ${CHAT_FACTS.email}.`,
    work: "Asal kaam jo aap khol kar dekh sakte hain: Dine3D (hamara restaurant POS), EBN AL ARAB Saudi Arabia mein, Climate Care Australia, aur Tool Mixo — 109 free tools aath zubanoun mein.",
    seo: "Koi imandar banda Google ranking ki guarantee nahi de sakta. Hum bunyaad banate hain: tez pages, saaf service content, blog aur regular articles jo waqt ke saath free enquiries late hain.",
    timeline:
      "Standard business website aam tor par 7–14 working days leti hai, content par munhasir; timeline written quote mein confirm hoti hai.",
    services:
      "Custom websites, online stores, WordPress, custom software, POS aur inventory, launch ke baad monthly blogs/SEO aur care plans.",
    quick: {
      prices: "Prices dekhein",
      work: "Hamara kaam",
      human: "Insaan se baat",
      concept: "Free concept",
      seo: "Blog & SEO",
      whatsapp: "WhatsApp",
    },
  },
};

export function localizedOpening(lang: ChatLanguage): BotTurn | null {
  if (lang === "en") return null;
  const s = STRINGS[lang];
  return {
    messages: [{ text: s.opening }, { text: s.ask }],
    quick: [
      { label: s.quick.prices, action: "intent:pricing" },
      { label: s.quick.work, action: "intent:work" },
      { label: s.quick.human, action: "intent:human" },
      { label: s.quick.whatsapp, href: WA, whatsapp: true },
    ],
  };
}

export function localizedAnswer(intent: Intent, lang: ChatLanguage): BotTurn | null {
  if (lang === "en") return null;
  const s = STRINGS[lang];
  const text = s[intent];
  return {
    messages: [{ text }],
    quick: [
      { label: s.quick.concept, action: "lead:start", primary: true },
      { label: s.quick.prices, action: "intent:pricing" },
      { label: s.quick.whatsapp, href: WA, whatsapp: true },
    ],
  };
}

export function localizedUnknown(lang: ChatLanguage, question: string): BotTurn | null {
  if (lang === "en") return null;
  const s = STRINGS[lang];
  const brief = `Hi Novalix, I asked your website assistant: "${question.slice(0, 240)}" — could a human help?`;
  return {
    messages: [{ text: s.unknown }],
    quick: [
      { label: s.quick.whatsapp, href: primaryWhatsapp(brief), whatsapp: true, primary: true },
      { label: s.quick.prices, action: "intent:pricing" },
    ],
  };
}

export function localizedPlaceholder(lang: ChatLanguage): string | null {
  return lang === "en" ? null : STRINGS[lang].placeholder;
}

/** Translate a quick-reply label by its action, when we know the language. */
export function localizedQuickLabel(
  action: string | undefined,
  label: string,
  lang: ChatLanguage,
): string {
  if (lang === "en" || !action) return label;
  const s = STRINGS[lang].quick;
  if (action === "intent:pricing") return s.prices;
  if (action === "intent:work") return s.work;
  if (action === "intent:human") return s.human;
  if (action === "intent:seo") return s.seo;
  if (action === "lead:start") return s.concept;
  return label;
}
