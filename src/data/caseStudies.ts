import dineCurrent from "@/assets/case-studies/dine3d-current.png";
import tamkeenImg from "@/assets/case-studies/Screenshot 2026-07-22 at 11.57.37 PM.png";
import kitchubImg from "@/assets/case-studies/Screenshot 2026-07-22 at 11.57.52 PM.png";
import ebnalarabImg from "@/assets/case-studies/ebnalarab.com.png";
import sirhaImg from "@/assets/case-studies/sirhadecor.com.png";
import portacabinsImg from "@/assets/case-studies/portacabins.png";
import royalImg from "@/assets/case-studies/royalessence.png";
import sparekartImg from "@/assets/case-studies/sparekart.png";
import civicImg from "@/assets/case-studies/civic-portal-ai.jpg";

export interface Project {
  slug: string;
  title: string;
  category: string;
  filterCategories: string[];
  shortDescription: string;
  longDescription: string;
  challenge?: string;
  approach?: string;
  whatWeDelivered?: string;
  valueStatement?: string;
  servicesHighlighted?: string[];
  thumbnail: string;
  gallery?: string[];
  coverGradient: string;
  features: string[];
  tags: string[];
  liveUrl?: string | null;
  status: "Live" | "Case Study Only" | "SaaS Product";
  altText: string;
  featured?: boolean;
  services?: string[];
  metrics?: { label: string; value: string }[];
  industry?: string;
  summary?: string;
  client?: string;
  cover?: string;
}

export type CaseStudy = Project;

export const projectsData: Project[] = [
  {
    slug: "dine3d",
    title: "Dine3D",
    category: "Restaurant POS and operating system",
    filterCategories: ["SaaS Products", "Web Platforms"],
    shortDescription:
      "Our restaurant platform connects POS, kitchen screens, QR ordering, 3D menus, inventory and analytics.",
    longDescription:
      "Dine3D is Novalix's restaurant operating system. Teams take dine-in, takeaway and delivery orders through one POS, send tickets to kitchen displays, manage menus and tables, and track stock and sales. Guests can order through a QR menu and explore dishes in 3D. The till continues taking orders during an internet outage and syncs when the connection returns.",
    challenge:
      "Restaurant teams often switch between separate tools for orders, the kitchen, guest menus and stock.",
    approach:
      "We brought the main restaurant workflows into one connected platform with an offline-capable POS.",
    whatWeDelivered:
      "A restaurant operating system for ordering, kitchen displays, QR menus, 3D dish previews, inventory and reporting.",
    valueStatement: "Restaurant teams can manage service and see their numbers from one workspace.",
    thumbnail: dineCurrent.src,
    coverGradient: "from-zinc-900 via-[#18181b] to-zinc-950",
    features: [
      "POS for dine-in, takeaway and delivery",
      "Offline ordering with sync when reconnected",
      "Kitchen display screens",
      "QR ordering and interactive 3D menus",
      "Recipe-linked inventory tracking",
      "Sales and food cost reporting",
      "Multi-branch workspaces",
    ],
    tags: ["Restaurant POS", "Kitchen Display", "Cloud Inventory", "QR Ordering"],
    liveUrl: "https://dine3d.app",
    status: "Live",
    altText: "Dine3D restaurant POS and operating system",
    featured: true,
  },
  {
    slug: "toolmixo",
    title: "Tool Mixo",
    category: "Our own product · Online tools platform",
    filterCategories: ["SaaS Products", "Web Platforms"],
    shortDescription:
      "Our own free tools platform: 109 PDF, image and everyday tools in eight languages, with no account needed.",
    longDescription:
      "Tool Mixo is a product we build and run ourselves, so it shows how we work when the site is ours to grow. It offers 109 free tools — background removal, image compression, PDF merging and splitting, QR codes, converters, calculators and more — in eight languages, with no signup. Behind that simple promise sits real scale: the sitemap carries over a thousand URLs, every tool has its own page in every language with proper hreflang, and a guides section answers the searches people actually make. Heavy jobs like background removal run through optimised server processing, while lighter tools work in the browser, because a tools site only earns a second visit if the first job finishes fast.",
    challenge:
      "A tools platform lives or dies on search and speed. People arrive from Google with one job, often on a phone, and they leave the moment a page is slow, confusing or in the wrong language.",
    approach:
      "We built one Next.js system where every tool is a fast, focused page with clear instructions, then multiplied it properly: eight languages with localised routes and hreflang, a sitemap of over a thousand URLs, and guides that target real questions instead of keywords nobody searches.",
    whatWeDelivered:
      "A live platform of 109 tools in eight languages — image processing with background removal, PDF tools, converters and calculators — plus the multilingual SEO structure and guides system that keep new pages discoverable.",
    valueStatement:
      "It's the same discipline we sell to clients, running on our own product: fast pages, a page for every job, and content that gives Google a reason to send people.",
    thumbnail: "/home/toolmixo.jpg",
    coverGradient: "from-sky-950 via-[#07304f] to-teal-950",
    features: [
      "109 free tools, no account needed",
      "Eight languages with localised routes",
      "Background removal and image processing",
      "PDF merge, split and JPG to PDF",
      "Over 1,000 URLs in the sitemap",
      "Guides written around real searches",
      "Browser and server processing, chosen per tool",
    ],
    tags: ["Next.js", "Multilingual SEO", "Image processing", "PDF tools"],
    liveUrl: "https://toolmixo.online",
    status: "Live",
    altText: "Tool Mixo free online tools platform with 109 tools in eight languages",
    featured: true,
  },
  {
    slug: "namerankly",
    title: "NameRankly",
    category: "Our own product · Baby-name data platform",
    filterCategories: ["Web Platforms"],
    shortDescription:
      "Our own US baby-name data product: 630 pages ranking names from Social Security birth records, 1880–2025.",
    longDescription:
      "NameRankly is a data product we built and run ourselves. It turns the US Social Security Administration's birth records — every name the SSA publishes, from 1880 to the latest 2025 data — into 630 fast, static pages: a chart page for each top name, top-50 rankings for all 50 states plus DC, trend lists such as the fastest rising and vintage comeback names, and tools to find or compare names. Every figure on the site traces back to the SSA records; nothing is estimated or invented, because a data product is only worth visiting if its numbers are right.",
    challenge:
      "Baby-name sites mostly recycle opinion lists. Parents searching for a name want the real numbers — how popular a name actually is, whether it is rising or fading, and how it ranks in their state — in pages Google can index and phones can load instantly.",
    approach:
      "We built one static Next.js system over the SSA dataset: every name, state and trend list is generated at build time into its own page with proper metadata and structured data, served from Cloudflare's edge. No database, no account, no waiting — the data is the product.",
    whatWeDelivered:
      "A live data platform of 630 pages — name charts spanning 1880–2025, state rankings, trend lists, a name finder and a compare tool — generated from official SSA birth records and deployed as a fully static site.",
    valueStatement:
      "It's the same discipline we sell to clients, running on our own product: real data, a page for every search, and speed that doesn't make visitors wait.",
    thumbnail: "https://namerankly.com/og/default.png",
    coverGradient: "from-stone-100 via-[#faf6ef] to-teal-950",
    features: [
      "630 pages generated from SSA birth records",
      "Name popularity charts, 1880–2025",
      "Top-50 rankings for every US state",
      "Fastest rising and vintage comeback lists",
      "Name finder and two-name comparison",
      "Fully static, served from the edge",
    ],
    tags: ["Next.js", "Data product", "Programmatic SEO", "Static site"],
    liveUrl: "https://namerankly.com",
    status: "Live",
    altText: "NameRankly US baby-name rankings from SSA birth records, 1880–2025",
  },
  {
    slug: "tamkeen-zone",
    title: "Tamkeen Zone",
    category: "Corporate Website · Business Services · Saudi Arabia",
    filterCategories: ["Corporate Websites", "Business Services", "International Clients"],
    shortDescription:
      "A premium Saudi-focused corporate platform connecting businesses and individuals with company registration, recruitment, visa and HR support services.",
    longDescription:
      "Tamkeen Zone required a professional digital presence that could clearly present its business setup, recruitment, visa consultancy and HR services to companies, employers and individuals across Saudi Arabia. We created a modern, responsive and conversion-focused corporate website with structured service pages, clear consultation pathways, WhatsApp communication, professional brand visuals and an SEO-friendly content structure.",
    challenge:
      "Tamkeen Zone needed to present a complex range of professional business services—including commercial registration, manpower recruitment, visa endorsement, and HR consultancy—in a clear, trustworthy, and accessible structure for Saudi and international clients.",
    approach:
      "We created a modern, responsive and conversion-focused corporate website with structured service pages, clear consultation pathways, WhatsApp communication, professional brand visuals and an SEO-friendly content structure.",
    whatWeDelivered:
      "A modern, high-performance corporate platform with individual service landing sections, consultation request forms, direct WhatsApp integration, and Arabic-language navigation readiness.",
    valueStatement:
      "The website transforms a complex range of professional services into a clear, trustworthy and accessible digital experience for Saudi and international clients.",
    thumbnail: tamkeenImg.src,
    coverGradient: "from-slate-950 via-[#0f172a] to-blue-950",
    servicesHighlighted: [
      "Commercial registration support",
      "Manpower recruitment",
      "Overseas recruitment and visa endorsement",
      "Tourist visa consultancy",
      "HR consultancy",
      "Business consultation",
      "Saudi market support",
    ],
    features: [
      "Premium Saudi corporate design",
      "Responsive mobile-first interface",
      "Individual SEO-focused service pages",
      "Consultation and quotation forms",
      "WhatsApp contact integration",
      "Clear service navigation",
      "Professional gallery presentation",
      "Business credibility sections",
      "FAQ and process sections",
      "Strong conversion-focused calls to action",
      "Arabic-language navigation readiness",
      "Search-engine-friendly content structure",
    ],
    tags: ["Corporate Website", "Saudi Arabia", "Business Services", "SEO Focused"],
    liveUrl: "https://tamkeenzone.com",
    status: "Live",
    altText: "Tamkeen Zone Saudi corporate business setup and HR services platform",
    featured: true,
  },
  {
    slug: "v-prep",
    title: "V Prep",
    category: "AI Interview Preparation Platform",
    filterCategories: ["AI Solutions", "SaaS Products"],
    shortDescription:
      "An AI-powered interview preparation platform that provides realistic HR, behavioral, coding and technical interview practice with contextual follow-up questions and structured feedback.",
    longDescription:
      "V Prep is an online interview-practice platform designed to help candidates prepare for different stages of the hiring process. It creates role-relevant interview sessions and evaluates user responses with structured, actionable feedback. The behavioral interview module helps candidates organize their answers using the STAR method (Situation, Task, Action, Result). The platform can generate contextual follow-up questions based on previous responses rather than presenting a fixed list of questions. Coding interview practice uses code-focused AI models to generate programming challenges, review answers and provide guidance.",
    challenge:
      "Job candidates struggle to practice behavioral and coding interviews with realistic follow-ups and objective STAR-method feedback.",
    approach:
      "We developed an AI platform powered by LLMs and custom prompt chains that evaluates responses dynamically and structures tailored interview simulations.",
    whatWeDelivered:
      "A comprehensive preparation portal supporting HR simulations, code execution feedback, and personalized improvement scoring.",
    valueStatement:
      "Enables job seekers to build interview confidence with realistic AI interviewers and detailed STAR-framework performance evaluations.",
    thumbnail: civicImg.src,
    coverGradient: "from-slate-900 via-[#1e1b4b] to-indigo-950",
    features: [
      "HR interview practice",
      "Behavioral interview preparation",
      "STAR-method answer guidance",
      "Coding interview practice",
      "Technical interview simulation",
      "Contextual follow-up questions",
      "Structured answer evaluation",
      "Personalized improvement feedback",
    ],
    tags: [
      "Generative AI",
      "LangChain",
      "Interview Platform",
      "Structured Feedback",
      "AI Application",
    ],
    liveUrl: null,
    status: "Case Study Only",
    altText: "V Prep AI-powered interview preparation platform",
    featured: true,
  },
  {
    slug: "royal-essence",
    title: "Royal Essence",
    category: "Shopify Storefront / Luxury Fragrances",
    filterCategories: ["Ecommerce", "Shopify"],
    shortDescription:
      "A luxury e-commerce experience for an artisan Pakistani fragrance brand selling premium perfumes, oils and gift sets.",
    longDescription:
      "Royal Essence is an online store created for a luxury perfume and fragrance brand in Pakistan. The design emphasizes elegance and brand heritage with rich imagery, scent profile descriptions (top, heart and base notes), customer feedback and promotional banners.",
    challenge:
      "Selling luxury fragrances online requires conveying scent profiles and brand prestige visually through digital screens.",
    approach:
      "We designed an elegant Shopify storefront featuring olfactory pyramids (Top, Heart, Base notes), scent finder quizzes, and high-end typography.",
    whatWeDelivered:
      "A luxury perfume e-commerce experience with scent breakdown cards, gift set builders, and integrated payment gateways.",
    valueStatement:
      "Elevates brand perception and drives direct perfume orders by transforming fragrance notes into rich visual narratives.",
    thumbnail: royalImg.src,
    coverGradient: "from-zinc-950 via-[#18181b] to-purple-950",
    features: [
      "Luxury fragrance brand identity",
      "Interactive scent note breakdowns",
      "Custom gift bundle builder",
      "Mobile-optimized checkout",
      "Customer reviews & ratings",
      "Social media integration",
    ],
    tags: ["Shopify", "Luxury Perfumes", "Fragrance Brand", "Ecommerce Theme"],
    liveUrl: "https://royalessence.pk/",
    status: "Live",
    altText: "Royal Essence luxury Pakistani perfume Shopify storefront",
    featured: true,
  },
  {
    slug: "kitchub",
    title: "Kitchub Store",
    category: "Custom Ecommerce / Kitchen Tools",
    filterCategories: ["Ecommerce"],
    shortDescription:
      "A high-converting online storefront for premium kitchen tools, organizers, cookware and home utility products.",
    longDescription:
      "Kitchub Store is a modern ecommerce website designed for a kitchen tools brand selling products directly to homeowners, home cooks and culinary enthusiasts. The storefront features curated product galleries, clear feature highlights, customer review integration and an optimized checkout process.",
    challenge:
      "Kitchenware shoppers need quick visual assurance of product durability and practical utility before committing to an online purchase.",
    approach:
      "We designed a clean, mobile-first storefront emphasizing product video snippets, bundle deals, and single-click checkout flows.",
    whatWeDelivered:
      "A high-performance e-commerce store with structured product collections, customer reviews, and automated order confirmation.",
    valueStatement:
      "Drives consistent online sales for kitchen accessories through streamlined product presentation and mobile checkout optimization.",
    thumbnail: kitchubImg.src,
    coverGradient: "from-stone-900 via-[#1c1917] to-amber-950",
    features: [
      "Custom product page layouts",
      "Bundle and discount pricing",
      "Customer reviews and photo gallery",
      "Mobile-optimized shopping cart",
      "Fast checkout flow",
      "SEO product schema integration",
    ],
    tags: [
      "Custom Ecommerce",
      "Kitchenware Store",
      "Conversion Optimization",
      "Direct-to-Consumer",
    ],
    liveUrl: "https://kitchub.store/",
    status: "Live",
    altText: "Kitchub online kitchen tools storefront",
    featured: true,
  },
  {
    slug: "ebn-al-arab",
    title: "EBN AL ARAB",
    category: "Industrial Website · Porta Cabins · Saudi Arabia",
    filterCategories: ["Corporate Websites", "Industrial", "International Clients"],
    shortDescription:
      "A modern industrial website presenting durable porta cabins, modular buildings and custom fabrication services across Saudi Arabia.",
    longDescription:
      "EBN AL ARAB needed a strong online presence to showcase its porta cabins, modular structures and industrial capabilities to contractors, facility managers and businesses in Saudi Arabia. We developed a professional, responsive website that presents its cabin solutions, industrial services, technical advantages, project gallery and enquiry process in a clear and visually compelling format.",
    challenge:
      "EBN AL ARAB needed a digital platform to showcase heavy industrial solutions, porta cabins, modular buildings, and steel fabrication capabilities directly to commercial contractors and industrial buyers across Saudi Arabia.",
    approach:
      "We developed a professional, responsive website that presents its cabin solutions, industrial services, technical advantages, project gallery and enquiry process in a clear and visually compelling format.",
    whatWeDelivered:
      "A robust industrial website featuring porta cabin showcases, technical specifications, workshop product galleries, automated quotation forms, and direct WhatsApp lead routing.",
    valueStatement:
      "The website helps EBN AL ARAB present its manufacturing capabilities professionally, build confidence with commercial buyers and turn visitors into direct quotation enquiries.",
    thumbnail: ebnalarabImg.src,
    coverGradient: "from-stone-950 via-[#1c1917] to-amber-950",
    servicesHighlighted: [
      "Porta cabins",
      "Modular office cabins",
      "Staff accommodation cabins",
      "Security cabins",
      "Sanitary units",
      "Aluminum works",
      "Welding and steel fabrication",
      "Metal cutting and bending",
      "Customized cabin layouts",
      "Delivery and installation support",
    ],
    features: [
      "Strong industrial visual identity",
      "Responsive website design",
      "Product and service categorization",
      "Porta cabin showcase",
      "Project and workshop gallery",
      "Technical feature presentation",
      "Contact and quotation forms",
      "WhatsApp integration",
      "Company statistics section",
      "Process and benefits sections",
      "FAQ section",
      "Location and contact details",
      "Conversion-focused enquiry flow",
    ],
    tags: ["Industrial Website", "Porta Cabins", "Saudi Arabia", "Lead Generation"],
    liveUrl: "https://ebnalarab.com",
    status: "Live",
    altText: "EBN AL ARAB Saudi industrial porta cabins and modular construction website",
    featured: true,
  },
  {
    slug: "portacabins-online",
    title: "Porta Cabins Online",
    category: "Industrial Website · Modular Buildings · Saudi Arabia",
    filterCategories: ["Corporate Websites", "Industrial", "International Clients"],
    shortDescription:
      "A specialized Saudi platform for custom porta cabins, site office units, security cabins, and pre-fabricated modular structures.",
    longDescription:
      "Porta Cabins Online is a dedicated industrial platform designed to streamline pre-fabricated modular cabin selection for site contractors, project managers, and commercial operations across Saudi Arabia. The website features interactive 3D layout options, custom dimensional specifications, thermal insulation details, and an automated quotation calculator.",
    challenge:
      "Contractors and industrial buyers need quick access to standardized porta cabin dimensions, materials, and fast lead generation pathways.",
    approach:
      "We engineered a clean, high-performance industrial portal showcasing cabin models, technical specifications, and instant WhatsApp inquiry routing.",
    whatWeDelivered:
      "A high-impact modular construction site featuring cabin catalogs, quotation request forms, and mobile-optimized project showcases.",
    valueStatement:
      "Enables site managers and contractors across Saudi Arabia to request custom porta cabin quotes quickly with clear specification details.",
    thumbnail: portacabinsImg.src,
    coverGradient: "from-amber-950 via-[#271e16] to-stone-950",
    features: [
      "Site office cabin showcase",
      "Security & guard unit catalogs",
      "Sanitary & ablution pod specifications",
      "Custom cabin dimension calculator",
      "Instant WhatsApp quotation pathway",
      "Mobile-responsive industrial UI",
    ],
    tags: ["Porta Cabins", "Saudi Arabia", "Modular Buildings", "Industrial"],
    liveUrl: "https://portacabins.online/",
    status: "Live",
    altText: "Porta Cabins Online Saudi modular building platform",
    featured: true,
  },
  {
    slug: "sparekart",
    title: "SpareKart",
    category: "Automotive Marketplace / Multi-Vendor Ecommerce",
    filterCategories: ["Ecommerce", "Web Platforms"],
    shortDescription:
      "A specialized online marketplace connecting customers with verified automobile spare-parts sellers across Pakistan. The platform helps users discover suitable parts by vehicle brand, model and year.",
    longDescription:
      "SpareKart is a multi-vendor automotive ecommerce platform designed to simplify the process of finding and purchasing car spare parts. Customers can browse products across categories such as engines, brakes, electrical components, lighting, interiors and body parts. The platform presents products from multiple sellers and includes information such as brand, seller, pricing, stock status, discounts, reviews and product compatibility. Its vehicle-fitment experience helps customers find parts according to their car's make, model and year.",
    challenge:
      "Finding compatible automotive spare parts online is notoriously difficult due to part number mismatches and unverified seller listings.",
    approach:
      "We built a multi-vendor marketplace featuring a vehicle fitment filter (Year, Make, Model), seller verification tools, and structured parts categorization.",
    whatWeDelivered:
      "A live automotive marketplace connecting verified suppliers with buyers across Pakistan with transparent pricing and compatibility checks.",
    valueStatement:
      "Simplifies spare part procurement for vehicle owners while giving automotive vendors a centralized digital sales channel.",
    thumbnail: sparekartImg.src,
    coverGradient: "from-neutral-900 via-[#1f1f23] to-red-950",
    features: [
      "Multi-vendor automotive marketplace",
      "Verified seller profiles",
      "Year, make and model fitment filter",
      "Categorized parts discovery",
      "Product comparison and pricing",
      "Seller reviews and ratings",
      "Order tracking and management",
      "Responsive shopping experience",
    ],
    tags: ["Multi-Vendor Ecommerce", "Automotive Marketplace", "Fitment Search", "Spare Parts"],
    liveUrl: "https://www.sparekart.live/",
    status: "Live",
    altText: "SpareKart automotive multi-vendor spare parts marketplace",
    featured: true,
  },
  {
    slug: "sirha-decor",
    title: "Sirha Decor",
    category: "Shopify Storefront / Personalized Home Decor",
    filterCategories: ["Ecommerce", "Shopify"],
    shortDescription:
      "A custom Shopify store for personalized wooden gifts, photo prints, wall art and laser-engraved home decor.",
    longDescription:
      "Sirha Decor is an e-commerce website specializing in personalized home decor and customized gift products. The storefront features custom product customizer options where customers can upload photos, select custom text and preview customized items.",
    challenge:
      "Personalized decor products require clear photo upload options, variant previews, and custom text inputs on mobile screens.",
    approach:
      "We built a Shopify store integrated with custom field app blocks, photo upload handlers, and instant live preview mockups.",
    whatWeDelivered:
      "A tailored Shopify theme with custom product personalization inputs, quick cart drawer, and automated shipping calculators.",
    valueStatement:
      "Enables customers to order personalized laser-engraved items seamlessly, reducing custom order support inquiries.",
    thumbnail: sirhaImg.src,
    coverGradient: "from-neutral-900 via-[#27272a] to-emerald-950",
    features: [
      "Shopify theme customization",
      "Product image upload & custom text fields",
      "Live preview for customized items",
      "Mobile-first responsive theme",
      "Automated order tracking",
      "WhatsApp customer support integration",
    ],
    tags: ["Shopify", "Personalized Decor", "Product Customizer", "Custom Theme"],
    liveUrl: "https://sirhadecor.com/",
    status: "Live",
    altText: "Sirha Decor personalized wooden gifts Shopify storefront",
    featured: true,
  },
];

export const caseStudies = projectsData;
