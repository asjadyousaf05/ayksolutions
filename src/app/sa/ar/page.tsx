import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Chip, MotionSection } from "@/components/home/motion-lower";
import { businessIdentity, whatsappLink } from "@/data/businessIdentity";
import "../../inner.css";
import "../../markets.css";

const domain = "https://www.novalix.tech";
const canonicalUrl = `${domain}/sa/ar/`;
const englishUrl = `${domain}/sa/en/web-design-saudi-arabia/`;
const waText = "مرحباً Novalix، أرغب في مناقشة موقع إلكتروني لشركتي في المملكة العربية السعودية.";

export const metadata: Metadata = {
  title: "تصميم مواقع في السعودية للشركات | مواقع عربية وإنجليزية | Novalix",
  description:
    "تصميم مواقع إلكترونية احترافية للشركات في المملكة العربية السعودية: مواقع عربية وإنجليزية بتخطيط RTL صحيح، متاجر إلكترونية، واتساب، مدونة وبنية SEO تجلب استفسارات مجانية من Google. فريق يعمل عن بُعد وأسعار واضحة.",
  alternates: {
    canonical: canonicalUrl,
    languages: {
      "ar-SA": canonicalUrl,
      "en-SA": englishUrl,
      "x-default": englishUrl,
    },
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "تصميم مواقع في السعودية للشركات | Novalix",
    description:
      "مواقع عربية وإنجليزية سريعة للشركات السعودية، مصممة للجوال أولاً ولتحويل الزوار إلى استفسارات عبر واتساب.",
    url: canonicalUrl,
    locale: "ar_SA",
    alternateLocale: ["en_SA"],
  },
};

const included = [
  "تصميم مخصص يبدأ من الجوال، لأن معظم عملائك يتصفحون من هواتفهم",
  "نسختان عربيتان وإنجليزيتان حقيقيتان، لكل منهما صفحاتها وعناوينها",
  "تخطيط عربي صحيح من اليمين إلى اليسار وخطوط عربية مقروءة",
  "زر واتساب في كل صفحة ونماذج استفسار تصل إليك فوراً",
  "صفحات خدمات ومنتجات مكتوبة لتحويل الزائر إلى عميل محتمل",
  "مدونة وبنية SEO سليمة حتى يجدك العملاء على Google دون إعلانات",
  "إعداد Google Analytics وSearch Console وخرائط Google",
  "سرعة تحميل مختبرة على شبكات الجوال قبل الإطلاق",
  "سعر ثابت متفق عليه كتابةً قبل بدء العمل، دون تكاليف خفية",
  "دعم وتحديثات ورعاية مستمرة بعد الإطلاق",
];

const sectors = [
  {
    name: "التجزئة والتجارة الإلكترونية",
    desc: "متاجر إلكترونية وكتالوجات منتجات مصممة للمتسوق السعودي، مع صفحات منتجات عربية وخيارات دفع وتوصيل تناسب السوق المحلي.",
  },
  {
    name: "العقارات",
    desc: "مواقع جاهزة لعرض العقارات للوسطاء ومديري الأملاك، مع صفحات أحياء ومدن ونماذج استفسار تصل مباشرة إلى فريق المبيعات.",
  },
  {
    name: "المطاعم والضيافة",
    desc: "قوائم طعام وحجوزات وطلب عبر واتساب، مصممة للطريقة التي يختار بها العملاء مطعمهم من الهاتف.",
  },
  {
    name: "الخدمات المهنية",
    desc: "مواقع تبني الثقة لمكاتب المحاماة والاستشارات والعيادات والمستشارين الماليين، بصفحات خدمات واضحة وملفات تعريف للفريق.",
  },
  {
    name: "المقاولات والإنشاءات",
    desc: "معارض مشاريع وصفحات خدمات ونماذج طلب عروض أسعار لشركات المقاولات والتشطيب والصيانة في مختلف مناطق المملكة.",
  },
  {
    name: "التعليم والتدريب",
    desc: "صفحات دورات ونماذج تسجيل وبوابات للطلاب لمعاهد التدريب والمدارس والمراكز التعليمية.",
  },
];

const pricing = [
  {
    name: "موقع نمو الأعمال",
    sar: "2,619 ريالاً",
    usd: "ابتداءً من 699 دولاراً",
    desc: "موقع شركة متكامل بصفحات خدمات ونماذج استفسار وربط واتساب ومدونة وبنية SEO، وهو كل ما تحتاجه شركة سعودية لتظهر على Google وتستقبل العملاء.",
  },
  {
    name: "متجر إلكتروني",
    sar: "3,369 ريالاً",
    usd: "ابتداءً من 899 دولاراً",
    desc: "متجر متكامل للبيع داخل المملكة: منتجات ودفع وتوصيل وصفحات منتجات عربية حيث يحتاجها عملاؤك.",
  },
  {
    name: "أتمتة العملاء المحتملين بالذكاء الاصطناعي",
    sar: "1,869 ريالاً",
    usd: "ابتداءً من 499 دولاراً",
    desc: "ردود ومتابعة آلية للاستفسارات التي يجلبها موقعك، حتى لا ينتظر أي رسالة واتساب أو نموذج دون رد.",
  },
  {
    name: "رعاية الموقع",
    sar: "219 ريالاً شهرياً",
    usd: "59 دولاراً شهرياً",
    desc: "تحديثات وفحوص أمنية وتعديلات بسيطة نتولاها عنك. رعاية المتاجر الإلكترونية 369 ريالاً شهرياً (99 دولاراً).",
  },
];

const proof = [
  {
    name: "EBN AL ARAB — جدة",
    desc: "عميل سعودي في جدة: موقع خدمات متكامل لشركة كبائن جاهزة ومبانٍ مسبقة الصنع، بصفحات خدمات ومدن مصممة لجلب الاستفسارات من Google.",
    href: "/projects/ebn-al-arab",
  },
  {
    name: "Climate Care Australia",
    desc: "موقع خدمات محلية صُمم لبحث مدينة واحدة: صفحات خدمات وتغطية أحياء ونماذج استفسار مصممة للظهور محلياً والتحويل إلى عملاء.",
    href: "/projects",
  },
  {
    name: "Dine3D — منتجنا الخاص",
    desc: "منصتنا للمطاعم بقوائم ثلاثية الأبعاد تفاعلية، بناها ويديرها الفريق نفسه الذي سيبني موقعك. نحن نطلق برمجياتنا الخاصة، لا مواقع العملاء فقط.",
    href: "https://dine3d.app",
  },
  {
    name: "Tool Mixo — منصتنا الخاصة",
    desc: "منصة تضم 109 أدوات بثماني لغات، مصممة للسرعة والظهور في البحث. انضباط SEO الذي نطبقه على منتجاتنا يدخل في كل موقع عميل.",
    href: "/projects/toolmixo",
  },
];

const cities = [
  "الرياض",
  "جدة",
  "مكة المكرمة",
  "المدينة المنورة",
  "الدمام",
  "الخبر",
  "الظهران",
  "تبوك",
  "أبها",
  "نجران",
];

const faqs = [
  {
    q: "كم تكلفة تصميم موقع إلكتروني في السعودية؟",
    a: "يبدأ موقع نمو الأعمال لدينا من 2,619 ريالاً (699 دولاراً) والمتجر الإلكتروني من 3,369 ريالاً (899 دولاراً)، مع تأكيد المبلغ النهائي كتابةً قبل بدء العمل. الفوترة بالدولار الأمريكي، وأرقام الريال هي ما يعنيه ذلك لميزانيتك بسعر الصرف الثابت. لا توجد تكاليف خفية.",
  },
  {
    q: "هل تبنون مواقع بالعربية والإنجليزية معاً؟",
    a: "نعم. نبني نسختين حقيقيتين، لكل لغة صفحاتها وعناوينها ووصفها الخاص، مع تخطيط عربي صحيح من اليمين إلى اليسار وخطوط عربية مقروءة، وربط تقني بين النسختين حتى يعرض Google اللغة المناسبة لكل باحث. ليست ترجمة آلية بزر واحد.",
  },
  {
    q: "هل لديكم مكتب في السعودية؟",
    a: "لا، ولن ندّعي غير ذلك. Novalix فريق برمجيات يعمل عن بُعد ويخدم الشركات السعودية عبر الإنترنت. فارق التوقيت بسيط، فتتم الرسائل والمراجعات والاعتمادات داخل ساعات عملك، غالباً عبر واتساب، وتحصل على بناء بمستوى شركة برمجيات دون أن تدفع إيجار مكتب في فاتورتك.",
  },
  {
    q: "كم يستغرق بناء موقع شركة سعودية؟",
    a: "يمكن إطلاق موقع شركة قياسي خلال سبعة أيام بعد تأكيد المحتوى والنطاق. المتاجر الإلكترونية والمواقع ثنائية اللغة تستغرق عادة من ثلاثة إلى ستة أسابيع. ترى التقدم على رابط معاينة مباشر طوال العمل، لا مفاجأة في النهاية.",
  },
  {
    q: "هل سيظهر موقعي في نتائج Google في السعودية؟",
    a: "لا أحد صادق يستطيع ضمان ترتيب معين، واحذر ممن يعدك بذلك. ما نبنيه هو الأساس الذي تأتي منه النتائج: صفحات سريعة، محتوى خدمات ومدن واضح، بنية مدونة للنشر المستمر، وإعداد تقني صحيح. ثم يمكننا مواصلة النشر نيابة عنك، لأن المحتوى المستمر هو ما يرفع الشركة السعودية على Google عبر الأشهر.",
  },
  {
    q: "هل يمكن ربط بوابات دفع سعودية وميزات تجارة إلكترونية؟",
    a: "نعم. يمكننا ربط حلول دفع محلية وعالمية، وShopify، ووظائف تجارة إلكترونية مخصصة تناسب السوق السعودي، مع إعداد مناطق التوصيل وصفحات السياسات.",
  },
  {
    q: "ما الذي تحتاجونه مني للبدء؟",
    a: "محادثة واتساب عن شركتك وخدماتك والعملاء الذين تريدهم. نرد بتوصية واضحة وسعر ثابت واتجاه تصميم مجاني، ولا نبدأ البناء إلا بعد موافقتك. الدفع على مراحل، فلا تدفع كل شيء مقدماً مقابل عمل لم تره.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: "تصميم مواقع في السعودية للشركات | Novalix",
      inLanguage: "ar-SA",
      isPartOf: { "@id": `${domain}/#website` },
      breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "الرئيسية", item: domain },
        { "@type": "ListItem", position: 2, name: "تصميم مواقع في السعودية", item: canonicalUrl },
      ],
    },
    {
      "@type": "Service",
      name: "تصميم مواقع في السعودية",
      serviceType: "تصميم وتطوير المواقع الإلكترونية",
      provider: { "@id": `${domain}/#organization` },
      areaServed: { "@type": "Country", name: "المملكة العربية السعودية" },
      description:
        "تصميم مواقع احترافية للشركات في المملكة العربية السعودية: مواقع عربية وإنجليزية، متاجر إلكترونية، مدونة وبنية SEO. خدمة عن بُعد، واتساب أولاً.",
      url: canonicalUrl,
      offers: pricing.map((p) => ({
        "@type": "Offer",
        name: p.name,
        priceCurrency: "USD",
        price: p.usd.replace(/[^0-9]/g, ""),
        description: `${p.name} — ${p.sar} (${p.usd})`,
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

export default function ArabicSaudiPage() {
  return (
    <div className="nvx inner" lang="ar-SA" dir="rtl">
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
            <span>السعودية</span>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>تصميم مواقع</span>
          </nav>
          <div className="mkt-langs">
            <Link href="/sa/en/web-design-saudi-arabia/" lang="en" dir="ltr">
              English
            </Link>
            <span aria-current="page">العربية</span>
          </div>
          <p className="eyebrow">فريق يعمل عن بُعد ويخدم شركات المملكة</p>
          <h1 id="sa-ar-h1">
            تصميم مواقع في السعودية يجلب لك <span className="dim">استفسارات مجانية.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              نبني مواقع ومتاجر إلكترونية للشركات السعودية التي تريد عملاء من Google، لا مجرد صفحة
              على الإنترنت: تصميم يبدأ من الجوال، استفسارات واتساب في كل صفحة، نسختان عربية
              وإنجليزية حقيقيتان، ومدونة وبنية SEO تواصل جلب الاستفسارات بعد الإطلاق. أسعار واضحة
              ابتداءً من 2,619 ريالاً، متفق عليها كتابةً قبل أن نبدأ.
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
              <Link className="btn btn-ghost" href="/contact?market=saudi-arabia">
                احصل على تصور مجاني <Chip />
              </Link>
              <Link className="btn btn-ghost" href="/projects">
                شاهد أعمالنا <Chip />
              </Link>
            </div>
          </div>
          <figure className="in-hero-media tall">
            <Image
              src="/home/market-saudi.jpg"
              alt="حي الأعمال في الرياض عند الغروب"
              width={1600}
              height={686}
              sizes="(max-width: 920px) 100vw, 1330px"
              priority
            />
            <figcaption>
              <b>الرياض</b> · عربي وإنجليزي، في جميع مناطق المملكة
            </figcaption>
          </figure>
        </div>
      </header>

      <MotionSection>
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">ما الذي يشمله الموقع</p>
              <h2 id="sa-ar-included-heading" className="fill">
                ما يشمله كل موقع شركة سعودية نبنيه
              </h2>
            </div>
            <p>
              ليس قالباً جاهزاً وضعنا شعارك عليه، بل موقع مهيكل حول الطريقة التي يبحث بها العميل
              السعودي ويقارن ويراسل: من هاتفه، وغالباً عبر واتساب.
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
              <h2 id="sa-ar-sectors-heading" className="fill">
                مصمم لطريقة بيع الشركات السعودية
              </h2>
            </div>
            <p>
              شركات تجارة وعيادات ومتاجر ووسطاء عقارات وشركات خدمات: لكل قطاع صفحات مصممة حول
              عملائه، لا كتيب عام واحد للجميع.
            </p>
          </div>
          <div className="in-grid c3">
            {sectors.map((item, i) => (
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
              <p className="eyebrow">الأسعار بالريال</p>
              <h2 id="sa-ar-pricing-heading" className="fill">
                أسعار صادقة، متفق عليها قبل البدء
              </h2>
            </div>
            <p>
              أسعارنا المنشورة محولة إلى الريال بسعر الصرف الثابت. الفوترة بالدولار الأمريكي، وأرقام
              الريال هي ما يعنيه ذلك لميزانيتك. لا تكاليف خفية، والمبلغ النهائي يؤكد كتابةً أولاً.
            </p>
          </div>
          <div className="in-grid c2 mkt-pricing">
            {pricing.map((p) => (
              <div className="in-card" key={p.name} data-rv>
                <h3>{p.name}</h3>
                <p className="mkt-price">
                  <b>{p.sar}</b> <span>({p.usd})</span>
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
              <h2 id="sa-ar-proof-heading" className="fill">
                أعمال حقيقية يمكنك فتحها والتحقق منها
              </h2>
            </div>
            <p>
              لا تقييمات مختلقة ولا شعارات مستعارة: عميل سعودي في جدة، وبناء خدمات محلية، ومنتجان
              نديرهما بأنفسنا.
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
            نخدم أيضاً شركات في <Link href="/ae/ar/web-design-sharjah/">الشارقة وعجمان</Link>{" "}
            بالعربية، و<Link href="/au/en/small-business-web-design/">أستراليا</Link> و
            <Link href="/be/en/web-design-belgium/">بلجيكا</Link>: العملية نفسها عن بُعد، مهيأة لكل
            سوق.
          </p>
        </div>
      </MotionSection>

      <MotionSection>
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">التغطية</p>
              <h2 id="sa-ar-cities-heading" className="fill">
                نخدم الشركات في جميع مناطق المملكة
              </h2>
            </div>
          </div>
          <ul className="mkt-cities" data-rv>
            {cities.map((city) => (
              <li key={city}>
                <MapPin size={15} aria-hidden="true" />
                {city}
              </li>
            ))}
          </ul>
          <p className="mkt-note">
            نعمل عن بُعد مع الشركات في جميع مناطق المملكة، دون حاجة إلى سفر.
          </p>
        </div>
      </MotionSection>

      <MotionSection>
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left">
              <p className="eyebrow">الأسئلة الشائعة · السعودية</p>
              <h2 id="faq-sa-ar-heading" className="fill">
                أسئلة يطرحها أصحاب الشركات السعودية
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
                <p className="eyebrow">المملكة العربية السعودية</p>
                <h2 id="sa-ar-cta-heading">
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
                <Link className="btn btn-ghost" href="/contact?market=saudi-arabia">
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
