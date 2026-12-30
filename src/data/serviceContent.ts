/**
 * Benefit-first content for the service detail pages, keyed by the slug
 * in src/data/services.ts.
 *
 * services.ts holds the technical deliverables, process and original
 * FAQs. This file adds what a small business owner actually reads for:
 * what the service is in plain terms, which everyday problems it solves,
 * what the business gains, who it fits, more FAQs, and related links.
 *
 * Rules (same as the Insights posts): no invented statistics, prices,
 * clients, ratings or ranking guarantees. Anything factual here — the
 * timelines, code ownership, handover guides, payment milestones and
 * care plans — already appears in the site copy, and prices live only
 * on /pricing. Related Insights links must point at posts that exist
 * in src/data/posts.ts.
 */

export interface ServiceContentItem {
  title: string;
  body: string;
}

export interface ServiceContent {
  introHeading: string;
  intro: string[];
  problems: ServiceContentItem[];
  outcomes: ServiceContentItem[];
  fits: ServiceContentItem[];
  extraFaqs: { q: string; a: string }[];
  related: { label: string; href: string; body: string }[];
}

export const serviceContent: Record<string, ServiceContent> = {
  "custom-websites": {
    introHeading: "A website built around your business, not a template",
    intro: [
      "Most customers check a business online before they call. If your website is slow, hard to read on a phone, or does not say clearly what you do and where you work, many of those people simply move on to the next result. A custom website fixes that first impression: your services, your service area and the easiest way to reach you are obvious within seconds, on any device.",
      "Custom means the pages are designed and coded for your business rather than squeezed into a pre-made theme full of features you never use. That keeps the site fast and simple to maintain, and it means every page has a job — answering a question a customer would ask, covering a service or area you want to be found for, and ending in a clear way to enquire. Novalix handles the design, the build, the search engine setup and the launch, and you own the code and content once the project is finished.",
    ],
    problems: [
      {
        title: "Your current site looks dated or does not work on phones",
        body: "An old layout with tiny text and buttons that are hard to tap makes a good business look careless. A rebuild gives you a clean, mobile-first design that matches the quality of the work you actually do.",
      },
      {
        title: "People visit, but enquiries do not follow",
        body: "Visitors often leave because the next step is unclear — no visible phone number, a long form, or no reason to trust you yet. We put short enquiry forms, call buttons and WhatsApp contact where people expect them, and send every enquiry straight to your inbox.",
      },
      {
        title: "Google cannot tell what you offer or where",
        body: "One generic homepage gives Google very little to work with. Clear service pages, proper headings and metadata, a sitemap and Search Console setup give each service its own chance to appear when someone nearby searches for it.",
      },
      {
        title: "The site is slow, and small changes feel risky",
        body: "Page builders and piles of plugins tend to get slower and more fragile over time. Clean, modern code with compressed images loads quickly, and content files or a simple content manager let your team update text without touching the code.",
      },
    ],
    outcomes: [
      {
        title: "More of the right enquiries",
        body: "Clear services, clear areas and an easy enquiry form mean the people who contact you already know what you do. You spend less time on calls that were never a fit.",
      },
      {
        title: "A site you can point people to with confidence",
        body: "When someone asks for your website — a referral, a quote, a business card — what they find supports the price you charge instead of undermining it.",
      },
      {
        title: "Room to grow your reach without ads",
        body: "Service pages and helpful blog posts give Google more relevant pages to show over time. That is how a small business starts appearing for searches beyond its own name, without paying for every click.",
      },
      {
        title: "You can see what is working",
        body: "Analytics and form tracking are set up from day one, so you can see where visitors come from and which pages produce enquiries, rather than guessing.",
      },
    ],
    fits: [
      {
        title: "Local service businesses",
        body: "Trades, clinics, rental services and similar businesses that win work when a nearby customer searches, checks the website and calls.",
      },
      {
        title: "Businesses replacing an old or DIY site",
        body: "If your site was built years ago, or quickly on a page builder, and it no longer reflects the business, a clean rebuild is usually faster than patching it.",
      },
      {
        title: "New businesses that need to look established",
        body: "A professional site with your services, process and contact details in order helps a new business be taken seriously from the first enquiry.",
      },
    ],
    extraFaqs: [
      {
        q: "What do you need from me before you can start?",
        a: "Mainly the basics of your business: your services, the areas you cover, your contact details, and any photos or logo you already have. We agree the scope and sitemap with you first, so you are never handed a blank page and asked to write everything yourself.",
      },
      {
        q: "Will a new website guarantee me the top spot on Google?",
        a: "No honest provider can guarantee that, and you should be careful with anyone who does. What a well-built site does is remove the obstacles: fast pages, clear service and area content, correct technical setup and regular useful content. That gives Google good reasons to show you, and it is the foundation every ranking improvement is built on.",
      },
    ],
    related: [
      {
        label: "Five Signs Your Website Is Costing Your Business Customers",
        href: "/insights/five-signs-your-website-is-costing-you-customers/",
        body: "A plain-English checklist you can run against your current site in ten minutes.",
      },
      {
        label: "How to Get Your Belgian Business Found on Google",
        href: "/insights/how-to-get-your-belgian-business-found-on-google/",
        body: "How local customers actually search, what to fix first, and what to avoid.",
      },
      {
        label: "WordPress Websites",
        href: "/services/wordpress/",
        body: "Prefer a familiar editor your team may already know? Compare the WordPress option.",
      },
      {
        label: "Tamkeen Zone — corporate website case study",
        href: "/projects/tamkeen-zone/",
        body: "A Saudi corporate platform with structured service pages and clear enquiry paths.",
      },
    ],
  },

  "web-apps": {
    introHeading: "One secure place for the work your team does every day",
    intro: [
      "A web application is software your team and customers use in a browser — a client portal, a booking or ordering system, an internal dashboard — with logins, real data and rules about who can see what. It is the step up from running the business out of spreadsheets, shared inboxes and messages, where information gets copied by hand and nobody is sure which version is current.",
      "We build the application around the way your business actually works: the screens your staff need, the information your customers should be able to see for themselves, and the payments or notifications that should happen automatically. You review working demos as the build progresses, so you can correct course early, and your team gets training and an admin guide at handover rather than being left to figure it out.",
    ],
    problems: [
      {
        title: "The same information lives in five places",
        body: "A spreadsheet here, an email thread there, a notebook in the van. A single database behind one application means everyone works from the same, current information.",
      },
      {
        title: "Customers have to call or email for simple answers",
        body: "Order status, invoices, documents and bookings are things customers would happily check themselves. A secure client portal gives them that access and takes the routine calls off your team.",
      },
      {
        title: "Manual steps cause errors and delays",
        body: "Re-typing orders, chasing payments and copying figures into reports is slow, and mistakes slip in. The application can validate entries, take payments and produce the report directly from the data.",
      },
      {
        title: "Off-the-shelf tools almost fit, but not quite",
        body: "You end up paying for features you never use while working around the one workflow that matters. A custom application is shaped to your process, and new features can be added as the business grows.",
      },
    ],
    outcomes: [
      {
        title: "Hours back every week",
        body: "Routine admin — entering, copying, chasing, reporting — happens inside the system instead of on someone's desk. Your team spends its time on customers and billable work.",
      },
      {
        title: "Fewer costly mistakes",
        body: "When data is entered once and checked by the system, wrong figures, missed follow-ups and duplicated orders become far less common.",
      },
      {
        title: "Customers who help themselves",
        body: "A portal that answers the common questions makes your business feel organised and easy to deal with, and it is available outside your working hours too.",
      },
      {
        title: "Control over who sees what",
        body: "Logins and role-based permissions mean staff, managers and customers each see only what they should. Sensitive business data is not sitting in a shared spreadsheet.",
      },
    ],
    fits: [
      {
        title: "Businesses that have outgrown spreadsheets",
        body: "If a spreadsheet has become the unofficial system and people are afraid to touch it, that is usually the clearest sign an application will pay its way.",
      },
      {
        title: "Service companies with repeat customers",
        body: "Portals for bookings, job status, documents and invoices suit businesses that serve the same clients again and again.",
      },
      {
        title: "Owners with a product idea",
        body: "If you want to offer a tool or subscription service to your market, we can scope a sensible first release instead of trying to build everything at once.",
      },
    ],
    extraFaqs: [
      {
        q: "How long does a web application take to build?",
        a: "Most projects here run three to eight weeks, depending on how many user roles, screens and integrations are involved. We agree the scope of the first release before development starts, and you see working builds during the project rather than waiting until the end.",
      },
      {
        q: "Can it connect to the tools we already use?",
        a: "Usually, yes. Payment providers, email and messaging services, accounting tools and other systems with an API can be integrated, so the application fits into your existing setup instead of replacing all of it at once. We confirm what is possible during the discovery stage, before you commit.",
      },
      {
        q: "What happens after launch if we need changes?",
        a: "Thirty days of support are included with the handover, along with admin training and documentation. After that, ongoing support and planned feature updates can be arranged, and because you own the code you are never locked in.",
      },
    ],
    related: [
      {
        label: "Custom Software Solutions",
        href: "/services/custom-software/",
        body: "For larger systems, legacy integrations and workflow automation beyond a single app.",
      },
      {
        label: "Inventory Management",
        href: "/services/inventory/",
        body: "A common first application: live stock, barcode scanning and reorder alerts.",
      },
      {
        label: "Pricing",
        href: "/pricing/",
        body: "How scoping, milestones and review before final payment work.",
      },
      {
        label: "SpareKart — marketplace case study",
        href: "/projects/sparekart/",
        body: "A web platform connecting customers with verified auto-parts sellers across Pakistan.",
      },
    ],
  },

  wordpress: {
    introHeading: "WordPress without the bloat, and easy for your team to run",
    intro: [
      "WordPress is a good choice when your team wants to publish pages and blog posts themselves, in an editor many people already recognise. The problems people associate with it — slow loading, plugin conflicts, security scares — usually come from heavy pre-made themes and dozens of plugins piled on top of each other, not from WordPress itself.",
      "We build a custom theme with only what your site needs, and we set up the editor with ready-made blocks for your services, photos, testimonials and calls to action. Your team can update text, swap images and publish posts without touching code or breaking the layout. Caching, image compression, backups and security hardening are configured before launch, and you receive video training guides for the day-to-day tasks.",
    ],
    problems: [
      {
        title: "Your WordPress site has become slow and fragile",
        body: "Every update feels like a gamble and pages take too long to load. A lightweight custom theme, cleaned-up database and proper caching bring the speed and stability back.",
      },
      {
        title: "Only one person dares to edit the site",
        body: "When updates depend on a developer or one confident staff member, content goes stale. Simple visual blocks and short training videos let the whole team keep the site current.",
      },
      {
        title: "Security is a constant worry",
        body: "Outdated plugins and weak logins are how most WordPress sites get compromised. We harden the login, add two-factor authentication, scan file integrity and set up daily automated backups.",
      },
      {
        title: "You need more than one language",
        body: "Businesses serving customers in English and another language — including right-to-left languages such as Arabic — get a proper multi-language structure instead of duplicated, drifting pages.",
      },
    ],
    outcomes: [
      {
        title: "Content that stays current",
        body: "New services, photos, prices and blog posts go up when you decide, not when a developer is free. A current site earns more trust from visitors and search engines alike.",
      },
      {
        title: "Regular blogs that widen your reach",
        body: "Helpful posts answering real customer questions give Google more relevant pages to show, which is how you start reaching nearby suburbs and towns without paying for ads.",
      },
      {
        title: "Less time firefighting the website",
        body: "Fewer plugins, automated backups and hardened security mean fewer emergencies. If you would rather not think about updates at all, a care plan can cover them.",
      },
      {
        title: "A familiar platform your team can hire for",
        body: "WordPress skills are common, so future staff or freelancers can usually pick the site up quickly. You are not dependent on one person's custom system.",
      },
    ],
    fits: [
      {
        title: "Teams that publish often",
        body: "If blogs, news, case studies or listings are part of how you win customers, an easy editor matters more than almost anything else.",
      },
      {
        title: "Businesses already on WordPress",
        body: "Keeping your content and URLs while replacing the theme and cleaning up the plugins is often the least disruptive way to fix speed and security.",
      },
      {
        title: "Small shops that want WooCommerce",
        body: "A modest catalogue can run well on WooCommerce inside the same site, with one login for pages, posts and products.",
      },
    ],
    extraFaqs: [
      {
        q: "Can you rebuild my existing WordPress site without losing my Google rankings?",
        a: "We start with an audit of your content and URL structure and map redirects for anything that moves, which is how you protect the visibility you already have. No one can promise rankings will not move at all during a rebuild, but careful redirects and keeping your good content are what make the difference.",
      },
      {
        q: "How long does a custom WordPress site take?",
        a: "Typically seven to fourteen working days once the content and design are approved. Larger sites with WooCommerce or several languages are scoped individually, and you get the timeline in writing before work begins.",
      },
      {
        q: "Who looks after updates and backups after launch?",
        a: "That is your choice. We hand over training videos so your team can manage the basics, and the Website Care plan on our pricing page covers updates, monitoring and support if you would rather we handle everything.",
      },
      {
        q: "Should I choose WordPress or a fully custom website?",
        a: "Choose WordPress when your team will publish and edit often and wants a familiar editor. Choose a custom-coded site when speed and a very tailored design matter most and content changes less frequently. We will tell you honestly which one fits your situation, including when the cheaper option is the right one.",
      },
    ],
    related: [
      {
        label: "Five Signs Your Website Is Costing Your Business Customers",
        href: "/insights/five-signs-your-website-is-costing-you-customers/",
        body: "Speed, clarity and trust checks that apply to WordPress sites too.",
      },
      {
        label: "How to Get Your Belgian Business Found on Google",
        href: "/insights/how-to-get-your-belgian-business-found-on-google/",
        body: "Why regular, useful content matters for local search, and what to fix first.",
      },
      {
        label: "Custom Website Development",
        href: "/services/custom-websites/",
        body: "The fully custom-coded alternative, and when it makes more sense.",
      },
      {
        label: "Kitchub Store — storefront case study",
        href: "/projects/kitchub/",
        body: "A kitchen-tools storefront built to turn browsing into orders.",
      },
    ],
  },

  "shopify-ecommerce": {
    introHeading: "A store that makes buying easy, especially on a phone",
    intro: [
      "Most online shopping now happens on a phone, in short visits, with little patience. If product pages load slowly, sizes and delivery costs are unclear, or checkout asks for too much, shoppers leave with the item still in the cart. A good Shopify store removes that friction: clear products, honest delivery information, familiar payment options and a checkout people already trust.",
      "We design and build a custom Shopify theme around your products rather than forcing them into a generic template, then set up the practical side properly — variants and size guides, shipping rates, taxes, payment providers and automated emails for abandoned carts and order updates. Before launch we run test orders end to end, and we train your team on products, orders and refunds so the store is yours to run with confidence.",
    ],
    problems: [
      {
        title: "People browse but do not buy",
        body: "Unclear product information, hidden delivery costs and a clumsy cart are the usual culprits. Clear pages, a slide-out cart and visible shipping information answer the questions that stop a purchase.",
      },
      {
        title: "Your store looks like every other template",
        body: "When nothing distinguishes you, price becomes the only comparison. A theme built around your brand, photography and product story gives customers a reason to buy from you specifically.",
      },
      {
        title: "Running the store takes too much manual work",
        body: "Chasing abandoned carts, emailing order updates and updating stock by hand does not scale. Automated emails, sensible product setup and channel sync handle the repetitive parts.",
      },
      {
        title: "Customers cannot pay the way they prefer",
        body: "Missing Apple Pay, Google Pay or regional options such as Tamara, Tabby, Tap or Mada quietly loses sales at the last step. We connect the payment methods your customers expect.",
      },
    ],
    outcomes: [
      {
        title: "More completed orders from the same traffic",
        body: "You do not always need more visitors. Making the product, price, delivery and checkout clear means more of the people who already find you actually finish buying.",
      },
      {
        title: "A store your team can run day to day",
        body: "Adding products, running a discount and fulfilling orders happen in Shopify's admin, with training from us — no developer needed for normal trading.",
      },
      {
        title: "Abandoned carts followed up automatically",
        body: "Welcome, cart-recovery and post-purchase emails run on their own, bringing back shoppers who meant to buy and got distracted.",
      },
      {
        title: "Products Google can understand",
        body: "Product structured data, fast images and Merchant Center sync help your products appear properly in search and shopping results, with prices and availability attached.",
      },
    ],
    fits: [
      {
        title: "Shops moving online for the first time",
        body: "If you sell in person or through messages and want a proper storefront, Shopify gives you payments, orders and stock in one place from day one.",
      },
      {
        title: "Stores held back by a slow or dated platform",
        body: "We migrate products, variants, customers and order history from WordPress and other platforms while preserving your important URLs.",
      },
      {
        title: "Brands that sell across regions",
        body: "Localised currencies, regional payment providers and clear shipping rules suit stores shipping to more than one market.",
      },
    ],
    extraFaqs: [
      {
        q: "How long does a Shopify store take to build?",
        a: "Most stores take two to four weeks, depending on the size of the catalogue and how custom the design is. We agree the product structure, payment and shipping rules at the start, and you review the design before we build it.",
      },
      {
        q: "Can I manage products and orders myself afterwards?",
        a: "Yes. That is the point of Shopify. We train your team on products, orders, discounts and refunds, and hand over a management guide. You would only need us again for design or feature changes, or through a care plan if you want ongoing help.",
      },
      {
        q: "What ongoing costs should I expect with Shopify?",
        a: "Shopify charges its own subscription and payment processing fees, and some apps carry monthly costs. We keep the app list short on purpose, tell you what each one is for before launch, and our own starting-from build price and optional Ecommerce Care plan are listed plainly on the pricing page, with your exact total confirmed in writing before work starts.",
      },
      {
        q: "Can the store connect to my physical stock?",
        a: "Yes. Shopify can track stock across locations, and if your operation grows beyond that, our inventory system syncs warehouse stock and the store in both directions so you do not sell what you no longer have.",
      },
    ],
    related: [
      {
        label: "Inventory Management",
        href: "/services/inventory/",
        body: "Live stock across your warehouse and store, with barcode scanning and reorder alerts.",
      },
      {
        label: "Five Signs Your Website Is Costing Your Business Customers",
        href: "/insights/five-signs-your-website-is-costing-you-customers/",
        body: "The speed and clarity problems that quietly lose shoppers, too.",
      },
      {
        label: "Pricing",
        href: "/pricing/",
        body: "The Ecommerce Store package, the care plan, and how milestones work.",
      },
      {
        label: "Sirha Decor — Shopify case study",
        href: "/projects/sirha-decor/",
        body: "A custom Shopify store for personalised wooden gifts and home decor.",
      },
    ],
  },

  "custom-software": {
    introHeading: "Software that fits how your business works",
    intro: [
      "Every growing business reaches a point where the available tools stop matching the work. Approvals happen in email, calculations live in one person's spreadsheet, and the same data gets typed into three systems that do not talk to each other. Custom software is how you fix that properly: one system built around your process, connected to the tools you already rely on.",
      "We start with discovery, not code. We map how work actually flows through your business, who touches it, and where it gets stuck, then agree a written scope and milestones before building anything. Development runs in short cycles with working demos, so you see real progress and can adjust priorities. At the end you own the source code, the documentation and the cloud accounts — the system is an asset of your business, not a subscription you rent.",
    ],
    problems: [
      {
        title: "Your process does not fit any off-the-shelf product",
        body: "Generic software forces your team into workarounds, and the workarounds become the real system. Software shaped to your workflow removes steps instead of adding them.",
      },
      {
        title: "Systems that do not talk to each other",
        body: "Re-entering the same order into the CRM, the accounts package and a spreadsheet wastes time and invites errors. Integrations move the data once, automatically, with a record of what happened.",
      },
      {
        title: "Key knowledge lives in one person's head",
        body: "If pricing rules, approvals or calculations depend on one experienced employee, the business is exposed. Encoding those rules in software makes them consistent and keeps them when people move on.",
      },
      {
        title: "An old system is holding the business back",
        body: "Legacy software that nobody dares to change slows every new idea down. We can connect to it, wrap it in a modern interface, or replace it in stages rather than in one risky leap.",
      },
    ],
    outcomes: [
      {
        title: "Less admin, faster turnaround",
        body: "Automated document handling, approvals and calculations shorten the distance between an order arriving and the work being done. Customers notice the speed even if they never see the system.",
      },
      {
        title: "Consistent quality, whoever is on shift",
        body: "When the rules are in the software, quotes, checks and follow-ups come out the same way every time. New staff become productive faster, too.",
      },
      {
        title: "Numbers you can actually trust",
        body: "One connected system means reports come from live data rather than from whichever spreadsheet was updated last. Decisions get easier and earlier.",
      },
      {
        title: "An asset you own outright",
        body: "You receive the full source code, documentation and deployment credentials. There is no per-seat licence creeping up every year, and no vendor who can switch your business off.",
      },
    ],
    fits: [
      {
        title: "Operations-heavy businesses",
        body: "Companies with approvals, scheduling, documents or calculations at the centre of the day usually feel the benefit fastest.",
      },
      {
        title: "Businesses with several systems to connect",
        body: "If you run an ERP or CRM such as SAP, Oracle or Odoo alongside other tools, integration often pays for itself in removed double-entry.",
      },
      {
        title: "Owners planning to grow or sell",
        body: "A business that runs on documented systems rather than on the owner's memory is easier to scale, and easier for a buyer to value.",
      },
    ],
    extraFaqs: [
      {
        q: "How do you price a custom software project?",
        a: "After discovery, not before. We map the requirements and give you a written scope with milestones, so the price is tied to defined deliverables rather than an open-ended hourly meter. You review each stage, and final payment follows your review of the finished work.",
      },
      {
        q: "How long does custom software take?",
        a: "Projects here typically run four to twelve weeks. We usually recommend launching a focused first release that covers the most painful process, then adding features in planned stages once your team is using it for real.",
      },
      {
        q: "Do we have to replace our existing systems?",
        a: "Rarely. In most cases we integrate with what you have — your ERP, CRM, accounting or payment tools — and only replace the parts that are genuinely causing the problem. Staged change is cheaper and much less risky than a big bang.",
      },
      {
        q: "What if our requirements change during the build?",
        a: "They often do, once you see working software. Short development cycles with demos are designed for exactly that: we agree what changes, what it affects and what it costs before it goes into the plan, so there are no surprises at the end.",
      },
    ],
    related: [
      {
        label: "Web Applications",
        href: "/services/web-apps/",
        body: "Client portals and internal dashboards, often the visible half of a larger system.",
      },
      {
        label: "Inventory Management",
        href: "/services/inventory/",
        body: "A focused example: stock, warehouses and suppliers in one live system.",
      },
      {
        label: "Pricing",
        href: "/pricing/",
        body: "How scoping, payment milestones and review before final payment work.",
      },
      {
        label: "V Prep — AI platform case study",
        href: "/projects/v-prep/",
        body: "An AI interview-preparation platform with practice, feedback and progress tracking.",
      },
    ],
  },

  inventory: {
    introHeading: "Know exactly what stock you have, and where it is",
    intro: [
      "Stock problems rarely announce themselves. A shelf is empty when an order comes in, the website sells something the warehouse no longer has, or money sits in slow-moving lines nobody noticed. Most of these come from the same root: the stock record lives in a spreadsheet that is only as accurate as the last person who remembered to update it.",
      "An inventory system makes the record update itself. Staff scan items as they arrive, move and leave — with a phone camera or a handheld scanner — so the numbers on the dashboard are the numbers on the shelves. Low-stock alerts and draft purchase orders prompt reordering before you run out, and if you sell online, the store and the warehouse stay in sync in both directions.",
    ],
    problems: [
      {
        title: "You run out of best sellers and overstock the rest",
        body: "Without live figures, reordering is guesswork. Minimum levels per product trigger alerts in time, and fast- and slow-moving reports show where your money is actually sitting.",
      },
      {
        title: "The website and the warehouse disagree",
        body: "Selling stock you no longer have means refunds, apologies and bad reviews. Two-way sync with your Shopify store keeps one honest number across every channel.",
      },
      {
        title: "Stock counts take days and still do not match",
        body: "Barcode scanning at receiving, picking and packing keeps the record accurate as a by-product of normal work, so counts become quick checks instead of shutdowns.",
      },
      {
        title: "Expiry dates and batches are tracked on paper",
        body: "Food, pharmaceuticals and other perishable or serialised goods need lot and expiry tracking. The system records it at intake and warns you before stock becomes a write-off.",
      },
    ],
    outcomes: [
      {
        title: "Fewer stockouts, fewer refunds",
        body: "Alerts before you run out, and a store that only sells what exists, protect both your revenue and your reputation with customers.",
      },
      {
        title: "Cash released from the shelves",
        body: "Seeing valuation and slow-moving lines clearly lets you order leaner, discount what is stuck and stop tying up cash in stock that is not earning.",
      },
      {
        title: "Faster, more accurate picking",
        body: "Touch-friendly screens and scanning guide warehouse staff to the right item and confirm it, which cuts mispicks and the returns they cause.",
      },
      {
        title: "An audit trail for every movement",
        body: "Who received, moved or adjusted stock, and when, is recorded automatically. Discrepancies become something you can investigate instead of argue about.",
      },
    ],
    fits: [
      {
        title: "Retailers selling in store and online",
        body: "One stock record across the shop, the warehouse and Shopify ends the daily reconciliation between channels.",
      },
      {
        title: "Wholesalers and distributors",
        body: "Multi-warehouse visibility, supplier purchase orders and batch tracking suit businesses moving volume between locations.",
      },
      {
        title: "Businesses still running stock on spreadsheets",
        body: "If the spreadsheet needs a hero to maintain it, a scanning-based system usually pays back in saved counts and avoided stockouts.",
      },
    ],
    extraFaqs: [
      {
        q: "Do we need to buy special hardware?",
        a: "Not necessarily. Staff can scan barcodes with smartphone cameras, which is enough for many businesses to start. If your volume justifies handheld Bluetooth scanners, the system supports those too, and we test your chosen hardware before go-live.",
      },
      {
        q: "How do we get our existing stock into the system?",
        a: "We import your current catalogue and quantities from CSV or Excel as part of the launch, then train your staff on receiving, picking and counts. You do not start from a blank screen or re-type thousands of products.",
      },
      {
        q: "How long does an inventory system take to build?",
        a: "Typically three to six weeks. We begin by mapping how stock actually moves through your warehouse today, because the screens your staff use every day should match that reality, not fight it.",
      },
      {
        q: "Can it handle more than one warehouse or store?",
        a: "Yes. Stock is tracked per location with a combined view across all of them, so you can see what is available everywhere, transfer between locations, and set reorder levels that make sense for each place.",
      },
    ],
    related: [
      {
        label: "Shopify & E-commerce",
        href: "/services/shopify-ecommerce/",
        body: "The storefront half of the picture, kept in sync with your warehouse stock.",
      },
      {
        label: "Web Applications",
        href: "/services/web-apps/",
        body: "Dashboards and portals if stock is only one part of what you need to manage.",
      },
      {
        label: "Pricing",
        href: "/pricing/",
        body: "How custom projects are scoped, and how payment milestones work.",
      },
      {
        label: "Dine3D — POS and inventory case study",
        href: "/projects/dine3d/",
        body: "Recipe-linked stock tracking inside a restaurant operating system.",
      },
    ],
  },
};
