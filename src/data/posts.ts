/**
 * Novalix Insights posts.
 *
 * Daily blog duty: append ONE new post object to the TOP of `posts` each day.
 * That is the whole publishing step in code — the listing page, the
 * /insights/[slug]/ page, metadata, JSON-LD and the sitemap all read from
 * this array automatically.
 *
 * Format rules:
 * - slug: lowercase kebab-case, unique, never change after publishing.
 * - date: ISO "YYYY-MM-DD" (the publish date, not a future date).
 * - readTime: honest estimate, e.g. "6 min read" (about 150 words/minute).
 * - body blocks: "heading" | "paragraph" | "list". Inside paragraph text,
 *   internal links use [label](/path/) syntax and are rendered as links.
 * - Benefit-first writing: lead with how the reader's business gains
 *   customers or enquiries. No invented stats, prices, clients, or
 *   ranking guarantees.
 */

export type PostBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export interface Post {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
  body: PostBlock[];
}

export const posts: Post[] = [
  {
    slug: "how-much-does-a-small-business-website-cost-in-belgium",
    title: "How Much Does a Small Business Website Cost in Belgium?",
    description:
      "What actually affects the price of a small business website in Belgium — pages, languages, ecommerce, content and ongoing care — and how to compare quotes fairly.",
    category: "Website Design",
    date: "2026-12-18",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "Ask three web designers in Belgium what a small business website costs and you may get three very different answers — and all three could be honest. That is because “a website” is not one product. A five-page site that brings in phone calls for a local tradesperson is a different job from a bilingual online shop that takes payments and manages stock. The useful question is not “what does a website cost?” but “what am I actually paying for, and will it bring my business more customers than it costs me?” This guide explains what drives the price, so you can compare quotes fairly and spend your budget where it earns enquiries.",
      },
      { type: "heading", text: "The biggest cost driver: what the website has to do" },
      {
        type: "paragraph",
        text: "A brochure website — home, services, about, contact — is the simplest build, and for many local businesses it is exactly right: it tells visitors what you do, where you work, and how to reach you. The price rises as the website takes on more jobs. Online booking, customer accounts, a web shop with payments and delivery options, or tools that connect to your invoicing or stock system all add design, development and testing time. None of that is wasted money if it saves you hours every week or opens a new stream of orders — but it is wasted if you pay for features your customers never use. Start from the outcome you want: more calls, more bookings, online sales, or less manual admin. Then pay for the features that deliver that outcome, and no more. Our [custom websites service](/services/custom-websites/) is scoped the same way, around what the site must do for your business.",
      },
      { type: "heading", text: "Pages, languages and content" },
      {
        type: "paragraph",
        text: "Belgium adds a cost factor many countries do not have: language. A business serving both Flanders and Wallonia may need Dutch and French versions, and some add English as well. Each language is not just translation — menus, forms, page titles and search descriptions all need to work properly in that language, and the layout must handle longer words gracefully. Content matters too. If you can supply your text and photos ready to use, the build is faster and cheaper. If the designer must write your pages, source photography and structure everything from scratch, that is real work and it is fair that it appears in the quote. Either way, agree upfront who provides what, because “we will sort the text later” is where many projects stall.",
      },
      {
        type: "list",
        items: [
          "List the pages you truly need, and the one action each page should lead to — a call, a booking, an order.",
          "Decide which languages your customers actually use; add more later only if enquiries justify it.",
          "Agree who writes the text and supplies photos, and by when.",
          "Ask what is included for being found on Google: page titles, descriptions, headings and local details.",
          "Ask what happens after launch: hosting, updates, backups, small changes, and what each costs.",
        ],
      },
      { type: "heading", text: "Template, WordPress or custom-built?" },
      {
        type: "paragraph",
        text: "How the site is built affects both the starting price and the running costs. A template-based site is usually the cheapest to launch, but you adapt your business to the template, and heavy templates can be slow — and a slow site quietly loses the customers it was meant to win, as we covered in [five signs your website is costing you customers](/insights/five-signs-your-website-is-costing-you-customers/). WordPress sits in the middle: flexible and familiar, but it needs regular updates and care to stay secure and fast. A custom-built site costs more upfront because it is made for your business alone, but it can be leaner, faster and shaped exactly around how your customers buy. There is no single right answer; the right answer is the one whose total cost over a few years — build plus care — matches the value it brings back.",
      },
      { type: "heading", text: "The costs people forget to ask about" },
      {
        type: "paragraph",
        text: "The build price is only part of the picture. Every website also needs a domain name, hosting, security updates, backups and occasional small changes as your services, prices or opening hours evolve. Some quotes bundle these in; others leave them out and the bill arrives later. Neither approach is dishonest, but you cannot compare two quotes until both cover the same things. Ask each designer the same questions: What exactly is included? What will I pay every month or year after launch? Who owns the domain and the website if we part ways? How quickly can small changes be made, and what do they cost? Clear answers are a good sign; vague ones are a warning, whatever the headline price.",
      },
      { type: "heading", text: "Judge the price by what it brings back" },
      {
        type: "paragraph",
        text: "A website is not really a cost; it is a salesperson that works while you sleep. If a site brings you even a small number of extra enquiries each month — customers who found you on Google instead of a competitor — it can repay its price many times over, which is why being findable matters as much as being affordable. We explained the basics in [how to get your Belgian business found on Google](/insights/how-to-get-your-belgian-business-found-on-google/). The cheapest quote that brings no enquiries is expensive. A fair quote for a clear, fast, findable website that customers trust is usually the better buy. If you would like an honest view of what your business actually needs — and what it does not — look at our [pricing](/pricing/) or [talk to Novalix](/contact/). We will tell you plainly what we would build first, and what can wait until it earns its place.",
      },
    ],
  },
  {
    slug: "how-to-get-your-belgian-business-found-on-google",
    title: "How to Get Your Belgian Business Found on Google",
    description:
      "An honest guide to local SEO for small businesses in Belgium — how customers actually search, what to fix first, and what to avoid.",
    category: "SEO",
    date: "2026-12-17",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "When someone in your town needs a plumber, a baker, an accountant or a web designer, the search usually starts on Google — often on a phone, often with the town name or “near me” added. If your business does not appear in those results, that customer does not wait. They contact a competitor who did appear. Being found on Google is therefore not a technical extra; for many small businesses in Belgium it is the difference between a steady flow of free enquiries and depending entirely on word of mouth or paid advertising. This guide explains, in plain language, what actually helps you get found — and what to ignore.",
      },
      { type: "heading", text: "Think like your customer, not like your industry" },
      {
        type: "paragraph",
        text: "Customers rarely search using the words businesses use to describe themselves. They search for the problem and the place: the service they need, plus the city or neighbourhood they are in. In Belgium that search may be in Dutch, French or English depending on the region and the customer, which makes clear, plain wording even more important. Read your homepage and service pages and ask one question: does this page name, in ordinary words, what we do and where we do it? If a visitor — or Google — has to guess, both will move on. One clear page per main service, naming the service and the areas you serve, gives Google something concrete to match against real searches. Our [services page](/services/) follows that structure for exactly this reason.",
      },
      { type: "heading", text: "Your Google Business Profile is your shop window" },
      {
        type: "paragraph",
        text: "For local searches, the map results and business listings Google shows first are often where the decision is made. A complete, accurate Google Business Profile — correct name, address, phone number, opening hours, category and photos — helps customers choose you with confidence and helps Google understand where you belong. Keep the details identical everywhere they appear: on your profile, your website and any directories. Inconsistent phone numbers or old addresses create doubt for customers and confusion for search engines. And when happy customers are willing, ask them for a review and reply to reviews politely; genuine reviews are one of the clearest trust signals a local business can earn, and they cost nothing but the asking.",
      },
      { type: "heading", text: "Answer the questions customers already ask you" },
      {
        type: "paragraph",
        text: "Every business hears the same questions again and again: what does it cost, how long does it take, do you serve my area, what should I prepare? Each of those questions is also a search someone types into Google. Publishing short, helpful pages or articles that answer them honestly does two jobs at once — it brings in visitors who are already looking for what you offer, and it builds trust before they ever contact you. This is the real value of regular blogging for a small business: not writing for its own sake, but steadily adding useful pages that match real customer searches, so your reach grows beyond the people who already know your name. Start with the five questions you answered this week; that is your first month of topics.",
      },
      {
        type: "list",
        items: [
          "Name each service and the towns or regions you serve, in the words customers use.",
          "Keep your Google Business Profile complete, accurate and consistent with your website.",
          "Ask satisfied customers for reviews, and reply to every review you receive.",
          "Publish helpful answers to real customer questions, a little at a time, and keep going.",
          "Make sure every page loads quickly and reads easily on a phone.",
        ],
      },
      { type: "heading", text: "What to avoid: shortcuts and guarantees" },
      {
        type: "paragraph",
        text: "Be careful with anyone who guarantees a first-place ranking. Nobody outside Google controls Google’s results, and honest SEO cannot promise a position — it can only improve your chances by making your business clearer, more useful and more trusted than the alternatives. Avoid buying links, stuffing pages with repeated keywords, or copying text from other websites; these shortcuts can damage the visibility you already have. Realistic expectations matter too: a new or improved website does not transform enquiries overnight. Visibility builds as Google recrawls your pages, as reviews accumulate, and as your helpful content grows. Businesses that treat this as steady housekeeping — a little every month — are the ones that end up consistently findable, while competitors who did nothing wonder where the enquiries went.",
      },
      { type: "heading", text: "A sensible order to do things in" },
      {
        type: "paragraph",
        text: "You do not need to do everything at once. First, make sure your website clearly says what you do and where, and that contacting you is effortless. Second, complete and tidy your Google Business Profile and start asking for reviews. Third, begin publishing one helpful article at a time, answering real questions. If you would like help with any of that — a website built to be found, or the regular content that keeps it growing — [talk to Novalix](/contact/) or look at our [pricing](/pricing/) to see how we work. We will tell you plainly what we would do first for your business, and what can wait.",
      },
    ],
  },
  {
    slug: "five-signs-your-website-is-costing-you-customers",
    title: "Five Signs Your Website Is Costing Your Business Customers",
    description:
      "Common website problems that quietly drive potential customers away — and practical ways to fix each one without a full rebuild.",
    category: "Website Design",
    date: "2026-12-16",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "Most small business owners do not lose customers because their service is bad. They lose them in the few seconds after someone lands on their website, looks around, and quietly decides to try the next business instead. The frustrating part is that the owner never sees it happen — there is no complaint, no feedback, just an enquiry that never arrives. Here are five signs your website may be costing you customers, and what to do about each one.",
      },
      { type: "heading", text: "1. It is slow or awkward on a phone" },
      {
        type: "paragraph",
        text: "For many local businesses, the phone is now the front door. A customer standing outside a shop, sitting in a car, or searching during a lunch break will open your site on mobile first. If pages take a long time to load, text is tiny, buttons are hard to tap, or the layout jumps around while images load, that customer has very little patience left for your business — however good your actual work is. Test your own site the way a stranger would: open it on your phone, on mobile data rather than office Wi-Fi, and try to find your phone number and opening hours. If that takes effort, it is taking effort for every visitor too.",
      },
      {
        type: "list",
        items: [
          "Compress large images and remove anything heavy that does not help the visitor decide.",
          "Make text readable without pinching or zooming, and buttons big enough to tap comfortably.",
          "Put the phone number and a contact button where a thumb can reach them immediately.",
        ],
      },
      { type: "heading", text: "2. Visitors cannot tell what you do, or where" },
      {
        type: "paragraph",
        text: "A homepage that opens with vague slogans forces visitors to work. People arrive with one question: can this business solve my problem, in my area, at a level I trust? If the first screen does not answer that plainly — what you offer, who it is for, and which towns or regions you serve — many visitors will not scroll further to find out. Clear beats clever. A simple headline naming your service and area, followed by one short sentence about the benefit to the customer, does more for enquiries than any amount of decorative wording. Our [services page](/services/) is built around that idea: each service is named plainly, with what the customer actually gets.",
      },
      { type: "heading", text: "3. There is no easy next step" },
      {
        type: "paragraph",
        text: "Interested visitors need an obvious next step, and they need it at the moment their interest is highest — not only on a contact page they have to hunt for. If the only way to reach you is a long form with many required fields, or an email address buried in the footer, some of the people who wanted to enquire will simply postpone it, and postponed enquiries rarely come back. Offer more than one low-effort route: a tap-to-call number, a short form asking only what you truly need, and a messaging option if your customers prefer it. Then repeat that invitation at the natural end of each page, the way our own [contact page](/contact/) keeps the options short and visible.",
      },
      { type: "heading", text: "4. It looks neglected" },
      {
        type: "paragraph",
        text: "Outdated information quietly destroys trust. Old prices, a team photo of people who left years ago, a copyright year from long ago, broken images, or a blog whose newest post is ancient — each one tells the visitor that nobody is minding the business. Customers reason, fairly or not, that if the website is neglected, the service might be too. The fix is rarely a redesign. It is a short, honest review: update the facts, remove what is no longer true, replace broken or heavy images, and make sure every page still describes the business you run today. A smaller website that is accurate will always outsell a bigger one that is stale.",
      },
      { type: "heading", text: "5. Google cannot find or understand it" },
      {
        type: "paragraph",
        text: "A beautiful website that search engines cannot read is a shop with no sign. If your pages have vague titles, no clear headings, or text locked inside images, Google struggles to match you with the searches your customers actually make — the service plus the town, the problem plus “near me”. You do not need tricks or guarantees; nobody honest can promise a ranking. What you can do is give every important page a clear title and description, write headings that name your services and areas in plain words, and publish helpful pages that answer real customer questions. That steady, useful content is exactly why we publish these Insights articles, and it is the same approach we build into client websites.",
      },
      { type: "heading", text: "Where to start this week" },
      {
        type: "paragraph",
        text: "You do not need to fix everything at once, and you usually do not need a full rebuild. Start with the phone test, then read your homepage as a stranger and check whether it says what you do and where. Make the next step obvious, correct anything outdated, and give your key pages clear titles. Those five fixes cost little, and each one removes a reason for a ready customer to leave. If you would like a second pair of eyes, [talk to Novalix](/contact/) — we will tell you plainly what we would fix first, and what can wait.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
