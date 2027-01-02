/**
 * Novalix Insights posts.
 *
 * Daily blog duty: append ONE new post object to the TOP of `posts` each day
 * (newest first, so the listing and sitemap stay in publish order).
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
    slug: "how-long-does-it-take-to-build-a-website",
    title: "How Long Does It Take to Build a Website for a Small Business?",
    description:
      "How long does it take to build a website for a small business? Realistic timelines by site type, where the weeks go, and what actually causes delays.",
    category: "Website Design",
    date: "2027-01-02",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: 'Ask how long it takes to build a website for a small business and you will hear everything from "this weekend" to "six months". Both can be honest answers — for different websites. A five-page site with your words and photos ready is a small job. A custom site with online booking, payments and two languages is a project. The useful question is not the fastest number anyone will say out loud. It is which range your site honestly sits in, so you can plan your launch, your marketing and your cash around a date that holds.',
      },
      {
        type: "heading",
        text: "Realistic timelines, by type of website",
      },
      {
        type: "paragraph",
        text: "Published estimates from website platforms and studios land in fairly consistent ranges. A basic site of one to five pages, built by a professional, typically takes one to two weeks. A small business site of five to fifteen pages usually takes four to eight weeks with a freelancer or studio, and studios doing fully custom design with content help often quote six to twelve. A template-based site can be live in two to four weeks when the content is ready on day one. An online store with a modest catalogue runs eight to twelve weeks, because products, shipping, tax and checkout testing all need real time. And a custom web application — customer logins, quoting tools, a client portal — is measured in months and built in phases; that is software, not a website, a distinction we covered in [website vs. web application](/insights/website-vs-web-application-small-business/). Treat every one of these as a planning range, not a promise. None of the published timelines rests on survey data, and your project will sit at one end or the other for reasons the next sections explain.",
      },
      {
        type: "heading",
        text: "Where the weeks actually go",
      },
      {
        type: "paragraph",
        text: "Owners picture a designer typing for eight straight weeks. That is not where the calendar goes. A typical project moves through planning (which pages, what each one must achieve), design, writing and photos, the build itself, testing on real phones, and launch. Those stages overlap, but each one waits on decisions: approving a homepage direction, confirming prices, choosing which services get their own page. Inside a ten-week calendar there might be three or four weeks of hands-on design and development. The rest is feedback rounds, content arriving, and approvals sitting in someone's inbox — sometimes the studio's, often the owner's. That is not a criticism. You are running a business while this happens. It just means the launch date is set less by how fast anyone codes and more by how quickly decisions and content move.",
      },
      {
        type: "heading",
        text: "The four things that actually delay a launch",
      },
      {
        type: "list",
        items: [
          "Content that never quite arrives. Words and photos are the number one reason projects stall — a designer cannot finish a services page without knowing what you sell, where, and for how much.",
          "Feedback by committee. Every extra approver adds days. One person who can say yes keeps a project moving; five people with opinions and no final say does not.",
          'Scope that grows mid-build. "Can it also take bookings?" in week six is a new feature with its own design, testing and decisions — fine to add, but it moves the date.',
          "Third parties. Domain transfers from an old provider, payment account approvals, booking-system access and logo files locked in someone else's account can each eat a week on their own.",
        ],
      },
      {
        type: "paragraph",
        text: "Notice what is not on that list: the technology. Modern tools have made the build itself the predictable part. When a project slips by a month, it is almost always one of those four, which is good news — three of them are largely in your control before you sign anything.",
      },
      {
        type: "heading",
        text: "How to get live faster without cutting corners",
      },
      {
        type: "paragraph",
        text: "Start with the pages that bring enquiries — home, your main services, contact — and let the rest follow after launch if needed. Gather your content before the build starts: service descriptions, prices you are willing to publish, real photos of your work and team, and answers to the questions customers ask every week. Name one decision-maker and agree feedback turnaround times with your provider, in both directions. And be honest about what version one needs. A site that launches in five weeks and starts bringing calls beats a perfect site that launches in five months, because you can improve pages based on real enquiries instead of guesses. What you should not cut is testing: forms that actually deliver, buttons that work on a phone, pages that load quickly. A fast launch with a broken contact form is not fast. It is just broken sooner.",
      },
      {
        type: "heading",
        text: "What to ask any provider about the timeline",
      },
      {
        type: "paragraph",
        text: 'Ask what the quoted timeline assumes: content ready, or content written for you? How many revision rounds are included, and what happens to the date if you use them slowly? Who is building the site, and how many other projects are they running at the same time? What do they need from you, and by when? A provider who answers those plainly is giving you a plan. One who just says "two weeks" for everything is giving you a sales line. For our own part, our published [Business Growth website](/pricing/) covers up to ten custom pages with two revision rounds and thirty days of post-launch support, from $699 — and the honest timeline for your site depends on your content and features, which is why we confirm scope and schedule in writing before work starts rather than quoting a date in the abstract. You can see what that package includes under our [custom websites](/services/custom-websites/) service.',
      },
      {
        type: "paragraph",
        text: "So, how long does it take to build a website for a small business? For most owners: four to eight weeks for a proper site, faster when content is ready and decisions are quick, longer when stores, bookings or custom features join in. If you tell us what your business does and what the site needs to achieve, [talk to Novalix](/contact/) and we will reply with the range your project honestly sits in, what it would cost in full, and what we would launch first to get you enquiries sooner.",
      },
    ],
  },
  {
    slug: "how-to-choose-a-web-design-company-in-the-uae",
    title: "How to Choose a Web Design Company in the UAE",
    description:
      "How to choose a web design company in the UAE: live portfolio proof, written AED pricing, domain ownership, Arabic pages and honest remote-team checks.",
    category: "UAE",
    date: "2027-01-01",
    readTime: "7 min read",
    body: [
      {
        type: "paragraph",
        text: "Ask three companies in the UAE to price the same website and you may get AED 999, AED 3,900 and AED 18,000 back. All three will call themselves the best. Knowing how to choose a web design company in the UAE is mostly learning what those numbers leave out. Who writes the pages? Is the Arabic real, or a translate button? Who owns the domain at the end? Will anyone answer your WhatsApp after launch? An hour of checking before you pay a deposit beats a year of chasing a site you cannot change.",
      },
      {
        type: "heading",
        text: "Open their live work on your phone, not their screenshots",
      },
      {
        type: "paragraph",
        text: "Every portfolio looks good as a picture. Ask for live links instead, ideally businesses a bit like yours — a trading company if you trade, a clinic if you run one — and open them on your own phone, on mobile data, not office wifi. Does the page load before you lose patience? Can you read it without pinching? Tap the call button and the WhatsApp link. Send the form and see if it thanks you or errors. If you need Arabic, open their Arabic pages and check the layout genuinely runs right to left, with menus, prices and forms in the right places, not English pages with Arabic words poured in. Work from five years ago tells you little about the team they have today, and a company that will not share a single live site is asking you to buy on trust alone.",
      },
      {
        type: "heading",
        text: "Get the price in writing, including what it leaves out",
      },
      {
        type: "paragraph",
        text: "The spread in UAE quotes is real. One Dubai provider puts business websites anywhere from about AED 1,000 for a small starter site to AED 20,000 or more for a large corporate build. Another publishes starting prices of AED 1,500 for a small site, AED 3,900 for a full company website and AED 8,500 for an online store, all before 5% VAT. Neither number means much until the quote says what is inside it: how many pages, who writes the words, English only or Arabic too, forms and WhatsApp and payments, how many rounds of changes, and whether hosting, the domain and business email are included and for how long. Ask plainly whether VAT is in or out. Our own [Sharjah pricing](/ae/en/web-design-sharjah/) is published the same way we would want to read it — a Business Growth website from AED 2,567, billed as $699 in USD, with the exact total confirmed in writing before work starts, as our [pricing](/pricing/) page sets out. We broke down where the money goes in our guide to [what a website costs in Sharjah and the UAE](/insights/website-cost-sharjah-uae/). A company that will not itemise is not protecting a trade secret. It is keeping room to charge you later.",
      },
      {
        type: "heading",
        text: "Make sure you own the domain, the site and the words",
      },
      {
        type: "paragraph",
        text: "This is the mistake owners describe with the most regret. The website is finished, the relationship sours or the agency goes quiet, and it turns out the domain is registered in the agency's name, the hosting is on their account, and nobody will hand over the admin login. Changing a phone number becomes a negotiation. Before you sign, get it in writing that the domain is registered to your company, that you hold the logins for the domain, hosting and website, and that the content and design are yours once the project is paid. Pay in stages as work is delivered rather than everything upfront. None of this is awkward to ask. A professional company expects the question, because they have rescued clients from exactly this situation.",
      },
      {
        type: "heading",
        text: "Arabic, WhatsApp and Google: the UAE details that decide enquiries",
      },
      {
        type: "paragraph",
        text: "Three things matter more here than a fancy homepage animation. First, Arabic. Plenty of Sharjah and Ajman customers search and buy in English, and English-only is sometimes the honest answer — but if your buyers are Arabic-first, you need real Arabic pages Google can index, built right to left, not a button that rewrites the English page on the visitor's phone. Second, WhatsApp. For many UAE businesses it is where enquiries actually happen, so the button should be obvious on every page and open a chat with a sensible first message, alongside a short form for people who prefer email. Third, Google. Ask what they will do so customers can find you: a clear page for each service and area you serve, proper titles, fast mobile pages, a sitemap, and redirects from your old pages if you are replacing a site. Specific answers are a good sign. A promised first place on Google is not — nobody controls Google's rankings, and anyone selling that promise is telling you how they do business.",
      },
      {
        type: "heading",
        text: "Local office or remote team? Run the honest test",
      },
      {
        type: "paragraph",
        text: "Some Dubai guides insist you verify a trade licence and a physical office before anything else. A licence is a reasonable thing to ask any local company about, but an office is not proof of quality, and its rent sits somewhere in your invoice. What actually matters is whether you can reach the people doing the work, see progress before launch, and get help after it. A local team earns its premium when you want walk-in meetings, Arabic copywriting in the room, or paperwork handled face to face. A remote team can be the better buy when the work, the price and the communication are all in writing. We will be plain about our own position: Novalix is a remote team with no Sharjah office, serving Sharjah and Ajman businesses online, WhatsApp-first, with the UAE one hour behind our working day so reviews and approvals happen inside your business hours. Judge us — and everyone else — on live work, written scope and how fast and clearly we reply, not on a borrowed address.",
      },
      {
        type: "heading",
        text: "How to choose a web design company in the UAE: questions to ask",
      },
      {
        type: "list",
        items: [
          "Can I open three live websites you built, on my phone, right now?",
          "Who will actually design and build my site, and who do I speak to after launch?",
          "What exactly is included in this price — pages, writing, Arabic, hosting, domain, revisions — and is VAT included?",
          "Will the domain and website be registered in my company's name, with logins I hold?",
          "What will you do so customers in Sharjah, Ajman or Dubai can find me on Google — specifically?",
          "How do payments work: stages as work is delivered, or everything upfront?",
          "What support do I get after launch, and what does it cost when that period ends?",
        ],
      },
      {
        type: "paragraph",
        text: "Compare the answers side by side and the right choice usually stops being about the lowest number. It becomes the company whose work you could test, whose price you could read, and who leaves you owning everything you paid for. If you would like that test applied to us, [talk to Novalix](/contact/), tell us what your business does and where your customers are, and we will reply with what we would build, what it costs in full, and what we would honestly leave out.",
      },
    ],
  },
  {
    slug: "multilingual-website-belgium-french-dutch",
    title: "Multilingual Website in Belgium: French and Dutch",
    description:
      "A multilingual website in Belgium, done properly: which languages you need, separate French and Dutch pages Google can find, and what it should cost.",
    category: "Belgium",
    date: "2026-12-31",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "In Ixelles, a customer with a leaking pipe searches for a plombier. Two streets away, their Dutch-speaking neighbour searches for a loodgieter in Elsene — same municipality, same trade, two different searches. A multilingual website in Belgium is how you show up for both. Done properly, each language gets real pages Google can index, in the words customers type, with someone who can reply in that language.",
      },
      {
        type: "heading",
        text: "Which languages does your business actually need?",
      },
      {
        type: "paragraph",
        text: "Belgium has three official languages, but that does not mean your website needs all three. Dutch is the language of Flanders, French of Wallonia, German of nine municipalities in the east, and Brussels is officially bilingual. A baker in Ghent can do perfectly well with Dutch alone, and a plumber working only around Liège may never need Dutch. Both languages start earning their keep when you work in Brussels, sell across the language border, or supply customers on both sides of it. English sometimes matters before a second official language — think expats, European institutions, tourism or export. The deciding question is whether you can answer customers in that language — a French page creates a French enquiry, and a slow, broken reply undoes the trust it built. Check the language of your emails and Search Console searches first — a language nobody asks for is a cost, not an asset.",
      },
      {
        type: "heading",
        text: "A translate button is not a multilingual website",
      },
      {
        type: "paragraph",
        text: "The cheapest version is a button that rewrites the page while the address stays the same. Google reads one address at a time, so it indexes one version and the other language barely exists in search. You also cannot send a French-speaking customer a link to the French page, because there is no French page — there is a setting on their device. Each language needs its own address, usually a folder such as /fr/ and /nl/ on the same domain, with hreflang tags (fr-BE and nl-BE) telling Google the versions belong together. Let visitors choose from a visible selector labelled Nederlands and Français, not flags, and avoid automatic redirects — a Fleming with an English-language phone in Brussels will land on the wrong version. Our own [Belgium pages](/be/en/web-design-belgium/) are built this way, as separate [French](/be/fr/creation-site-web-belgique/) and [Dutch](/be/nl/webdesign-belgie/) addresses rather than one page pretending to be three.",
      },
      {
        type: "heading",
        text: "Translate the search, not just the sentence",
      },
      {
        type: "paragraph",
        text: "Word-for-word translation misses the customer. Municipality names change with the language — Ixelles becomes Elsene, Bruxelles becomes Brussel, Anvers becomes Antwerpen — and people search with the name in their own language. Trades change too: plombier and loodgieter, comptable and boekhouder. Belgian French says septante and nonante where France says soixante-dix and quatre-vingt-dix, and a Dutch text written for the Netherlands sounds foreign in Ghent or Hasselt, down to small words like gsm instead of mobieltje. Machine translation makes a reasonable first draft. It cannot know what your trade calls things, or which Dutch equivalent people search for. So: machine draft, then a human proofreads the pages that matter, titles and descriptions included. Mass-produced, unreviewed translations are what Google calls scaled content abuse; checked, adapted pages are not.",
      },
      {
        type: "heading",
        text: "The pages owners forget to translate",
      },
      {
        type: "paragraph",
        text: "Menus get translated. The parts that lose customers are the ones nobody lists in the quote: form labels, error messages and the confirmation email after someone enquires; the cookie notice; text inside images and downloadable PDFs; and the page titles people see in Google results. Then there is upkeep. Prices change in French but not Dutch, opening hours differ between versions, and a customer comparing the two concludes nobody is minding the business. Your Google profile and review replies count too — a Dutch speaker reading a French-only profile draws their own conclusion. Test each language end to end, including where a French form submission lands and who reads it. A form nobody on your team can read is worse than no form.",
      },
      {
        type: "heading",
        text: "What a second language costs, and where to start",
      },
      {
        type: "paragraph",
        text: "Start with the pages that bring in business: homepage, your two or three main services, contact. No prize for translating a five-year-old blog archive first, and legal pages need a careful human check, since a small error can change the meaning. On cost, the honest answer is that the extra money is mostly writing, proofreading and upkeep, not technology. For a market anchor, at least one Belgian provider publishes a business website from €550 excluding VAT plus €69 a month, with the final figure depending on pages and languages. Our published Business Growth website starts at $699, billed in USD, and languages are one of the things that move the final total — which we confirm in a written proposal before work starts, as our [pricing](/pricing/) page sets out. We covered the wider cost picture in our guide to [what a small business website costs in Belgium](/insights/how-much-does-a-small-business-website-cost-in-belgium/). Ask any provider for the quote split three ways — build, translation and proofreading, monthly care — and who checks the Dutch or French. Vague answers predict a half-translated site.",
      },
      {
        type: "heading",
        text: "How to tell whether the second language is earning",
      },
      {
        type: "paragraph",
        text: "Judge it by enquiries, not by how complete the site looks. Search Console shows which language pages bring visits and for which searches; your inbox and call log show whether those visits turn into work. Give it a few months, because new language pages need time to be indexed and to accumulate the reviews and links that help them. If Dutch pages bring visitors but no calls, check form routing, reply speed and tap-to-call first. If a language brings nothing at all after a fair trial, keep the core pages and stop translating everything else — two well-kept languages beat three neglected ones every time. Not sure whether your business needs one language or two? [Talk to Novalix](/contact/), tell us where your customers are and which languages you can answer in, and we will say plainly what we would build first — including when the honest answer is one language, done well.",
      },
    ],
  },
  {
    slug: "local-seo-for-small-business-australia",
    title: "Local SEO for Australian Small Businesses, Explained",
    description:
      "Local SEO for small business in Australia: the free Google profile and review work you own, the website work worth paying for, and what nobody can sell you.",
    category: "Australia",
    date: "2026-12-28",
    readTime: "7 min read",
    body: [
      {
        type: "paragraph",
        text: "A customer two suburbs away searches for what you do, and Google shows a map with three businesses on it. If yours is not one of them, that job usually goes to whoever is. Local SEO for small business in Australia is mostly about earning a place in that map and the results under it. The honest starting point is that much of the work is free and only you can do it, while the website underneath is where paying someone can help.",
      },
      {
        type: "heading",
        text: "How Google chooses which local businesses to show",
      },
      {
        type: "paragraph",
        text: "Google says local results rest mainly on relevance, distance and prominence. Relevance is how well your profile matches the search. Distance is how far you are from the person searching, which is why you can appear for someone in your street and vanish across town. Prominence is how well known you are, including your reviews and the sites that link to you. You control the first, build the third slowly, and the second is simply where you are. Google also says there is no way to request or pay for a better local ranking. Anyone selling a guaranteed spot in the map is selling something Google says does not exist.",
      },
      {
        type: "heading",
        text: "Your Google Business Profile is the main job, and it is free",
      },
      {
        type: "paragraph",
        text: "The map results come from Google Business Profiles, so claim yours, verify it, and keep it in an account your business controls. Use your real name, the one on your signs and invoices. Adding services or suburbs to the name to catch searches breaks Google's rules and is a common reason profiles get suspended. Choose the most specific main category that fits, a plumber rather than a contractor, then list each service in words customers would type. If customers visit you, show the address. If you travel to them, hide the home address and set a service area covering only places you would genuinely take a job in. A PO box or unstaffed virtual office does not count as a location. Keep hours right, including public holidays, and add real photos of the shopfront, the ute, the team and finished work.",
      },
      {
        type: "heading",
        text: "Your website has to back the profile up",
      },
      {
        type: "paragraph",
        text: "Google cross-checks your profile against your website, and so do customers deciding who to ring. Your name, phone number and service areas should read the same in both places, and again on any directory listing. Give each main service its own page rather than one long list, because a page about the exact job someone searched for can answer their questions and carry your suburb and service in its title. A contact page with your address as readable text, a tap-to-call number on mobile, and local business structured data telling Google your hours and location all help the two halves agree. Our [Australian small-business web design](/au/en/small-business-web-design/) page shows that side. Still choosing who builds it? Our guide to [choosing a web design company for an Australian business](/insights/how-to-choose-a-web-design-company-australian-small-business/) works through the checks.",
      },
      {
        type: "heading",
        text: "Reviews: ask every customer, the same way",
      },
      {
        type: "paragraph",
        text: "Google says more reviews and positive ratings can help local ranking, and they certainly help the next customer choose. Businesses that collect them are not luckier. They ask as a normal part of finishing a job, usually with the review link or QR code Google provides, sent while the work is still fresh. Ask every customer in the same words. A discount for a review, asking only customers you know are happy, or telling people what to write all break Google's rules, and steered reviews are an ACCC problem too, not just a Google one. Reply to unhappy reviews calmly, without sharing anything private.",
      },
      {
        type: "heading",
        text: "Suburb pages and directories, without the spam",
      },
      {
        type: "paragraph",
        text: "Two tactics get oversold. The first is a page for every suburb, copied with only the name swapped. Google's spam policies treat near-identical pages made to catch similar searches as doorway abuse, so one strong service page beats thirty thin suburb pages. Write one only when you have something specific to say: jobs done there, photos from that street, a review from a customer nearby. The second is directory listings by the dozen. A few accurate ones, Yellow Pages, True Local, your industry association, with your ABN where asked and details written identically, beat fifty forgotten listings carrying an old phone number.",
      },
      {
        type: "heading",
        text: "What is free, what is worth paying for, and when to skip it",
      },
      {
        type: "paragraph",
        text: "Be clear about the split before you sign anything. The profile, photos, review habit and directory details are owner jobs. They cost nothing, and no agency can do the asking for you. Paying makes sense for the website underneath: service pages written around real searches, structured data, a fast mobile site, details matching your profile everywhere. Our published Business Growth website starts at $699, billed in USD, with an SEO-ready page structure included; the breakdown is on our [pricing](/pricing/) page. We are a remote team with no Australian office, and no Google Business Profile of our own, because online-only businesses are not eligible for one. That is why we will not create one for you at an address that is not yours. And sometimes skip local work altogether: if you sell online Australia-wide and nobody searches by place, your money belongs in product pages, not a map listing.",
      },
      {
        type: "heading",
        text: "How to tell if it is working",
      },
      {
        type: "paragraph",
        text: "Do not judge this by searching for yourself from your own desk. Distance means your position changes street by street, so that search tells you almost nothing. Watch what people do instead. Your profile's performance report shows calls, direction requests and website clicks, Search Console shows which searches lead to your site, and asking new customers how they found you, then writing it down, beats both for plain usefulness. Give changes six to eight weeks before judging them. Want the website half done properly while you run the profile and reviews yourself? [Talk to Novalix](/contact/), tell us what you do and where your customers are, and we will say what we would build, what it costs in full, and which parts to keep doing for free.",
      },
    ],
  },
  {
    slug: "ecommerce-website-cost-uae",
    title: "Ecommerce Website Cost in the UAE for Small Businesses",
    description:
      "Ecommerce website cost in the UAE: Dubai starter stores from AED 4,500, professional builds AED 12,000+, plus the platform, gateway and COD fees.",
    category: "UAE",
    date: "2026-12-27",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "If you sell through Instagram and WhatsApp in Sharjah, Ajman or Dubai, you already know the ceiling. Orders arrive while you sleep, sizes get confirmed twice, and somebody has to type every address into a courier form by hand. An online store fixes that, but only if the numbers work. Ecommerce website cost in the UAE is really two costs wearing one coat: what you pay to build the store, and what every order costs you afterwards. Most quotes only mention the first. This guide separates the two, using prices Dubai agencies actually publish, so you can judge whether a store earns its keep for a business your size. Our [web design for Sharjah](/ae/en/web-design-sharjah/) page covers the local side; here we follow the money.",
      },
      {
        type: "heading",
        text: "Ecommerce website cost in Dubai and the UAE, by level",
      },
      {
        type: "paragraph",
        text: "Published packages spread wider than most owners expect. At the budget end, some Dubai providers list starter Shopify or WooCommerce packages around AED 1,599 to AED 3,199. A step up, one Dubai studio publishes a starter store at AED 4,500 for up to 50 products, with a UAE payment gateway, instalment options and courier rates included, and a growth tier at AED 7,900 that adds a custom theme, Arabic and up to 500 products. Then the picture changes. A December 2026 survey of Dubai agencies puts a professionally built Shopify or WooCommerce store at AED 12,000 to AED 30,000, and custom builds tied into stock, POS or accounting systems at AED 35,000 and well beyond. None of these figures is a lie. They describe different amounts of work: how many products, who writes the descriptions, whether Arabic is a real second storefront or a translate button, and what the store must connect to. Ecommerce website cost in Dubai moves with those answers, not with your postcode, which is why the same bands apply in Sharjah.",
      },
      {
        type: "heading",
        text: "Where our own price sits, and why",
      },
      {
        type: "paragraph",
        text: "Our published Ecommerce Store package starts at AED 3,302 (from $899, billed in USD), which is below those Dubai starter packages. That deserves an explanation rather than a shrug. We are a remote team without a Sharjah or Dubai office to fund, and the starting scope is defined: Shopify or custom setup, product and collection structure, mobile shopping design, shipping and policy pages, payment or cash-on-delivery configuration, WhatsApp order support and basic ecommerce SEO, with 30 days of support after launch. It is a proper small store, not a AED 12,000 custom build at a discount. A large catalogue, a full Arabic storefront or stock and accounting integrations move the price up, and we confirm the exact total in writing before work starts. The full breakdown sits on our [pricing](/pricing/) page, and our [Shopify and ecommerce](/services/shopify-ecommerce/) service explains the build itself.",
      },
      {
        type: "heading",
        text: "The running costs nobody puts in the quote",
      },
      {
        type: "paragraph",
        text: "Build price is the cheque you write once. These are the ones that follow you home:",
      },
      {
        type: "list",
        items: [
          "Platform: Shopify Basic is listed at US$29 a month billed yearly, or US$39 month to month, in Shopify's US pricing, so check what your UAE billing shows before you budget. WooCommerce has no platform fee but needs paid hosting and upkeep.",
          "Card fees: UAE payment gateways typically charge about 2.5% to 3.5% per transaction plus a small fixed amount. Stripe's UAE rate, for example, is 2.9% plus AED 1 on local cards. On Shopify, a third-party gateway can add Shopify's own transaction fee on top.",
          "Cash on delivery: still how a large share of UAE customers prefer to pay, especially first-time buyers. Your courier collects it and typically charges AED 5 to 15 per order for doing so, and the cash reaches you days later, not instantly.",
          "Instalments: Tabby and Tamara are widely expected here. You are paid up front, but the merchant fee is quoted per business, so get it in writing before pricing your products.",
          "Care: product updates, banners, discount setup and small fixes. Our Ecommerce Care plan is $99 a month; whoever you use, budget something rather than assuming launch day is the end.",
        ],
      },
      {
        type: "paragraph",
        text: "Put a face on it. On a AED 200 order paid by local card at 2.9% plus AED 1, the gateway takes AED 6.80. The same order paid cash on delivery might cost you AED 10 in courier collection fees. Neither figure should frighten you. Both belong in your product margins before you launch, not as a surprise in month two.",
      },
      {
        type: "heading",
        text: "UAE checkout details that decide whether it works",
      },
      {
        type: "paragraph",
        text: "A store that cannot take a local card properly is a brochure with a cart. Gateways such as Telr, PayTabs, Stripe and Network International operate in the UAE, and onboarding generally needs your trade licence and a UAE business bank account, so start that paperwork before the design is finished, not after. Delivery needs the same local thinking: rates and cut-off times differ between Dubai, Sharjah, Abu Dhabi and the northern emirates, and a single flat fee quietly eats margin on far-away orders. Then there is VAT. Once your taxable turnover passes AED 375,000 a year you must register and charge 5% on UAE sales, so the store should be set up to handle that cleanly from day one, even if you are below the threshold today. If you are still weighing platforms, our comparison of [Shopify versus custom ecommerce](/insights/shopify-vs-custom-ecommerce-whats-right-for-your-business/) works through that choice, and the earlier guide to [website cost in Sharjah and the UAE](/insights/website-cost-sharjah-uae/) covers non-store websites.",
      },
      {
        type: "heading",
        text: "So, does a store pay for a business your size?",
      },
      {
        type: "paragraph",
        text: "Sometimes the honest answer is not yet. If you sell a handful of orders a week to people who already know you, WhatsApp and a tidy spreadsheet may serve you better than a store you must feed with product photos and updates. The maths flips when manual order-taking starts costing sales: messages answered late, stock promised twice, customers who wanted to pay by card at midnight and bought elsewhere instead. At that point a modest store, even a starter one, usually pays for itself in recovered orders and hours. What rarely pays is jumping straight to a five-figure custom build before you know which products actually sell online. Start at the level your order volume justifies. Grow into the expensive version with evidence, not hope.",
      },
      {
        type: "paragraph",
        text: "Before you sign any quote, ask four things. What exactly is included, product count and all? Who owns the domain, store account and gateway account? Which fees sit outside the quote, platform, card, courier and instalments included? And what happens after launch, at what monthly cost? A provider who answers those plainly is probably safe. One who promises you the top spot on Google is not, because nobody honest can deliver that. If you want that same plain answer for your own products, [talk to Novalix](/contact/) and tell us what you sell and how orders reach you today. We will tell you which level fits, what it costs in full, and whether waiting is the smarter move.",
      },
    ],
  },
  {
    slug: "how-to-keep-track-of-inventory-small-business",
    title: "How to Keep Track of Inventory for a Small Business",
    description:
      "How to keep track of inventory for a small business: when a spreadsheet still works, the signs it is lying to you, and when software earns its cost.",
    category: "Business Automation",
    date: "2026-12-24",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "Picture a clothing shop that sells from the counter and takes orders on Instagram. A customer pays for the last medium in black, the owner means to update the spreadsheet after closing, and by morning two more people have ordered the same shirt. Nobody stole anything. The stock number simply stopped being true, and now there are refunds to process and apologies to write. Learning how to keep track of inventory for a small business is mostly about preventing that morning. The honest answer is not always new software. Sometimes a tightened spreadsheet is exactly right, sometimes an off-the-shelf tool is the sensible buy, and only sometimes does a business need something built around its own way of working. This guide helps you tell which situation you are in.",
      },
      {
        type: "heading",
        text: "How to keep track of inventory when a spreadsheet is still enough",
      },
      {
        type: "paragraph",
        text: "Most stock guides put the comfortable spreadsheet zone at roughly 50 to 100 product variants, and that word variants matters: a shirt in four sizes and three colours is twelve lines, not one. Treat the number as a rule of thumb rather than a law. What really decides it is how stock moves. If you sell through one channel, one careful person updates the file at a set time each day, and deliveries arrive in a predictable rhythm, a spreadsheet can stay accurate for a long time. Plenty of profitable shops run exactly like that. Do not let anyone, including us, sell you a system to fix a problem you do not have yet.",
      },
      {
        type: "heading",
        text: "Make the spreadsheet harder to break first",
      },
      {
        type: "paragraph",
        text: "Before spending anything, spend an hour making the file you already have trustworthy. These four habits are the same ones any inventory system will later automate, so the work is never wasted:",
      },
      {
        type: "list",
        items: [
          "One row per variant, each with its own SKU code. If two products share a row, the count is fiction.",
          "Columns for quantity on hand, a reorder point, and the supplier. Highlight rows that fall below the reorder point so restocking starts before the shelf is empty, not after.",
          "A separate movements sheet. Every sale, delivery and adjustment becomes a new line instead of overwriting the old number, so you can always see what changed and when.",
          "A short weekly count of your fastest sellers against the actual shelf. Ten minutes of checking beats a full stocktake surprise at year end.",
        ],
      },
      {
        type: "paragraph",
        text: "If those habits hold and the numbers stay true, stop there. You have a working system, and it cost you an afternoon.",
      },
      {
        type: "heading",
        text: "The signs your spreadsheet has started lying",
      },
      {
        type: "paragraph",
        text: "Spreadsheets rarely fail all at once. They fail in small, expensive ways that repeat. You oversell something that was already gone. Two staff members edit copies of the file and nobody knows which version is real. Stock changes without anyone typing, because the till sold it, the online store sold it, or a batch of finished products consumed raw materials nobody subtracted. A second location or a market stall starts holding stock the main file never sees. One of these once is a bad week. Two of them regularly means the file is no longer describing your business, and every decision made from it, from reordering to advertising a product, is a guess wearing a number's clothes.",
      },
      {
        type: "heading",
        text: "What inventory software actually adds",
      },
      {
        type: "paragraph",
        text: "Good inventory management software for a small business does not add magic. It removes typing. A sale at the till or in your online store reduces stock everywhere at once, so the shirt cannot be sold three times. Reorder alerts fire before a bestseller runs out. Barcode scanning, often just a phone camera, replaces hand-typed counts during deliveries and stocktakes. And there is a history: who adjusted what, and when, which ends the argument about which spreadsheet was right. If you sell online, this customer-facing side matters most. A store that shows accurate availability takes orders you can actually fulfil, and that is worth more than any dashboard. Our guide to [Shopify versus custom ecommerce](/insights/shopify-vs-custom-ecommerce-whats-right-for-your-business/) covers the store side of that decision.",
      },
      {
        type: "heading",
        text: "Buy off the shelf, or build your own?",
      },
      {
        type: "paragraph",
        text: "For most small businesses, an off-the-shelf inventory tool is the right next step. It is ready today, the monthly cost is predictable, and standard features cover standard problems. Check two things before paying: that it connects to wherever you actually sell, and that you can export all your data out again. Your stock history should never be held hostage. A custom system earns its higher cost only when your process is genuinely unusual: multiple warehouses with transfers between them, production that turns materials into finished goods, bundles that must deduct every component, or staff who need scanning and approvals shaped around how your floor really works. That is the work our [inventory management](/services/inventory/) service covers, typically scoped over three to six weeks and quoted against your exact process rather than a fixed package. If you are unsure whether you need a system at all or just a better website, our explainer on [websites versus web applications](/insights/website-vs-web-application-small-business/) draws that line plainly.",
      },
      {
        type: "heading",
        text: "Switching without a chaotic weekend",
      },
      {
        type: "paragraph",
        text: "Whichever route you choose, the switch itself is where businesses stumble, and it is avoidable. Clean the product list first: one SKU per variant, dead products removed, names your staff actually recognise. Then do a real opening count, shelf by shelf, because importing wrong numbers into new software just makes the lies faster. Run the old spreadsheet alongside the new system for a week or two and compare the totals each evening. Boring, yes. But when the numbers match for several days in a row, you can retire the file with confidence instead of hope.",
      },
      {
        type: "paragraph",
        text: "Start where you are. Tighten the spreadsheet, watch for the warning signs, and only buy or build when stock truth is costing you sales. If you want a second pair of eyes on which stage your business is at, [talk to Novalix](/contact/) and describe how stock moves through your shop today. We will tell you plainly if a spreadsheet still serves you, and what a system would need to do if it does not.",
      },
    ],
  },
  {
    slug: "website-cost-sharjah-uae",
    title: "How Much Does a Website Cost in Sharjah and the UAE?",
    description:
      "Website cost in Sharjah and the UAE: AED 999 template offers, starter sites around AED 2,499, premium builds, and what each level really includes.",
    category: "UAE",
    date: "2026-12-23",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "For a small business in Sharjah, Ajman or anywhere in the UAE, the right question is not only what a website costs. It is what it brings back: calls, WhatsApp messages, quote requests and orders from customers who found you on Google. Website cost in Sharjah varies a lot because quotes rarely include the same things. You will see template offers around AED 999, starter business websites around AED 2,499, and premium custom builds reaching AED 10,000 or more. None of those numbers is automatically good or bad. What matters is whether the price covers what turns visitors into customers. That means pages, words, search setup and enquiry tools. This guide explains each level honestly, including our own published starting price, so you can judge any quote by the enquiries it should produce. Our [web design for Sharjah](/ae/en/web-design-sharjah/) page shows how we scope it.",
      },
      {
        type: "heading",
        text: "What you are actually paying for",
      },
      {
        type: "paragraph",
        text: "A website price is mostly people's time. It covers understanding your business and customers. It covers designing pages that work on a phone and writing clear words. It also covers fast loading and the basics that help Google index every page. Two quotes can describe the same five pages and still be completely different products. One may include copywriting, local search setup, WhatsApp buttons, a blog and launch checks. The other may be a template with your logo dropped in. Then you write everything yourself and hope customers find it. That is why comparing totals alone misleads. Compare what is included, item by item, and ask what each item does for enquiries.",
      },
      {
        type: "heading",
        text: "The three price levels you will see in the UAE",
      },
      {
        type: "paragraph",
        text: "At the bottom, budget template offers around AED 999 usually give a basic presence. Expect a few pages, a standard design and a contact form. That can be enough if you only need something to show people who already know you. It rarely includes the blog, service-area pages and search structure that bring free enquiries. Updates often cost extra or depend on the provider. In the middle, starter websites around AED 2,499 start being built around winning customers. They add custom service pages, mobile-first design, clear calls to action and basic SEO. At the top, premium builds around AED 10,000 and above add more. That can mean custom design, an online store, booking features, Arabic and English versions, or tool integrations. The right level depends on how customers buy from you, not on how impressive the homepage looks.",
      },
      {
        type: "heading",
        text: "What a website that brings enquiries includes",
      },
      {
        type: "paragraph",
        text: "Whichever level you choose, check that the essentials for enquiries are in writing before you sign. A cheap site missing these is expensive in customers it never brings. A fairly priced site that includes them can pay for itself in steady enquiries. The same thinking applies in other markets, which is why our guide to [website design cost in Saudi Arabia](/insights/website-design-cost-saudi-arabia/) breaks quotes down the same way.",
      },
      {
        type: "list",
        items: [
          "Pages for each main service and area you serve, written around what customers search for, not only your company history.",
          "Mobile-first design with tap-to-call and WhatsApp buttons, since most local customers will meet you on a phone.",
          "Search foundations: page titles and descriptions, clean page addresses, a sitemap and fast loading, so Google can index every page.",
          "Trust basics: real photos where possible, clear contact details, opening hours and reviews or proof you can stand behind.",
          "A blog or insights structure, so useful articles can keep bringing search visitors long after launch day.",
          "Ownership in your name: domain, content and website access registered to your business, not held by the provider.",
          "Launch checks and a clear answer on who updates the site afterwards, how fast, and at what cost.",
        ],
      },
      {
        type: "heading",
        text: "Costs people forget to budget for",
      },
      {
        type: "paragraph",
        text: "The build price is not the whole cost of owning a website. Budget for your domain each year, hosting, and care. Care means updates, security checks, backups and small changes as your business changes. Some providers bundle these into a monthly fee, others bill them separately, and some leave them entirely to you without saying so. Ask about each one before comparing quotes. Also ask about language. If customers search in Arabic and English, a proper second version costs more than a translation button. But it opens the door to customers a single-language site quietly loses. Our [Arabic web design for Sharjah](/ae/ar/web-design-sharjah/) page explains that side, and a [custom website](/services/custom-websites/) can be scoped in one language first and extended later if budget is tight.",
      },
      {
        type: "heading",
        text: "How to compare quotes fairly",
      },
      {
        type: "paragraph",
        text: "Put every quote side by side and line up the same items. Check pages, who writes the words, custom or template design, and search setup. Check the blog, forms, WhatsApp, Arabic version, handover and support. Then ask each provider one direct question: how will customers find this website, and what will make them enquire? Be careful with anyone who guarantees a number-one ranking on Google, because nobody honest can promise that. What a good provider can promise is solid foundations, clear writing and a site built so customers can act quickly. Our own published prices are on our [pricing](/pricing/) page. A Business Growth website starts at AED 2,567 (from $699, billed in USD). An ecommerce store starts at AED 3,302 ($899). The exact total is confirmed in writing before work starts. We sit in that credible middle on purpose: not a template with the essentials missing, and not premium pricing for features a small business does not need yet.",
      },
      {
        type: "paragraph",
        text: "Choose the level that matches how your customers actually buy. Pick a simple presence if referrals fill your diary. Pick an enquiry-building website if you want Google to bring new customers. Pick premium only when sales, bookings or two languages justify it. [Talk to Novalix](/contact/) about your business and your customers, and we will tell you plainly which level fits, what it includes, and what you can safely skip.",
      },
    ],
  },
  {
    slug: "how-to-choose-a-web-design-company-australian-small-business",
    title: "How to Choose a Web Design Company for an Australian Business",
    description:
      "How to choose a web design company in Australia that wins you enquiries — portfolio, process, ownership, SEO basics and the questions to ask before you sign.",
    category: "Australia",
    date: "2026-12-22",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "The right web design company does not just give your Australian small business a nicer-looking website. It gives you a website that turns local searches into phone calls, quote requests and bookings — and keeps doing it after launch day. The wrong one leaves you with a pretty page nobody finds, or a site you cannot update without paying for every small change. Choosing well is less about who has the flashiest portfolio and more about who asks the right questions about your customers. This guide walks through what to check before you sign anything, so the website you pay for actually earns its keep. Our [small business web design for Australia](/au/en/small-business-web-design/) page shows how we approach it.",
      },
      {
        type: "heading",
        text: "Start with your customers, not with design",
      },
      {
        type: "paragraph",
        text: "Before comparing companies, write down what a good website must do for your business. Which services bring the most profit? Which suburbs or cities do your customers come from? Do they call, book online, request a quote or buy? A good web design company will ask exactly these questions before talking about colours and layouts, because the answers decide the pages, the wording and the calls to action. If a company jumps straight to showing templates without asking who your customers are, that tells you the site will be built around a template, not around your enquiries. Benefit first is not a slogan; it is the order the work should happen in.",
      },
      {
        type: "heading",
        text: "Check the portfolio like a customer would",
      },
      {
        type: "paragraph",
        text: "Open the websites in a company's portfolio on your phone, the way your customers will. Does each site load quickly? Can you find the phone number or enquiry button without hunting? Do the pages explain clearly what the business offers and where, or is it all vague slogans? Look for businesses similar in size to yours, not only big brands, and check whether the work looks current or years old. Then ask what each project was meant to achieve and how it performed. A company that can talk about enquiries, bookings and search visibility — not just screenshots — is thinking about your return, not only its gallery. You can see that thinking in our own [projects](/projects/).",
      },
      {
        type: "heading",
        text: "Ask how customers will find the site",
      },
      {
        type: "paragraph",
        text: "A website nobody finds is an online brochure in a locked drawer. Ask every company how search is handled from the start: page titles and descriptions written for the services and areas you serve, clean page addresses, fast loading on mobile, and a sitemap so Google can index every page. Ask how your Google Business Profile will line up with the site, since local customers often find you there first. Be careful with anyone who guarantees a number-one ranking — nobody honest can promise that. What a good company can promise is solid foundations: a site built so Google can understand it and customers can act on it. The warning signs in [five signs your website is costing you customers](/insights/five-signs-your-website-is-costing-you-customers/) show what happens when those foundations are skipped.",
      },
      {
        type: "list",
        items: [
          "Portfolio: live sites you can open on your phone, for businesses like yours, with results they can explain.",
          "Process: who writes the words, who provides photos, how many design revisions, and what happens at each step.",
          "Ownership: the domain, the website files and the content registered in your name, not held hostage.",
          "SEO basics: titles, descriptions, sitemap, mobile speed and Google Business Profile alignment included from day one.",
          "Support: who you contact after launch, how updates and small changes are handled, and what that costs.",
          "Pricing in writing: what is included, what is extra, and no surprise fees for essentials like contact forms.",
        ],
      },
      {
        type: "heading",
        text: "Ownership and support decide the long term",
      },
      {
        type: "paragraph",
        text: "Two questions protect you for years. First, who owns what? Your domain name should be registered to your business, and you should be able to take your website content with you if you ever change providers. Second, what happens after launch? Businesses change — new services, new staff, new prices — and a website that is hard to update slowly turns into wrong information that costs enquiries. Ask whether you can edit simple things yourself, how training or handover works, and how quickly small changes get done. A [custom website](/services/custom-websites/) built around your business, with clear ownership, avoids the trap of renting your own online presence back month after month.",
      },
      {
        type: "heading",
        text: "Compare quotes on what is included, not just the total",
      },
      {
        type: "paragraph",
        text: "Quotes for the same business can differ wildly because they rarely include the same things. One may cover copywriting, local SEO setup, contact forms and training; another may be design only, with every essential billed later. Line the quotes up item by item: pages, words, images, forms, search setup, launch checks and after-launch support. The cheapest quote is only cheap if it includes what brings enquiries; the most expensive is only worth it if you can see what the extra money buys. Our [pricing](/pricing/) page explains how we scope projects, so you can judge any quote — ours included — against the enquiries it should produce.",
      },
      {
        type: "paragraph",
        text: "Choose the company that talks about your customers before its own designs, shows live work you can test on your phone, builds search foundations in from the start, and puts ownership and support in writing. That combination is what turns a website from an expense into a steady source of enquiries. [Talk to Novalix](/contact/) about your business and your customers, and we will tell you plainly what your website should include — and what you can skip.",
      },
    ],
  },
  {
    slug: "building-arabic-english-website-saudi-market",
    title: "Building an Arabic and English Website for the Saudi Market",
    description:
      "How a bilingual Arabic and English website wins more enquiries in Saudi Arabia — RTL design, Arabic SEO, native copy and the details that build trust.",
    category: "Saudi Arabia",
    date: "2026-12-21",
    readTime: "7 min read",
    body: [
      {
        type: "paragraph",
        text: "A customer in Riyadh searches in Arabic. A procurement manager or overseas partner checks the same business in English. If your website speaks only one language well, the other visitor rarely complains. They simply leave and enquire with a competitor who made it easy. That is the real case for a bilingual website in Saudi Arabia: removing the language barrier between a ready customer and your phone, WhatsApp or enquiry form. Done as an afterthought — a translation button bolted onto an English site — it can quietly damage trust in both languages. This guide explains what doing it properly involves.",
      },
      {
        type: "heading",
        text: "Why two languages win more enquiries",
      },
      {
        type: "paragraph",
        text: "People buy more confidently in the language they think in. A Saudi customer reading clear Arabic about your services, prices and process can decide quickly and contact you without effort. An English-speaking visitor — a partner, a supplier, a resident who prefers English — needs the same confidence from the English version. A bilingual site also widens how customers find you: Arabic pages can appear for Arabic searches and English pages for English ones, so one website covers two sets of searches instead of one. For businesses serving local and international clients, that is the difference between being considered and being skipped. Our [web design for Saudi Arabia](/sa/en/web-design-saudi-arabia/) page explains how we approach this market.",
      },
      {
        type: "heading",
        text: "Arabic is not just English flipped around",
      },
      {
        type: "paragraph",
        text: "Arabic reads right to left, and a good Arabic page is designed that way from the start — not mirrored as a final step. Navigation, headings, lists, forms and buttons should flow naturally for an Arabic reader, with a font that renders Arabic cleanly at every size. Details English-only thinking misses can make a page feel broken: phone numbers displaying in the wrong order, prices sitting awkwardly inside Arabic sentences, form labels on the wrong side. None is hard to get right when the site is built bilingual from day one; all are painful to retrofit. Language belongs in the first design conversation, not the last week before launch — the same reason a [custom website](/services/custom-websites/) planned around your customers beats a template translated at the end.",
      },
      {
        type: "list",
        items: [
          "Full right-to-left layout for Arabic pages — menus, forms, buttons and reading flow, not just translated text.",
          "An Arabic font chosen for readability on phones, tested at real sizes, not assumed.",
          "Phone numbers, dates, prices and addresses checked inside Arabic sentences so nothing displays backwards.",
          "A clear language switcher on every page that takes the visitor to the same page in the other language.",
          "Contact options — call, WhatsApp, form — working identically in both versions, in the visitor's language.",
        ],
      },
      {
        type: "heading",
        text: "Write each version for its reader",
      },
      {
        type: "paragraph",
        text: "Machine-translated copy is easy to spot, and it tells a Saudi customer something unflattering: this business did not think I was worth writing for. Arabic pages should be written or reviewed by someone who writes business Arabic naturally, using the terms your customers actually use for your services. The English version deserves the same care, because it often carries your credibility with partners and larger clients. The two versions need not be word-for-word identical; they must answer the same questions — what you offer, who it is for, why trust you, how to start — as each audience naturally asks them, especially in headlines and calls to action.",
      },
      {
        type: "heading",
        text: "Arabic SEO: make both versions findable",
      },
      {
        type: "paragraph",
        text: "A bilingual site only wins searches if Google can see both versions. Each language needs its own real, indexable pages with their own web addresses. An Arabic section and an English section work. A language toggle that swaps text on one page does not. Toggle-only translation is invisible to search engines: Google indexes one language and the other effectively does not exist. Each version needs its own page titles and descriptions, written for searches in that language. The versions should also be linked in the code (hreflang signals), so Google shows the right language to the right searcher. Add both versions to your sitemap and keep your Google Business Profile consistent, so the pages reinforce one business instead of competing as duplicates. If you sell online, the same applies to product pages — see [Shopify vs. custom ecommerce](/insights/shopify-vs-custom-ecommerce-whats-right-for-your-business/).",
      },
      {
        type: "heading",
        text: "The practical details that decide enquiries",
      },
      {
        type: "paragraph",
        text: "Once a visitor trusts the language, small practical things decide whether they enquire. Can they tap to call or message on WhatsApp without hunting? Does the enquiry form ask its questions in their language, and does the confirmation reply match? Is your location shown with a map and written address they can act on? On a phone, does the Arabic layout stay clean, and does the page load fast? A slow page loses the customer before language can help — the lesson of [five signs your website is costing you customers](/insights/five-signs-your-website-is-costing-you-customers/).",
      },
      {
        type: "heading",
        text: "Launch sensibly, without doubling the work",
      },
      {
        type: "paragraph",
        text: "Bilingual does not have to mean everything twice on day one. A sensible launch covers your core pages properly in both languages — home, services, about and contact — on one shared design, so both versions look and behave like the same business. Longer content can start in the language your customers read most and be adapted later. What you should not cut is the structure: separate addresses per language, right-to-left design and native-quality core copy are far cheaper to build in than to fix later. Our [pricing](/pricing/) explains how projects like this are scoped, so you can judge the cost against the enquiries a second language opens up.",
      },
      {
        type: "paragraph",
        text: "If your Saudi customers read Arabic and your partners or premium clients check you in English, a website that serves both properly is not a luxury — it is how you stop losing enquiries you never even see. [Talk to Novalix](/contact/) about who your customers are and which language they search in, and we will tell you plainly what it should include, and what can wait.",
      },
    ],
  },
  {
    slug: "website-design-cost-saudi-arabia",
    title: "Website Design Cost in Saudi Arabia: What Small Businesses Should Budget",
    description:
      "What a business website costs in Saudi Arabia — the factors that move the price, Arabic and English considerations, ongoing costs and how to compare quotes.",
    category: "Saudi Arabia",
    date: "2026-12-21",
    readTime: "8 min read",
    body: [
      {
        type: "paragraph",
        text: 'If you run a small business in Saudi Arabia, the honest answer to "what does a website cost?" is that the price follows the job you need the website to do. A site that simply proves you exist is one budget. A site that wins enquiries in Arabic and English, takes bookings or orders, and keeps working while you serve customers is another. Judging by the headline figure alone is how businesses end up with a cheap website that brings no enquiries, or an expensive one full of features nobody uses. This guide explains what actually drives the cost, what to budget beyond launch day, and how to compare quotes fairly — including our own starting prices, so you can see exactly where Novalix sits. Our [web design for Saudi Arabia](/sa/en/web-design-saudi-arabia/) page shows how we approach this market.',
      },
      {
        type: "heading",
        text: "Start with the outcome, then the budget",
      },
      {
        type: "paragraph",
        text: "Before asking for prices, write down what a good month from your website looks like: more calls, more WhatsApp enquiries, quote requests, bookings or online orders. That answer decides the pages, the languages and the features worth paying for. A clinic, a contractor and an online store in the same city should not buy the same website. Once the outcome is clear, every quote can be judged the same way: does this spending move a ready customer closer to contacting or buying from you? Anything that does not — decorative effects, pages nobody reads, tools your team will never open — is cost without return, whatever the total says.",
      },
      {
        type: "heading",
        text: "What Novalix charges, as a reference point",
      },
      {
        type: "paragraph",
        text: 'Providers in and for the Saudi market price very differently, and we will not pretend one number describes the whole market. What we can state plainly is our own pricing. At Novalix, a Business Growth website — up to ten custom pages, enquiry forms, WhatsApp and email integration, SEO-ready structure and speed work — starts from $699. An Ecommerce Store, with product and collection structure, mobile shopping, checkout and payment or cash-on-delivery setup, starts from $899. AI Lead Automation, for businesses drowning in repeated enquiries, starts from $499. Larger or unusual requirements are quoted individually after we understand the scope. "Starts from" means exactly that: your final quote depends on pages, languages, content and integrations, and it is confirmed in writing before work begins. Our [pricing](/pricing/) page lists what each package includes, so you can compare any quote — ours included — item by item.',
      },
      {
        type: "heading",
        text: "The factors that move the price",
      },
      {
        type: "paragraph",
        text: "Most quotes differ because they include different things, not because one provider is simply cheaper. Pages are the obvious driver: a focused site covering home, services, about and contact costs less than separate pages for every service and city you serve — though those extra pages are often exactly what helps customers find you. Design matters too. A template adapted to your business is usually the cheapest route, a custom design shaped around how your customers buy costs more and usually converts better, and heavy templates can be slow enough to lose the customers they were meant to win. Content is the hidden one: if you supply finished words and photos, the build is faster and cheaper; if the provider writes your copy, sources images and structures your services, you are paying for that thinking as well as the pages.",
      },
      {
        type: "list",
        items: [
          "Pages and structure: core pages only, or a page per service and area so each can be found in search.",
          "Languages: Arabic only, English only, or a proper bilingual build with right-to-left design.",
          "Selling and booking: enquiry forms only, or payments, cash on delivery, bookings and order notifications.",
          "Content: your finished words and photos, or copywriting and image work included in the quote.",
          "Integrations: WhatsApp, email, maps, analytics, a customer database or inventory tools connected for you.",
          "After launch: hosting, updates, backups, small changes and support — included, or billed later.",
        ],
      },
      {
        type: "heading",
        text: "Arabic and English: budget for two real versions",
      },
      {
        type: "paragraph",
        text: "For many Saudi businesses the biggest cost decision is language. Customers often search and decide in Arabic, while partners, suppliers and some premium clients check you in English. Serving both properly means more than a translation button: Arabic pages need a genuine right-to-left layout, a readable Arabic font, native-quality copy, and their own web addresses so Google can index each language separately. That is real additional work, and a quote that includes it will rightly cost more than a single-language site — but it also opens a second set of searches and a second audience for the same business. The cheaper shortcut, machine-translated text swapped onto one page, is invisible to search engines and easy for customers to spot. We explain the full picture in [building an Arabic and English website for the Saudi market](/insights/building-arabic-english-website-saudi-market/). If budget is tight, launch your core pages properly in both languages and add longer content later; cutting the bilingual structure itself is the expensive mistake, because retrofitting it costs more than building it in.",
      },
      {
        type: "heading",
        text: "The costs after launch day",
      },
      {
        type: "paragraph",
        text: "The build price is only part of the budget. Every website also needs a domain name, hosting, security updates, backups and occasional small changes as your services, prices or opening hours evolve. Some quotes bundle these in; others leave them out and the bill arrives later. Neither approach is dishonest, but you cannot compare two quotes until both cover the same things. At Novalix, Website Care is $59 a month and Ecommerce Care is $99 a month, covering backups, security checks, form testing and minor changes or product updates. Whatever provider you choose, ask the same questions: what exactly is included, what will I pay every month or year after launch, who owns the domain and the website if we part ways, and how quickly can small changes be made? Clear answers are a good sign at any price; vague ones are a warning, whatever the headline figure. The same thinking applies in other markets, as we covered in [how much a small business website costs in Belgium](/insights/how-much-does-a-small-business-website-cost-in-belgium/).",
      },
      {
        type: "heading",
        text: "How long it takes, and why that affects cost",
      },
      {
        type: "paragraph",
        text: "Timeline and budget are linked. A focused business website, with content ready and decisions made quickly, is usually measured in weeks rather than months. A bilingual build, an online store with a large catalogue, or custom features such as bookings and customer accounts take longer because there is simply more to design, write, test and connect. The most common cause of delay is not the building — it is waiting for words, photos, prices and approvals. You can protect both your schedule and your budget by preparing your service list, prices and photos before the project starts, and by asking the provider to agree the scope, the milestones and the launch target in writing. A provider who will not commit to a written scope is asking you to fund an open-ended project.",
      },
      {
        type: "heading",
        text: "Judge the price by the enquiries it should produce",
      },
      {
        type: "paragraph",
        text: 'A website is not a poster; it is a member of staff that works every hour. The right question is not "which quote is cheapest?" but "which website is most likely to bring enquiries worth more than it costs?" That means fast loading on phones, clear Arabic and English where your customers need them, obvious call and WhatsApp options on every page, and search foundations — page titles, descriptions, a sitemap — built in from day one. No honest provider can guarantee a number-one ranking on Google, and you should be careful with anyone who does. What a good provider can promise is a site built so customers can find it, understand it and act on it, with the scope and price agreed before work starts. A [custom website](/services/custom-websites/) planned around your customers is how that happens; if you sell products, our [Shopify and e-commerce service](/services/shopify-ecommerce/) covers the store side.',
      },
      {
        type: "paragraph",
        text: "Budget for the outcome first: the pages, languages and features that turn Saudi searches into calls, messages and orders, plus the care that keeps the site accurate after launch. Compare quotes item by item, insist on written scope and ownership, and be suspicious of any price that seems too low to include the essentials — the missing items usually reappear as later bills or lost enquiries. [Talk to Novalix](/contact/) about your business, your customers and the languages they search in, and we will tell you plainly what your website should include, what it should cost, and what you can safely skip.",
      },
    ],
  },
  {
    slug: "website-vs-web-application-small-business",
    title: "Website vs. Web Application: Does Your Small Business Need One?",
    description:
      "The real difference between a website and a web application, the signs your business has outgrown a brochure site, and how to decide without overpaying.",
    category: "Web Apps",
    date: "2026-12-20",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "Most small businesses start with a website, and for a while that is exactly right: it tells customers what you do, where you are, and how to reach you, and it turns Google searches into phone calls and enquiries. Then one day the business starts asking for more. Customers want to book, check an order, or log in. Staff are copying details between spreadsheets, inboxes and notebooks. That is usually the moment the question appears: do we need a web application, or is a better website enough? The honest answer depends on what the tool has to do for your customers and your team — not on which option sounds more impressive. This guide explains the difference in plain terms and the signs that tell you which side of the line your business is on.",
      },
      {
        type: "heading",
        text: "The difference: reading versus doing",
      },
      {
        type: "paragraph",
        text: "A website is mainly for reading. Visitors look at pages — services, prices, photos, opening hours — and then contact you. Everyone sees roughly the same content, and nothing much changes when they leave. A web application is for doing. People log in, enter information, and get something back that is specific to them: a booking confirmed, an invoice paid, stock levels updated, a job assigned to a team member. Online banking, booking systems and customer portals are web applications. A useful test: if two customers using it at the same time would see different information and change records behind the scenes, you are talking about an application, not a website. Our [web apps service](/services/web-apps/) builds that second kind of tool; a [custom website](/services/custom-websites/) covers the first.",
      },
      {
        type: "heading",
        text: "Signs your business has outgrown a plain website",
      },
      {
        type: "paragraph",
        text: "You rarely need an application because of fashion; you need one because manual work is starting to cost you customers or hours. The clearest signs are practical ones. Enquiries arrive by email and phone, and someone retypes them into a spreadsheet before anything happens. Customers call just to ask where their order or appointment stands, because there is nowhere for them to check. Stock, bookings or job lists live in one person's notebook or inbox, so nobody else can answer a simple question. Quotes and invoices are rebuilt from scratch every time, with the same details typed again and again. Each of these is a small leak: slower replies, mistakes, and customers who quietly choose the competitor who answered first. A web application plugs those leaks by letting customers and staff work with the same live information.",
      },
      {
        type: "list",
        items: [
          "Customers repeatedly ask for status updates you could let them check themselves.",
          "Staff copy the same details between email, spreadsheets and paper more than once.",
          "Bookings, stock or job information sits with one person, and work stalls when they are away.",
          "You need different prices, documents or views for different customers or team members.",
          "A process that worked at ten orders a week is breaking at fifty — growth, not technology, is the trigger.",
        ],
      },
      {
        type: "heading",
        text: "When a website is still the right answer",
      },
      {
        type: "paragraph",
        text: "Just as important: many businesses do not need an application yet, and building one too early wastes money that could win customers. If your goal is simply to be found on Google, explain your services clearly and make contacting you effortless, a fast, well-structured website does that job better and cheaper. A contact form, a booking request form, or a simple online shop may be all the interaction you need — we compared those store options in [Shopify vs. custom ecommerce](/insights/shopify-vs-custom-ecommerce-whats-right-for-your-business/). An application earns its cost when it removes repeated manual work or gives customers a self-service option they will actually use. If neither is true yet, invest in the website, your Google presence and your content first, and revisit the question when the manual work starts to hurt.",
      },
      {
        type: "heading",
        text: "Web application or mobile app?",
      },
      {
        type: "paragraph",
        text: "Businesses often ask whether they need a mobile app from an app store instead. For most small businesses, a web application is the smarter first step: customers and staff open it in a browser on any phone, tablet or computer, there is nothing to install, and one system serves everyone instead of separate iPhone and Android versions to build and maintain. Updates reach every user instantly, with no app-store approval in between. A native mobile app starts to make sense when you need deep phone features or heavy offline use — and even then, many businesses validate the idea as a web application first, because it is faster and cheaper to adjust once real customers are using it.",
      },
      {
        type: "heading",
        text: "What drives the cost, and how to start sensibly",
      },
      {
        type: "paragraph",
        text: "A web application costs more than a website because it does more: user accounts, a database, permissions, and testing of every flow a customer or staff member can take. The price grows with the number of user types, the systems it must connect to — payments, invoicing, stock, calendars — and how much of your process it automates. The sensible way to start is small: pick the one process that wastes the most time or loses the most enquiries, build that properly, and let real use show you what to add next. That is also how an [inventory system](/services/inventory/) or a customer portal usually begins — one painful workflow, fixed well, rather than a giant system nobody asked for. If you are weighing up the investment, our [pricing](/pricing/) explains how projects are scoped, and the same thinking applies as in [how much a small business website costs in Belgium](/insights/how-much-does-a-small-business-website-cost-in-belgium/): judge the cost against the hours saved and enquiries won.",
      },
      {
        type: "paragraph",
        text: "If your website still brings in enquiries and your team copes comfortably, you probably do not need an application yet — and anyone who tells you otherwise is selling, not advising. If the manual workarounds are slowing your replies and frustrating customers, an application is not a luxury; it is how you keep growing without hiring people just to move information around. Not sure which side you are on? [Talk to Novalix](/contact/) and describe the process that hurts most. We will tell you plainly whether a website, an application, or a small step between the two is the right move for your business.",
      },
    ],
  },
  {
    slug: "shopify-vs-custom-ecommerce-whats-right-for-your-business",
    title: "Shopify vs. Custom Ecommerce: What's Right for Your Business?",
    description:
      "A practical comparison of Shopify and custom-built online stores for small businesses — speed to launch, cost, flexibility, maintenance and long-term value.",
    category: "E-commerce",
    date: "2026-12-19",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "For a small business, an online store is not really a technology decision. It is a sales decision: how do we get our products in front of more customers, take orders while the shop is closed, and do it without creating a second full-time job in admin? Both Shopify and a custom-built store can do that, but they suit different businesses at different stages. Choosing well matters, because the wrong fit either slows you down at the start or boxes you in later. This guide compares the two honestly, so you can pick the route that earns orders soonest and still fits where your business is going.",
      },
      { type: "heading", text: "What Shopify does well: getting you selling fast" },
      {
        type: "paragraph",
        text: "Shopify is a hosted platform, which means the essentials of running a store — product pages, a shopping cart, checkout, payments, order emails and basic stock tracking — are already built and maintained for you. You choose a theme, add your products and prices, connect a payment method, and you can be taking orders far sooner than with a store built from scratch. Security updates, server problems and checkout compliance are largely handled by the platform rather than by you. For a business testing online sales for the first time, or one whose catalogue is straightforward, that speed is worth a great deal: every week spent building is a week with no online orders coming in. Our [Shopify and e-commerce service](/services/shopify-ecommerce/) exists for exactly this kind of launch.",
      },
      { type: "heading", text: "Where Shopify can start to pinch" },
      {
        type: "paragraph",
        text: "The trade-off for that convenience is that you work within Shopify's rules. The checkout can only be changed so far, unusual pricing or ordering flows may need paid apps, and each app adds its own monthly cost and its own way of doing things. Over time, a store held together by many apps can become expensive and awkward to change. You also pay an ongoing subscription whether sales are strong or quiet, and moving away later means rebuilding elsewhere. None of this makes Shopify a bad choice — for many businesses it remains the right choice for years — but it is worth knowing before you commit your whole catalogue to it.",
      },
      { type: "heading", text: "What a custom store does well: fitting how you actually sell" },
      {
        type: "paragraph",
        text: "A custom-built store is shaped around your business instead of the other way round. If you sell by weight, offer made-to-order products, give trade customers different prices, take deposits for bookings, or need the store connected directly to your stock room, invoicing or point-of-sale system, custom development can make those flows simple for customers and automatic for you. There is no platform subscription and no app stack to rent; you own the store and decide exactly how it behaves. That freedom is most valuable when your way of selling is part of what makes your business different — the custom store protects that difference instead of flattening it into a standard template. It pairs naturally with an [inventory system](/services/inventory/) when stock accuracy across shop and website really matters.",
      },
      {
        type: "list",
        items: [
          "Choose Shopify if you want to start selling quickly with a standard catalogue and minimal technical upkeep.",
          "Choose custom if your pricing, ordering or stock process is unusual and central to how you compete.",
          "Count the full cost either way: subscription and apps over years, versus build cost plus hosting and care.",
          "Ask who handles updates, backups and security after launch, and what that costs each month.",
          "Make sure you own your domain, your product data and your customer list, whichever route you take.",
        ],
      },
      { type: "heading", text: "Compare total cost, not just the starting price" },
      {
        type: "paragraph",
        text: "Shopify usually wins on starting cost and loses a little ground every month through subscriptions and apps. A custom store usually costs more to build and less to run, but it needs proper hosting, updates and someone responsible for keeping it secure and fast. The fair comparison is the total over the next few years, set against what the store brings back in orders. That is the same thinking we applied to websites generally in [how much a small business website costs in Belgium](/insights/how-much-does-a-small-business-website-cost-in-belgium/): judge the price by the enquiries and sales it produces, not by the headline figure alone. A cheap store that customers abandon at checkout is expensive; a well-fitted store that quietly takes orders every day is not.",
      },
      { type: "heading", text: "A sensible path for most small businesses" },
      {
        type: "paragraph",
        text: "Many businesses do best by starting where selling is fastest and moving only when the limits genuinely cost them orders. If your products are standard and speed matters, launch on Shopify, learn what customers actually buy, and let real sales fund the next step. If you already know your process will not fit a standard store — or a platform store has started fighting you — build custom from the start rather than paying twice. Either way, the store is only half the job: customers still have to find it, which is why clear product pages and helpful content matter as much as the checkout. If you would like an honest view of which route fits your business, look at our [pricing](/pricing/) or [talk to Novalix](/contact/). We will tell you plainly which we would choose for your situation, and why.",
      },
    ],
  },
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
