import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Chip, MotionSection } from "@/components/home/motion-lower";
import { businessIdentity, whatsappLink } from "@/data/businessIdentity";
import "../../inner.css";
import "../../markets.css";

const domain = "https://www.novalix.tech";
const canonicalUrl = `${domain}/sa/ar/`;

export const metadata: Metadata = {
  title: "تصميم مواقع السعودية للشركات | Novalix",
  description:
    "تصميم مواقع إلكترونية احترافية للشركات في المملكة العربية السعودية. مواقع عربية وإنجليزية، تصميم متجاوب، تسليم سريع. ابدأ حضورك الرقمي مع Novalix.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "تصميم مواقع السعودية للشركات | Novalix",
    description: "تصميم مواقع إلكترونية احترافية للشركات في المملكة العربية السعودية.",
    url: canonicalUrl,
    locale: "ar_SA",
  },
};

export default function ArabicSaudiPage() {
  return (
    <div className="nvx inner" lang="ar-SA" dir="rtl">
      <header className="in-hero mkt-hero">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <div className="mkt-langs">
            <Link href="/sa/en/web-design-saudi-arabia/" lang="en" dir="ltr">
              English
            </Link>
            <span aria-current="page">عربي</span>
          </div>
          {/* ── PROFESSIONAL TRANSLATION REQUIRED ── */}
          {/* Replace everything in this notice block with final Arabic content */}
          <div className="mkt-notice" dir="ltr" lang="en">
            <p className="t">Development Notice</p>
            <p>
              This page requires a professional Arabic translation before publication. The page
              structure, metadata and hreflang are correctly configured. Replace the placeholder
              content below with human-reviewed Modern Standard Arabic.
            </p>
          </div>
          <p className="eyebrow" lang="ar">
            المملكة العربية السعودية
          </p>
          <h1 id="sa-ar-h1" lang="ar">
            {/* [PROFESSIONAL ARABIC TRANSLATION REQUIRED] */}
            تصميم مواقع إلكترونية احترافية للشركات في المملكة العربية السعودية
          </h1>
          <div className="rule" />
          <div className="row">
            <p lang="ar">
              {/* [PROFESSIONAL ARABIC TRANSLATION REQUIRED] */}
              نقدّم مواقع إلكترونية سريعة، احترافية ومُحسَّنة للتحويل للشركات في المملكة العربية
              السعودية. تصميم متجاوب مع الهواتف، دعم اللغتين العربية والإنجليزية، وتسليم سريع.
            </p>
            <div className="in-ctas">
              <Link className="btn btn-red" href="/contact?market=saudi-arabia" dir="rtl">
                {/* [PROFESSIONAL ARABIC TRANSLATION REQUIRED] */}
                احصل على استشارة مجانية <Chip />
              </Link>
              <Link
                className="btn btn-ghost"
                href="/sa/en/web-design-saudi-arabia/"
                lang="en"
                dir="ltr"
              >
                View in English <Chip />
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
          </figure>
        </div>
      </header>
      <MotionSection className="cta-sec" style={{ paddingTop: 104 }}>
        <div className="wrap">
          <div className="cta" data-rv="scale">
            <div className="glow" aria-hidden="true" />
            <div className="cta-in">
              <div>
                <h2 lang="ar">
                  {/* [PROFESSIONAL ARABIC TRANSLATION REQUIRED] */}
                  تواصل معنا
                </h2>
                <div className="mkt-contact mkt-ar-contact">
                  <a href={businessIdentity.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    واتساب باكستان ·{" "}
                    <span dir="ltr">{businessIdentity.whatsapp.pakistan.phone}</span>
                  </a>
                  <a
                    href={whatsappLink(
                      businessIdentity.whatsapp.belgium.digits,
                      "Hi Novalix, I'd like to discuss a website project for my business in Saudi Arabia.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    واتساب بلجيكا · <span dir="ltr">{businessIdentity.whatsapp.belgium.phone}</span>
                  </a>
                  <a href={`mailto:${businessIdentity.email}`} dir="ltr">
                    {businessIdentity.email}
                  </a>
                </div>
              </div>
              <div className="cta-actions">
                <a
                  className="btn btn-red"
                  href={businessIdentity.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {/* [PROFESSIONAL ARABIC TRANSLATION REQUIRED] */}
                  واتساب <Chip />
                </a>
                <Link className="btn btn-ghost" href="/contact?market=saudi-arabia" dir="rtl">
                  احصل على استشارة مجانية <Chip />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
