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
