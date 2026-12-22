import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Chip, MotionSection } from "@/components/home/motion-lower";
import { businessIdentity, whatsappLink } from "@/data/businessIdentity";
import "../../../inner.css";
import "../../../markets.css";

const domain = "https://www.novalix.tech";
const canonicalUrl = `${domain}/ae/ar/web-design-sharjah/`;
const englishUrl = `${domain}/ae/en/web-design-sharjah/`;
const waText = "مرحباً Novalix، أرغب في مناقشة موقع إلكتروني لشركتي في الشارقة.";

export const metadata: Metadata = {
  title: "تصميم مواقع في الشارقة | تطوير مواقع لشركات الشارقة وعجمان | Novalix",
  description:
    "تصميم مواقع احترافي للشركات الصغيرة في الشارقة وعجمان: مواقع تبدأ من الجوال، متاجر إلكترونية، صفحات عربية وإنجليزية، مدونة وبنية SEO تجلب استفسارات مجانية. فريق يعمل عن بُعد، واتساب أولاً، أسعار واضحة بالدرهم.",
  alternates: {
    canonical: canonicalUrl,
    languages: {
      "ar-AE": canonicalUrl,
      "en-AE": englishUrl,
      "x-default": englishUrl,
    },
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "تصميم مواقع في الشارقة | Novalix",
    description:
      "مواقع ومتاجر إلكترونية لشركات الشارقة وعجمان تجلب استفسارات مجانية من Google. فريق يعمل عن بُعد، واتساب أولاً، أسعار واضحة.",
    url: canonicalUrl,
    locale: "ar_AE",
    alternateLocale: ["en_AE"],
  },
};

const included = [
  "تصميم مخصص يبدأ من الجوال، مبني لطريقة تصفح عملاء الشارقة فعلاً",
  "صفحات خدمات ومنتجات مكتوبة لتحويل الزوار إلى استفسارات",
  "زر واتساب في كل صفحة، حيث يتحدث مشتري الإمارات أصلاً",
  "نماذج استفسار تصل إليك فوراً بالبريد الإلكتروني وواتساب",
  "نسختان عربيتان وإنجليزيتان حقيقيتان عندما يحتاج عملاؤك اللغتين",
  "مدونة وبنية SEO حتى يجدك Google دون إنفاق على الإعلانات",
  "إعداد خرائط Google وAnalytics وSearch Console نيابة عنك",
  "سرعة تحميل على شبكات الجوال في الإمارات، مختبرة قبل الإطلاق",
  "سعر ثابت وواضح، متفق عليه كتابةً قبل بدء العمل",
  "رعاية وتحديثات ودعم مستمر بعد الإطلاق",
];

const industries = [
  {
    name: "التجارة والتوزيع",
    desc: "الشارقة تعيش على التجارة. كتالوجات منتجات وصفحات علامات تجارية ونماذج استفسار تساعد شركات التجارة في البر الرئيسي والمناطق الحرة على كسب مشترين خارج شبكتهم الحالية.",
  },
  {
    name: "التجارة الإلكترونية والتجزئة",
    desc: "متاجر إلكترونية لتجار الشارقة الذين يبيعون في أنحاء الإمارات: بناء على Shopify أو بناء مخصص، مع خيارات دفع محلية ومناطق توصيل وصفحات منتجات عربية حيث تهم.",
  },
  {
    name: "العيادات والرعاية الصحية",
    desc: "مواقع جاهزة لحجز المواعيد للعيادات وعيادات الأسنان ومراكز العافية في المجاز والقاسمية وجميع أنحاء الإمارة، مع ملفات الأطباء واستفسارات الحجز.",
  },
  {
    name: "العقارات",
    desc: "مواقع جاهزة لعرض العقارات لوسطاء الشارقة ومديري الأملاك، مع صفحات مناطق للنهدة ومويلح والجادة والمجمعات المطلة على الواجهة البحرية التي يبحث عنها المشترون.",
  },
  {
    name: "المطاعم والمقاهي",
    desc: "قوائم طعام وحجوزات وظهور على Google للمطاعم والمقاهي على كورنيش بحيرة خالد والمجاز، مصممة للطريقة التي يختار بها الزبائن مكان تناولهم من الهاتف أولاً.",
  },
  {
    name: "الخدمات والمقاولات",
    desc: "مواقع موجهة لطلبات عروض الأسعار لشركات الصيانة والتنظيف ومكافحة الحشرات والتشطيب والمقاولات، مع صفحات مناطق خدمة تطابق طريقة بحث العملاء في الشارقة وعجمان.",
  },
];

const pricing = [
  {
    name: "موقع نمو الأعمال",
    aed: "2,567 درهماً",
    usd: "ابتداءً من 699 دولاراً",
    desc: "موقع شركة متكامل بصفحات خدمات ونماذج استفسار وربط واتساب ومدونة وبنية SEO، وهو كل ما تحتاجه شركة خدمات أو تجارة في الشارقة لتظهر على Google.",
  },
  {
    name: "متجر إلكتروني",
    aed: "3,302 درهماً",
    usd: "ابتداءً من 899 دولاراً",
    desc: "متجر متكامل للبيع في أنحاء الإمارات: منتجات ودفع وإعداد توصيل وصفحات منتجات عربية حيث يحتاجها عملاؤك.",
  },
  {
    name: "أتمتة العملاء المحتملين بالذكاء الاصطناعي",
    aed: "1,833 درهماً",
    usd: "ابتداءً من 499 دولاراً",
    desc: "متابعة آلية للاستفسارات التي يجلبها موقعك، حتى لا تنتظر أي رسالة واتساب أو نموذج دون رد طوال الليل.",
  },
  {
    name: "رعاية الموقع",
    aed: "217 درهماً شهرياً",
    usd: "59 دولاراً شهرياً",
    desc: "رعاية استضافة وتحديثات وفحوص أمنية وتعديلات بسيطة نتولاها عنك. رعاية التجارة الإلكترونية 364 درهماً شهرياً (99 دولاراً).",
  },
];

const proof = [
  {
    name: "EBN AL ARAB — جدة، السعودية",
    desc: "عميل خليجي في المنطقة الزمنية نفسها مع الشارقة: موقع خدمات متكامل لشركة كبائن جاهزة ومبانٍ مسبقة الصنع، بصفحات خدمات ومدن مصممة لاستفسارات Google.",
    href: "/projects/ebn-al-arab",
  },
  {
    name: "Climate Care Australia",
    desc: "موقع خدمات محلية صُمم لباحثي مدينة واحدة: صفحات خدمات وتغطية ضواحي ونماذج استفسار مصممة للظهور محلياً والتحويل إلى عملاء.",
    href: "/projects",
  },
  {
    name: "Dine3D — منتجنا الخاص",
    desc: "منصتنا للمطاعم بقوائم ثلاثية الأبعاد تفاعلية، بناها ويديرها الفريق نفسه الذي سيبني موقعك. نطلق برمجياتنا الخاصة، لا مواقع العملاء فقط.",
    href: "https://dine3d.app",
  },
  {
    name: "Tool Mixo — منصتنا الخاصة",
    desc: "منصة تضم 109 أدوات بثماني لغات، مصممة للسرعة والظهور في البحث. انضباط SEO الذي نطبقه على منتجاتنا يدخل في كل موقع عميل.",
    href: "/projects/toolmixo",
  },
];

const faqs = [
  {
    q: "كم تكلفة تصميم موقع إلكتروني في الشارقة؟",
    a: "يبدأ موقع نمو الأعمال لدينا من 2,567 درهماً (699 دولاراً) والمتجر الإلكتروني من 3,302 درهماً (899 دولاراً)، مع تأكيد المبلغ النهائي كتابةً قبل بدء العمل. ستجد في الشارقة عروض قوالب بسعر 999 درهماً، لكنها نادراً ما تشمل المدونة وبنية SEO وإعداد الاستفسارات التي تجلب عملاء مجانيين من Google، وهذا ما يغطيه سعرنا.",
  },
  {
    q: "هل مقركم في الشارقة؟",
    a: "لا، ولن ندّعي غير ذلك. Novalix فريق برمجيات يعمل عن بُعد ويخدم شركات الشارقة وعجمان عبر الإنترنت. الإمارات متقدمة ساعة واحدة عن يوم عملنا، فتتم الرسائل والمراجعات والاعتمادات داخل ساعات عملك، غالباً عبر واتساب. تحصل على بناء بمستوى شركة برمجيات دون دفع إيجار مكتب في الشارقة ضمن فاتورتك.",
  },
  {
    q: "هل يمكن أن يكون موقعي بالعربية والإنجليزية؟",
    a: "نعم. مشتري الشارقة يبحث غالباً بالإنجليزية، لكن الصفحات العربية تبني الثقة وتصل إلى عملاء يفوتهم المنافسون. نبني نسخاً عربية حقيقية بتخطيط صحيح من اليمين إلى اليسار، لا زر ترجمة آلية، وسنخبرك بصدق عندما تكفي الإنجليزية وحدها لسوقك.",
  },
  {
    q: "كم يستغرق بناء موقع شركة في الشارقة؟",
    a: "يمكن إطلاق موقع شركة قياسي خلال سبعة أيام بعد تأكيد المحتوى والنطاق. المتاجر الإلكترونية والمواقع ثنائية اللغة تستغرق عادة من ثلاثة إلى ستة أسابيع. ترى التقدم على رابط معاينة مباشر طوال العمل، لا مفاجأة في النهاية.",
  },
  {
    q: "هل سيظهر موقعي في نتائج Google في الشارقة؟",
    a: "لا أحد صادق يستطيع ضمان ترتيب معين، واحذر ممن يعدك بذلك. ما نبنيه هو الأساس الذي تأتي منه النتائج: صفحات سريعة، محتوى خدمات ومناطق واضح، بنية مدونة للنشر المستمر، وإعداد تقني صحيح. ثم يمكننا مواصلة النشر نيابة عنك، لأن المحتوى المستمر هو ما يرفع شركة الشارقة على Google عبر الأشهر.",
  },
  {
    q: "هل تخدمون عجمان أيضاً؟",
    a: "نعم. شركات عجمان تُخدم من الصفحة والعملية نفسيهما: الأسعار نفسها، والتواصل عبر واتساب أولاً، والإطلاق القياسي خلال سبعة أيام. إذا كان عملاؤك موزعين بين الشارقة وعجمان، نهيكل صفحات مناطق الخدمة لتغطية الإمارتين بشكل صحيح.",
  },
  {
    q: "ما الذي تحتاجونه مني للبدء؟",
    a: "محادثة واتساب عن شركتك وخدماتك والعملاء الذين تريدهم. نرد بتوصية واضحة وسعر ثابت، ونجهز اتجاه تصميم مجانياً، ولا نبدأ البناء إلا بعد موافقتك. الدفع على مراحل، فلا تدفع كل شيء مقدماً مقابل عمل لم تره.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: "تصميم مواقع في الشارقة | Novalix",
      inLanguage: "ar-AE",
      isPartOf: { "@id": `${domain}/#website` },
      breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "الرئيسية", item: domain },
        { "@type": "ListItem", position: 2, name: "تصميم مواقع في الشارقة", item: canonicalUrl },
      ],
    },
    {
      "@type": "Service",
      name: "تصميم مواقع في الشارقة",
      serviceType: "تصميم وتطوير المواقع الإلكترونية",
      provider: { "@id": `${domain}/#organization` },
      areaServed: [
        { "@type": "City", name: "الشارقة" },
        { "@type": "City", name: "عجمان" },
        { "@type": "Country", name: "الإمارات العربية المتحدة" },
      ],
      description:
        "تصميم مواقع احترافي للشركات الصغيرة في الشارقة وعجمان: مواقع تبدأ من الجوال، متاجر إلكترونية، صفحات عربية وإنجليزية، مدونة وبنية SEO. خدمة عن بُعد، واتساب أولاً.",
      url: canonicalUrl,
      offers: pricing.map((p) => ({
        "@type": "Offer",
        name: p.name,
        priceCurrency: "USD",
        price: p.usd.replace(/[^0-9]/g, ""),
        description: `${p.name} — ${p.aed} (${p.usd})`,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function SharjahArabicPage() {
  return (
    <div className="nvx inner" lang="ar-AE" dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="in-hero mkt-hero">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="مسار التنقل">
            <Link href="/">الرئيسية</Link>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>الإمارات</span>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>تصميم مواقع في الشارقة</span>
          </nav>
          <div className="mkt-langs">
            <Link href="/ae/en/web-design-sharjah/" lang="en" dir="ltr">
              English
            </Link>
            <span aria-current="page">العربية</span>
          </div>
          <p className="eyebrow">فريق يعمل عن بُعد ويخدم الشارقة وعجمان</p>
          <h1 id="ae-ar-h1">
            تصميم مواقع في الشارقة يجلب لك <span className="dim">استفسارات مجانية.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              نبني مواقع ومتاجر إلكترونية لشركات الشارقة وعجمان التي تريد عملاء من Google، لا مجرد
              صفحة على الإنترنت: تصميم يبدأ من الجوال، استفسارات واتساب في كل صفحة، عربي وإنجليزي
              حيث يحتاج مشترياك اللغتين، ومدونة وبنية SEO تواصل جلب الاستفسارات بعد الإطلاق. أسعار
              واضحة ابتداءً من 2,567 درهماً، متفق عليها كتابةً قبل أن نبدأ.
            </p>
            <div className="in-ctas">
              <a
                className="btn btn-red"
                href={whatsappLink(businessIdentity.whatsapp.pakistan.digits, waText)}
                target="_blank"
                rel="noopener noreferrer"
              >
                راسلنا واتساب <Chip />
              </a>
              <Link className="btn btn-ghost" href="/contact?market=sharjah">
                احصل على تصور مجاني <Chip />
              </Link>
              <Link className="btn btn-ghost" href="/projects">
                شاهد أعمالنا <Chip />
              </Link>
            </div>
          </div>
          <figure className="in-hero-media tall">
            <Image
              src="/home/market-sharjah.jpg"
              alt="أفق الشارقة عبر بحيرة خالد عند الغروب، مع مقاهٍ على الواجهة البحرية في المقدمة"
              width={1600}
              height={685}
              sizes="(max-width: 920px) 100vw, 1330px"
              priority
            />
            <figcaption>
              <b>الشارقة</b> · شركات في الشارقة وعجمان، تُخدم عن بُعد
            </figcaption>
          </figure>
        </div>
      </header>

      <MotionSection>
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">ما الذي يشمله الموقع</p>
              <h2 id="ae-ar-included-heading" className="fill">
                ما يشمله كل موقع شركة في الشارقة
              </h2>
            </div>
            <p>
              ليس قالباً جاهزاً وضعنا شعارك عليه، بل موقع مهيكل حول الطريقة التي يبحث بها عملاء
              الشارقة ويقارنون ويراسلون: من هواتفهم، وغالباً عبر واتساب.
            </p>
          </div>
          <ul className="in-checks mkt-included" data-rv>
            {included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </MotionSection>

      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">القطاعات</p>
              <h2 id="ae-ar-industries-heading" className="fill">
                مصمم لطريقة بيع شركات الشارقة
              </h2>
            </div>
            <p>
              شركات تجارة وعيادات وتجار تجزئة ووسطاء وشركات خدمات: لكل قطاع صفحات مصممة حول مشتريه،
              لا كتيب عام واحد للجميع.
            </p>
          </div>
          <div className="in-grid c3">
            {industries.map((item, i) => (
              <div className="in-card lift" key={item.name} data-rv>
                <span className="no">{String(i + 1).padStart(2, "0")}</span>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection>
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">الأسعار بالدرهم</p>
              <h2 id="ae-ar-pricing-heading" className="fill">
                أسعار صادقة، متفق عليها قبل البدء
              </h2>
            </div>
            <p>
              أسعارنا المنشورة محولة إلى الدرهم بسعر الصرف الثابت بين الدرهم والدولار. الفوترة
              بالدولار الأمريكي، وأرقام الدرهم هي ما يعنيه ذلك لميزانيتك. لا تكاليف خفية، والمبلغ
              النهائي يؤكد كتابةً أولاً.
            </p>
          </div>
          <div className="in-grid c2 mkt-pricing">
            {pricing.map((p) => (
              <div className="in-card" key={p.name} data-rv>
                <h3>{p.name}</h3>
                <p className="mkt-price">
                  <b>{p.aed}</b> <span>({p.usd})</span>
                </p>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="mkt-note" data-rv>
            البرمجيات المخصصة وأنظمة نقاط البيع والمخزون تُسعّر بعد مكالمة تحديد نطاق مجانية. اطّلع على{" "}
            <Link href="/pricing">الأسعار الكاملة</Link> أو راسلنا واتساب لعرض سعر ثابت لشركتك.
          </p>
        </div>
      </MotionSection>

      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">دليل لا وعود</p>
              <h2 id="ae-ar-proof-heading" className="fill">
                أعمال حقيقية يمكنك فتحها والتحقق منها
              </h2>
            </div>
            <p>
              لا تقييمات مختلقة ولا شعارات مستعارة: عميل خليجي في منطقتك الزمنية، وبناء خدمات محلية،
              ومنتجان نديرهما بأنفسنا.
            </p>
          </div>
          <div className="in-grid c2">
            {proof.map((item) => (
              <div className="in-card lift" key={item.name} data-rv>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <p className="mkt-proof-link">
                  {item.href.startsWith("http") ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      ← زيارة الموقع المباشر
                    </a>
                  ) : (
                    <Link href={item.href}>← دراسة الحالة</Link>
                  )}
                </p>
              </div>
            ))}
          </div>
          <p className="mkt-note" data-rv>
            نخدم أيضاً شركات في <Link href="/sa/ar/">المملكة العربية السعودية</Link> بالعربية، و
            <Link href="/au/en/small-business-web-design/">أستراليا</Link> و
            <Link href="/be/en/web-design-belgium/">بلجيكا</Link>: العملية نفسها عن بُعد، مهيأة لكل
            سوق.
          </p>
        </div>
      </MotionSection>

      <MotionSection>
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left">
              <p className="eyebrow">الأسئلة الشائعة · الشارقة وعجمان</p>
              <h2 id="faq-ae-ar-heading" className="fill">
                أسئلة يطرحها أصحاب الشركات في الشارقة
              </h2>
            </div>
            <div className="mkt-faq" data-rv>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <span className="plus" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="cta-sec">
        <div className="wrap">
          <div className="cta" data-rv="scale">
            <div className="glow" aria-hidden="true" />
            <div className="cta-in">
              <div>
                <p className="eyebrow">الشارقة وعجمان</p>
                <h2 id="ae-ar-cta-heading">
                  جاهز لموقع <span className="dim">يجلب لك الاستفسارات؟</span>
                </h2>
                <p>
                  راسلنا واتساب عن شركتك والعملاء الذين تريدهم، وستحصل على توصية واضحة وسعر ثابت
                  واتجاه تصميم مجاني، داخل ساعات عملك.
                </p>
                <div className="mkt-contact mkt-ar-contact">
                  <a
                    href={whatsappLink(businessIdentity.whatsapp.pakistan.digits, waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    واتساب باكستان ·{" "}
                    <span dir="ltr">{businessIdentity.whatsapp.pakistan.phone}</span>
                  </a>
                  <a
                    href={whatsappLink(businessIdentity.whatsapp.belgium.digits, waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    واتساب بلجيكا · <span dir="ltr">{businessIdentity.whatsapp.belgium.phone}</span>
                  </a>
                  <a href={`mailto:${businessIdentity.email}`}>
                    البريد الإلكتروني · <span dir="ltr">{businessIdentity.email}</span>
                  </a>
                </div>
              </div>
              <div className="cta-actions">
                <a
                  className="btn btn-red"
                  href={whatsappLink(businessIdentity.whatsapp.pakistan.digits, waText)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  راسلنا واتساب <Chip />
                </a>
                <Link className="btn btn-ghost" href="/contact?market=sharjah">
                  احصل على تصور مجاني <Chip />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
