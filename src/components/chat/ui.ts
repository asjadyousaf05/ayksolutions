/**
 * Chat widget chrome — every visible string outside the conversation
 * itself, in the visitor's language. Page language drives the initial
 * UI (Arabic market pages open a fully Arabic, RTL panel); when the
 * visitor writes in another language the whole chrome switches with
 * the answers, so English labels never sit on an Arabic page again.
 */

import type { ChatLanguage } from "./language";

export type ChatUi = {
  assistantLabel: string;
  dismiss: string;
  openAssistant: string;
  askNovalix: string;
  pricesInSeconds: string;
  whatsappUs: string;
  whatsappAria: (phone: string) => string;
  dialogLabel: string;
  projectAssistant: string;
  planBuild: string;
  headSub: string;
  continueWhatsapp: string;
  closeChat: string;
  conversation: string;
  typing: string;
  suggested: string;
  messageLabel: string;
  send: string;
  composerNote: string;
  whatsappHuman: string;
  startingFrom: string;
  monthlyCare: string;
  careFoot: string;
  selectedWork: string;
  talkTeam: string;
  whatsappPrimary: string;
  pakistan: string;
  belgiumContact: string;
  brussels: string;
  humanReplies: string;
  yourBrief: string;
  summary: { name: string; email: string; whatsapp: string; need: string; goal: string };
  placeholder: {
    yourName: string;
    emailOrWhatsapp: string;
    aboutBusiness: string;
    typeYes: string;
    askAnything: string;
    askPrices: string;
  };
  quick: Record<string, string>;
  proactive: string;
};

const UI: Record<ChatLanguage, ChatUi> = {
  en: {
    assistantLabel: "Novalix assistant",
    dismiss: "Dismiss chat suggestion",
    openAssistant: "Open the Novalix chat assistant",
    askNovalix: "Ask Novalix",
    pricesInSeconds: "Prices in seconds",
    whatsappUs: "WhatsApp us",
    whatsappAria: (phone) => `Chat with Novalix on WhatsApp, ${phone}`,
    dialogLabel: "Novalix chat assistant",
    projectAssistant: "Project assistant",
    planBuild: "Let's plan your build",
    headSub: "Instant answers from our assistant · a human replies within one business day",
    continueWhatsapp: "Continue on WhatsApp",
    closeChat: "Close chat",
    conversation: "Conversation",
    typing: "Assistant is typing",
    suggested: "Suggested replies",
    messageLabel: "Message the Novalix assistant",
    send: "Send message",
    composerNote: "Automated assistant · real prices ·",
    whatsappHuman: "WhatsApp a human",
    startingFrom: "Starting from · USD",
    monthlyCare: "Monthly care · USD",
    careFoot:
      "Care after launch: Website $59/mo · Ecommerce $99/mo. Final quote in writing, always.",
    selectedWork: "Selected work",
    talkTeam: "Talk to the team",
    whatsappPrimary: "WhatsApp us — primary line",
    pakistan: "Pakistan",
    belgiumContact: "Belgium business contact",
    brussels: "Brussels",
    humanReplies: "A human replies within one business day",
    yourBrief: "Your brief",
    summary: { name: "Name", email: "Email", whatsapp: "WhatsApp", need: "Need", goal: "Goal" },
    placeholder: {
      yourName: "Your name",
      emailOrWhatsapp: "Email or WhatsApp number",
      aboutBusiness: "About your business…",
      typeYes: "Type yes to send",
      askAnything: "Or ask me anything else…",
      askPrices: "Ask about prices, timelines, SEO…",
    },
    quick: {},
    proactive:
      "Want a price for your website? Three quick questions and I'll point you at the right build.",
  },
  ar: {
    assistantLabel: "مساعد Novalix",
    dismiss: "إغلاق اقتراح المحادثة",
    openAssistant: "فتح مساعد محادثة Novalix",
    askNovalix: "اسأل Novalix",
    pricesInSeconds: "الأسعار في ثوانٍ",
    whatsappUs: "راسلنا واتساب",
    whatsappAria: (phone) => `تحدث مع Novalix على واتساب، ${phone}`,
    dialogLabel: "مساعد محادثة Novalix",
    projectAssistant: "مساعد المشروع",
    planBuild: "لنخطط لموقعك",
    headSub: "إجابات فورية من مساعدنا · يرد إنسان خلال يوم عمل واحد",
    continueWhatsapp: "المتابعة على واتساب",
    closeChat: "إغلاق المحادثة",
    conversation: "المحادثة",
    typing: "المساعد يكتب الآن",
    suggested: "ردود مقترحة",
    messageLabel: "راسل مساعد Novalix",
    send: "إرسال الرسالة",
    composerNote: "مساعد آلي · أسعار حقيقية ·",
    whatsappHuman: "واتساب مع إنسان",
    startingFrom: "يبدأ من · دولار أمريكي",
    monthlyCare: "رعاية شهرية · دولار أمريكي",
    careFoot: "الرعاية بعد الإطلاق: موقع 59$ شهرياً · متجر 99$ شهرياً. السعر النهائي مكتوب دائماً.",
    selectedWork: "أعمال مختارة",
    talkTeam: "تحدث مع الفريق",
    whatsappPrimary: "واتساب — الخط الرئيسي",
    pakistan: "باكستان",
    belgiumContact: "تواصل بلجيكا للأعمال",
    brussels: "بروكسل",
    humanReplies: "يرد إنسان خلال يوم عمل واحد",
    yourBrief: "ملخص مشروعك",
    summary: { name: "الاسم", email: "البريد", whatsapp: "واتساب", need: "الحاجة", goal: "الهدف" },
    placeholder: {
      yourName: "اسمك",
      emailOrWhatsapp: "البريد أو رقم واتساب",
      aboutBusiness: "عن عملك…",
      typeYes: "اكتب «نعم» للإرسال",
      askAnything: "أو اسألني أي شيء آخر…",
      askPrices: "اسأل عن الأسعار أو المدة أو SEO…",
    },
    quick: {
      "flow:new": "أحتاج موقعاً",
      "flow:redesign": "تجديد موقعي",
      "lead:start": "تصميم مجاني",
      "lead:send": "أرسل ملخصي",
      "lead:restart": "البدء من جديد",
      "lead:add-email": "إضافة بريد بدلاً من ذلك",
      "lead:use-profile": "استخدم ما أخبرتك به",
    },
    proactive: "هل تريد سعر موقعك؟ ثلاثة أسئلة سريعة وأرشدك إلى البناء المناسب.",
  },
  fr: {
    assistantLabel: "Assistant Novalix",
    dismiss: "Fermer la suggestion de chat",
    openAssistant: "Ouvrir l'assistant de chat Novalix",
    askNovalix: "Demander à Novalix",
    pricesInSeconds: "Les prix en secondes",
    whatsappUs: "WhatsApp",
    whatsappAria: (phone) => `Discuter avec Novalix sur WhatsApp, ${phone}`,
    dialogLabel: "Assistant de chat Novalix",
    projectAssistant: "Assistant de projet",
    planBuild: "Planifions votre site",
    headSub: "Réponses instantanées de notre assistant · un humain répond sous un jour ouvrable",
    continueWhatsapp: "Continuer sur WhatsApp",
    closeChat: "Fermer le chat",
    conversation: "Conversation",
    typing: "L'assistant écrit",
    suggested: "Réponses suggérées",
    messageLabel: "Écrire à l'assistant Novalix",
    send: "Envoyer le message",
    composerNote: "Assistant automatisé · prix réels ·",
    whatsappHuman: "WhatsApp avec un humain",
    startingFrom: "À partir de · USD",
    monthlyCare: "Maintenance mensuelle · USD",
    careFoot:
      "Après le lancement : site 59 $/mois · boutique 99 $/mois. Devis final par écrit, toujours.",
    selectedWork: "Réalisations",
    talkTeam: "Parler à l'équipe",
    whatsappPrimary: "WhatsApp — ligne principale",
    pakistan: "Pakistan",
    belgiumContact: "Contact Belgique entreprises",
    brussels: "Bruxelles",
    humanReplies: "Un humain répond sous un jour ouvrable",
    yourBrief: "Votre brief",
    summary: {
      name: "Nom",
      email: "E-mail",
      whatsapp: "WhatsApp",
      need: "Besoin",
      goal: "Objectif",
    },
    placeholder: {
      yourName: "Votre nom",
      emailOrWhatsapp: "E-mail ou numéro WhatsApp",
      aboutBusiness: "Votre entreprise…",
      typeYes: "Tapez oui pour envoyer",
      askAnything: "Ou posez une autre question…",
      askPrices: "Prix, délais, SEO…",
    },
    quick: {
      "flow:new": "Il me faut un site",
      "flow:redesign": "Refaire mon site",
      "lead:start": "Concept gratuit",
      "lead:send": "Envoyer mon brief",
      "lead:restart": "Recommencer",
      "lead:add-email": "Ajouter un e-mail",
      "lead:use-profile": "Utiliser ce que j'ai dit",
    },
    proactive:
      "Vous voulez un prix pour votre site ? Trois questions rapides et je vous oriente vers la bonne formule.",
  },
  nl: {
    assistantLabel: "Novalix-assistent",
    dismiss: "Chatsuggestie sluiten",
    openAssistant: "Open de Novalix-chatassistent",
    askNovalix: "Vraag Novalix",
    pricesInSeconds: "Prijzen in seconden",
    whatsappUs: "WhatsApp ons",
    whatsappAria: (phone) => `Chat met Novalix via WhatsApp, ${phone}`,
    dialogLabel: "Novalix-chatassistent",
    projectAssistant: "Projectassistent",
    planBuild: "Laten we uw site plannen",
    headSub: "Direct antwoord van onze assistent · een mens antwoordt binnen één werkdag",
    continueWhatsapp: "Verder via WhatsApp",
    closeChat: "Chat sluiten",
    conversation: "Gesprek",
    typing: "Assistent is aan het typen",
    suggested: "Voorgestelde antwoorden",
    messageLabel: "Bericht aan de Novalix-assistent",
    send: "Bericht verzenden",
    composerNote: "Geautomatiseerde assistent · echte prijzen ·",
    whatsappHuman: "WhatsApp met een mens",
    startingFrom: "Vanaf · USD",
    monthlyCare: "Maandelijkse zorg · USD",
    careFoot:
      "Zorg na lancering: website $59/mnd · webshop $99/mnd. Eindprijs altijd schriftelijk.",
    selectedWork: "Geselecteerd werk",
    talkTeam: "Praat met het team",
    whatsappPrimary: "WhatsApp — hoofdlijn",
    pakistan: "Pakistan",
    belgiumContact: "Zakelijk contact België",
    brussels: "Brussel",
    humanReplies: "Een mens antwoordt binnen één werkdag",
    yourBrief: "Uw briefing",
    summary: {
      name: "Naam",
      email: "E-mail",
      whatsapp: "WhatsApp",
      need: "Behoefte",
      goal: "Doel",
    },
    placeholder: {
      yourName: "Uw naam",
      emailOrWhatsapp: "E-mail of WhatsApp-nummer",
      aboutBusiness: "Over uw bedrijf…",
      typeYes: "Typ ja om te verzenden",
      askAnything: "Of vraag iets anders…",
      askPrices: "Vraag naar prijzen, termijnen, SEO…",
    },
    quick: {
      "flow:new": "Ik heb een website nodig",
      "flow:redesign": "Mijn site vernieuwen",
      "lead:start": "Gratis concept",
      "lead:send": "Mijn briefing verzenden",
      "lead:restart": "Opnieuw beginnen",
      "lead:add-email": "E-mail toevoegen",
      "lead:use-profile": "Gebruik wat ik zei",
    },
    proactive:
      "Wilt u een prijs voor uw website? Drie korte vragen en ik wijs u de juiste bouw aan.",
  },
  ur: {
    assistantLabel: "Novalix assistant",
    dismiss: "Chat suggestion band karein",
    openAssistant: "Novalix chat assistant kholein",
    askNovalix: "Novalix se poochain",
    pricesInSeconds: "Prices seconds mein",
    whatsappUs: "WhatsApp karein",
    whatsappAria: (phone) => `Novalix se WhatsApp par baat karein, ${phone}`,
    dialogLabel: "Novalix chat assistant",
    projectAssistant: "Project assistant",
    planBuild: "Aap ka build plan karein",
    headSub: "Assistant se fori jawab · insaan ek business day mein jawab deta hai",
    continueWhatsapp: "WhatsApp par jaari rakhein",
    closeChat: "Chat band karein",
    conversation: "Guftagu",
    typing: "Assistant likh raha hai",
    suggested: "Tajweez karda jawab",
    messageLabel: "Novalix assistant ko message karein",
    send: "Message bhejein",
    composerNote: "Automated assistant · asal prices ·",
    whatsappHuman: "Insaan se WhatsApp",
    startingFrom: "Shuruaat · USD",
    monthlyCare: "Monthly care · USD",
    careFoot:
      "Launch ke baad care: Website $59/mo · Ecommerce $99/mo. Final quote hamesha likh kar.",
    selectedWork: "Chuna hua kaam",
    talkTeam: "Team se baat karein",
    whatsappPrimary: "WhatsApp — primary line",
    pakistan: "Pakistan",
    belgiumContact: "Belgium business contact",
    brussels: "Brussels",
    humanReplies: "Insaan ek business day mein jawab deta hai",
    yourBrief: "Aap ka brief",
    summary: {
      name: "Naam",
      email: "Email",
      whatsapp: "WhatsApp",
      need: "Zaroorat",
      goal: "Maqsad",
    },
    placeholder: {
      yourName: "Aap ka naam",
      emailOrWhatsapp: "Email ya WhatsApp number",
      aboutBusiness: "Apne business ke baare mein…",
      typeYes: "Bhejne ke liye yes likhein",
      askAnything: "Ya kuch aur poochain…",
      askPrices: "Prices, timeline, SEO poochain…",
    },
    quick: {
      "flow:new": "Mujhe website chahiye",
      "flow:redesign": "Meri site redesign karein",
      "lead:start": "Free concept",
      "lead:send": "Mera brief bhejein",
      "lead:restart": "Dobara shuru karein",
      "lead:add-email": "Email jodein",
      "lead:use-profile": "Jo bataya wohi istemal karein",
    },
    proactive:
      "Apni website ki price chahiye? Teen short sawal aur main sahi build ki taraf ishara kar dunga.",
  },
};

export const chatUi = (lang: ChatLanguage): ChatUi => UI[lang];
