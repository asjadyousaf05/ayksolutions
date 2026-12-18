"use client";

/**
 * Contact page, rethemed to the approved homepage look.
 *
 * Presentation only. The form fields, names, options, validation, the
 * /api/contact POST, the mailto fallback and every toast are the original
 * code, kept verbatim — a restyle is no place to quietly change where a
 * lead ends up. Both WhatsApp lines are shown, labelled by country:
 * Pakistan is Asjad's own number and leads, Belgium stays as the business
 * contact number.
 */

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Chip, MotionSection } from "@/components/home/motion-lower";
import { businessIdentity, whatsappLink } from "@/data/businessIdentity";
import "../inner.css";
import "./contact.css";

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Marketing sites usually take 3-6 weeks. Web apps and SaaS MVPs often take 10-16 weeks. Larger platforms are scoped after discovery.",
  },
  {
    q: "What does it cost?",
    a: "Website, store and automation packages start from the prices listed on our pricing page. The final total depends on the pages, features and languages you need, and we confirm it in writing before work starts. Custom software and POS systems are quoted after a free scoping call.",
  },
  {
    q: "Can you improve an existing website or app?",
    a: "Yes. We can redesign, rebuild, optimize performance, improve UX, add features, or stabilize existing systems.",
  },
  {
    q: "Do you work with existing teams?",
    a: "Yes. We can embed with your team, collaborate with your designer or developer, or own the full delivery end-to-end.",
  },
];

const expectations = [
  "A practical reply within one business day",
  "A clear recommendation on next steps",
  "No pressure, no vague sales theater",
];

const serviceOptions = [
  "Custom Website Development",
  "Web Applications",
  "WordPress Websites",
  "Shopify & E-commerce",
  "Custom Software Solutions",
  "Inventory Management",
  "Other",
];

function buildMailto({
  name,
  email,
  company,
  service,
  message,
}: {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}) {
  const subject = encodeURIComponent(`Project brief from ${name || "Novalix website visitor"}`);
  const body = encodeURIComponent(
    [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : "",
      service ? `Service: ${service}` : "",
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return `mailto:hello@novalix.tech?subject=${subject}&body=${body}`;
}

export default function ContactPage() {
  return (
    <Suspense fallback={<ContactPageShell />}>
      <ContactPageContent />
    </Suspense>
  );
}

function ContactPageContent() {
  const searchParams = useSearchParams();
  const serviceFromUrl = searchParams.get("service") ?? "";
  const planFromUrl = (searchParams.get("plan") ?? "").slice(0, 80);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handle = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const budget = String(fd.get("budget") || "");
    const timeline = String(fd.get("timeline") || "");
    const name = String(fd.get("name") || "");
    const email = String(fd.get("email") || "");
    const company = String(fd.get("company") || "");
    const service = String(fd.get("service") || "");
    const message = String(fd.get("message") || "");
    const composedMessage = [
      message,
      planFromUrl ? `Plan selected on pricing page: ${planFromUrl}` : "",
      budget ? `Budget: ${budget}` : "",
      timeline ? `Timeline: ${timeline}` : "",
    ]
      .filter(Boolean)
      .join("\n\n")
      .slice(0, 2000);
    setLoading(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          service,
          message: composedMessage,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const result = (await response.json()) as { ok?: boolean; persisted?: boolean };

      if (result.persisted === false) {
        window.location.href = buildMailto({
          name,
          email,
          company,
          service,
          message: composedMessage,
        });
        toast.info("Email fallback opened. Send the draft so we receive your brief directly.");
        return;
      }

      setDone(true);
      toast.success("Message sent. We will be in touch within one business day.");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error(err);
      window.location.href = buildMailto({
        name,
        email,
        company,
        service,
        message: composedMessage,
      });
      toast.error("We could not reach the form service, so an email fallback was opened.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="nvx inner">
      <header className="in-hero">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <span>Contact</span>
          </nav>
          <p className="eyebrow">Contact</p>
          <h1>
            Tell us what you need to build, <span className="dim">improve, or automate.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              Share the problem and timeline. We reply with the right next step —{" "}
              <b>a practical reply within one business day</b>, with no pressure and no vague sales
              theater.
            </p>
            <div className="in-ctas">
              <a className="btn btn-red" href="#brief">
                Send a project brief <Chip />
              </a>
              <a
                className="btn btn-ghost"
                href={businessIdentity.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us now <Chip />
              </a>
            </div>
          </div>
        </div>
      </header>

      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="ct-grid">
            <div className="ct-left">
              <div data-rv>
                <p className="eyebrow">Talk to Novalix</p>
                <h2>One inbox, answered by the people who build.</h2>
                <p className="lede">
                  Prefer email or WhatsApp to a form? You can send the same brief directly and we
                  will reply from the same inbox.
                </p>
              </div>

              <div className="ct-rows" data-rv>
                <ContactRow
                  icon={Mail}
                  title="Email"
                  value={businessIdentity.email}
                  href={`mailto:${businessIdentity.email}`}
                />
                <ContactRow
                  icon={Phone}
                  title="WhatsApp · Pakistan"
                  value={businessIdentity.whatsapp.pakistan.phone}
                  sub="Asjad's own number — fastest reply"
                  href={businessIdentity.whatsappUrl}
                />
                <ContactRow
                  icon={Phone}
                  title="WhatsApp · Belgium"
                  value={businessIdentity.whatsapp.belgium.phone}
                  sub="Belgium business contact"
                  href={whatsappLink(
                    businessIdentity.whatsapp.belgium.digits,
                    "Hi Novalix, I'd like to discuss a project.",
                  )}
                />
                <ContactRow
                  icon={MapPin}
                  title={businessIdentity.addressLabel}
                  value={`${businessIdentity.cityFr}, ${businessIdentity.country}`}
                  sub={`${businessIdentity.streetAddress}, ${businessIdentity.postalCode} ${businessIdentity.cityFr}`}
                />
                <ContactRow
                  icon={ShieldCheck}
                  title="Best fit"
                  value="Websites, apps, automation, and custom software"
                />
              </div>

              <div className="ct-expect" data-rv>
                <p className="eyebrow">First response</p>
                <h3>Within one business day.</h3>
                <ul className="in-checks">
                  {expectations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="actions">
                  <a
                    className="btn btn-red"
                    href={businessIdentity.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        width={17}
                        height={17}
                        aria-hidden="true"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      WhatsApp us now
                    </span>
                    <Chip />
                  </a>
                  <a
                    className="btn btn-ghost"
                    href="mailto:hello@novalix.tech?subject=Project%20brief%20for%20Novalix"
                  >
                    Email project brief <Chip />
                  </a>
                </div>
              </div>
            </div>

            <div className="ct-card" id="brief" data-rv>
              <div className="head">
                <p className="eyebrow">Project brief</p>
                <h2>What are you trying to build?</h2>
                <p>
                  A few honest sentences beat a long specification. Tell us what you sell, where
                  your customers are and what isn&apos;t working today, and we&apos;ll come back
                  with a clear recommendation.
                </p>
              </div>
              <form onSubmit={handle} className="in-form">
                <div className="f2">
                  <Field label="Your name" name="name" required placeholder="Jane Doe" />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                  />
                </div>
                <div className="f2">
                  <Field label="Company" name="company" placeholder="Acme Co." />
                  <SelectField
                    label="Service interested in"
                    name="service"
                    options={serviceOptions}
                    defaultValue={serviceFromUrl}
                  />
                </div>
                <div className="f2">
                  <SelectField
                    label="Estimated budget"
                    name="budget"
                    options={[
                      "$500–$1,000",
                      "$1,000–$2,500",
                      "$2,500–$5,000",
                      "$5,000+",
                      "Not sure yet",
                    ]}
                  />
                  <Field label="Timeline" name="timeline" placeholder="Launch in 8 weeks" />
                </div>
                <label>
                  <span>
                    Project brief <span className="req">*</span>
                  </span>
                  <textarea
                    name="message"
                    defaultValue={
                      planFromUrl ? `I'm interested in the ${planFromUrl} plan. ` : undefined
                    }
                    required
                    minLength={10}
                    maxLength={1800}
                    rows={7}
                    placeholder="What are you trying to build? What problem should it solve? Any deadlines, integrations, or constraints we should know about?"
                  />
                </label>

                <button type="submit" disabled={loading || done} className="btn btn-red">
                  {loading ? (
                    <>
                      Sending{" "}
                      <span className="chip">
                        <Loader2 size={16} className="spin" />
                      </span>
                    </>
                  ) : done ? (
                    <>
                      Message sent{" "}
                      <span className="chip">
                        <CheckCircle2 size={16} />
                      </span>
                    </>
                  ) : (
                    <>
                      Send project brief <Chip />
                    </>
                  )}
                </button>
                <p className="fine">
                  No obligation, and no pressure if we aren&apos;t the right fit. We&apos;ll tell
                  you that plainly too.
                </p>
              </form>
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection>
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left">
              <p className="eyebrow" data-rv>
                Questions
              </p>
              <h2 className="fill">Frequently asked before a first call.</h2>
              <p data-rv>
                Timelines, cost and whether we can work with what you already have. Anything else,
                just ask in the brief.
              </p>
            </div>
            <div className="ct-faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>
                    <span>{f.q}</span>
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
    </div>
  );
}

function ContactPageShell() {
  return (
    <div className="nvx inner">
      <header className="in-hero">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>
            Tell us what you need to build, <span className="dim">improve, or automate.</span>
          </h1>
        </div>
      </header>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label>
      <span>
        {label}
        {required && <span className="req"> *</span>}
      </span>
      <input type={type} name={name} required={required} placeholder={placeholder} />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  defaultValue = "",
}: {
  label: string;
  name: string;
  options?: string[];
  defaultValue?: string;
}) {
  const values = options ?? serviceOptions;
  const selected = values.includes(defaultValue) ? defaultValue : "";

  return (
    <label>
      <span>{label}</span>
      <select name={name} defaultValue={selected}>
        <option value="">Select...</option>
        {values.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function ContactRow({
  icon: Icon,
  title,
  value,
  sub,
  href,
}: {
  icon: LucideIcon;
  title: string;
  value: string;
  sub?: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="ic">
        <Icon size={19} />
      </span>
      <span>
        <span className="k">{title}</span>
        <span className="v" style={{ display: "block" }}>
          {value}
        </span>
        {sub && (
          <span className="s" style={{ display: "block" }}>
            {sub}
          </span>
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="ct-row">
        {content}
      </a>
    );
  }

  return <div className="ct-row">{content}</div>;
}
