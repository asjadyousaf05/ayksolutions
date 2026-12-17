import {
  ArrowRight,
  Briefcase,
  Check,
  ChevronRight,
  Home,
  LayoutGrid,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Package,
  QrCode,
  ReceiptText,
} from "lucide-react";

/**
 * Hero visual — just one smartphone, with a complete Novalix mobile
 * website living inside it.
 *
 * The phone floats gently and the website inside it slowly scrolls
 * itself from hero to contact CTA, pauses, then scrolls back, so a
 * visitor actually sees the design rather than one frozen screen.
 * Hovering the phone pauses the scroll, and prefers-reduced-motion
 * turns both animations off (see .hero-phone in styles.css). There is
 * no panel, browser card or label competing with it — the phone sits
 * on the light hero background with one faint red glow behind it.
 *
 * Everything on the screen is real copy from this site: the services,
 * Dine3D, and the live Insights article. No invented stats, ratings,
 * clients or prices.
 */

const services = [
  {
    icon: ReceiptText,
    title: "POS Systems",
    body: "Dine-in, takeaway and delivery orders through one till.",
  },
  {
    icon: Package,
    title: "Cloud Inventory",
    body: "Stock, sales and warehouses tracked from anywhere.",
  },
  {
    icon: MonitorSmartphone,
    title: "Web Design & SEO",
    body: "Fast, mobile-first websites that bring enquiries.",
  },
];

const steps = [
  { n: "01", title: "Discovery", body: "Goals and scope" },
  { n: "02", title: "Design & build", body: "Reviewed with you" },
  { n: "03", title: "Launch", body: "Tested, then supported" },
];

const tabs = [
  { icon: Home, label: "Home", active: true },
  { icon: LayoutGrid, label: "Services", active: false },
  { icon: Briefcase, label: "Projects", active: false },
  { icon: MessageCircle, label: "Contact", active: false },
];

function Mark() {
  return (
    <span className="flex items-center gap-1.5 font-display text-[15px] font-bold tracking-tight text-[#101114]">
      <span className="grid h-6 w-6 place-items-center rounded-[7px] bg-[linear-gradient(135deg,#b8040b,#ff4d54)] font-display text-[14px] font-bold text-white">
        N
      </span>
      Novalix
    </span>
  );
}

export function HeroDeviceVisual() {
  return (
    <aside
      aria-label="A smartphone showing the Novalix mobile website, slowly scrolling through its services, Dine3D and Insights"
      className="relative flex justify-center py-4"
    >
      {/* One faint glow behind the phone — the only decoration */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(214,9,18,0.13),rgba(214,9,18,0.05)_45%,transparent_70%)]"
      />
      {/* Ground shadow, so the float reads as light rather than motion */}
      <div
        aria-hidden="true"
        className="hero-phone-shadow absolute bottom-1 left-1/2 h-[26px] w-[220px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(16,17,20,0.28),transparent_70%)] blur-[7px]"
      />

      <div
        aria-hidden="true"
        className="hero-phone relative h-[600px] w-[292px] flex-none rounded-[46px] bg-[linear-gradient(160deg,#45464c,#151518_28%,#2a2b30_68%,#0b0b0d)] p-[9px] shadow-[0_50px_90px_-18px_rgba(16,17,20,0.45),0_18px_36px_rgba(16,17,20,0.18),inset_0_0_0_1.5px_rgba(255,255,255,0.28)]"
      >
        {/* Side buttons */}
        <span className="absolute -right-[2.5px] top-[140px] h-[76px] w-[3px] rounded bg-[#33343a]" />
        <span className="absolute -left-[2.5px] top-[122px] h-[46px] w-[3px] rounded bg-[#33343a] shadow-[0_56px_0_#33343a]" />

        <div className="relative flex h-full flex-col overflow-hidden rounded-[38px] bg-white">
          {/* Dynamic island */}
          <span className="absolute left-1/2 top-[10px] z-20 h-[22px] w-[82px] -translate-x-1/2 rounded-full bg-[#0a0a0c]">
            <span className="absolute right-2.5 top-1.5 h-2 w-2 rounded-full bg-[#1e2a3d] shadow-[inset_0_0_2px_#4a6b9c]" />
          </span>

          {/* Status bar */}
          <div className="flex h-[30px] flex-none items-center justify-between px-[22px] pt-1 text-[11px] font-bold text-[#101114]">
            <span>9:41</span>
            <span className="flex items-center gap-[5px]">
              <svg width="15" height="10" viewBox="0 0 15 10" fill="currentColor">
                <rect x="0" y="7" width="2.5" height="3" rx="1" />
                <rect x="4" y="5" width="2.5" height="5" rx="1" />
                <rect x="8" y="2.5" width="2.5" height="7.5" rx="1" />
                <rect x="12" y="0" width="2.5" height="10" rx="1" />
              </svg>
              <svg
                width="14"
                height="10"
                viewBox="0 0 24 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              >
                <path d="M2 6c6-5 14-5 20 0M5.5 10c4-3.2 9-3.2 13 0" />
                <circle cx="12" cy="15" r="1.6" fill="currentColor" stroke="none" />
              </svg>
              <svg width="22" height="11" viewBox="0 0 25 12">
                <rect
                  x="0.7"
                  y="0.7"
                  width="20"
                  height="10.6"
                  rx="3.2"
                  fill="none"
                  stroke="currentColor"
                  opacity=".4"
                />
                <rect x="2.2" y="2.2" width="15" height="7.6" rx="1.8" fill="currentColor" />
                <path d="M23 4v4a2.2 2.2 0 0 0 0-4Z" fill="currentColor" opacity=".4" />
              </svg>
            </span>
          </div>

          {/* App header — stays put while the page scrolls under it */}
          <div className="z-10 flex h-[50px] flex-none items-center justify-between border-b border-[#eef1f5] bg-white/95 px-4">
            <Mark />
            <span className="flex items-center gap-2">
              <span className="rounded-full bg-[#101114] px-3 py-[6px] text-[10px] font-bold text-white">
                Start a Project
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-[10px] border border-[#e2e7ee] text-[#101114]">
                <Menu size={16} />
              </span>
            </span>
          </div>

          {/* ── The website, scrolling ─────────────────────────────── */}
          <div className="relative flex-1 overflow-hidden bg-[#fbfbfc]">
            <div className="hero-phone-scroll">
              {/* Hero */}
              <div className="bg-[radial-gradient(circle_at_110%_-10%,rgba(214,9,18,0.12),transparent_55%),linear-gradient(180deg,#ffffff,#f7f8fa)] px-[18px] pb-5 pt-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd7da] bg-[#fff1f2] px-[9px] py-[5px] text-[8.5px] font-extrabold uppercase tracking-[0.15em] text-primary">
                  <span className="h-[5px] w-[5px] rounded-full bg-primary" />
                  For growing businesses
                </span>
                <p className="mt-3 font-display text-[27px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#101114]">
                  Software built <span className="text-primary">around your business</span>
                </p>
                <p className="mt-2.5 text-[12px] leading-[1.6] text-[#646b76]">
                  POS, cloud inventory and websites that help your team serve customers faster —
                  clear scope, transparent pricing, support after launch.
                </p>
                <div className="mt-4 flex gap-2">
                  <span className="flex flex-[1.3] items-center justify-center gap-1 whitespace-nowrap rounded-[12px] bg-primary px-2 py-[11px] text-[11.5px] font-bold text-white shadow-[0_10px_20px_rgba(214,9,18,0.28)]">
                    Discuss Your Project <ArrowRight size={13} />
                  </span>
                  <span className="flex-1 whitespace-nowrap rounded-[12px] border-[1.5px] border-[#101114] bg-white px-2 py-[10px] text-center text-[11.5px] font-bold text-[#101114]">
                    View Work
                  </span>
                </div>

                {/* Product visual, built in CSS */}
                <div className="mt-5 overflow-hidden rounded-[18px] bg-[radial-gradient(circle_at_100%_0%,rgba(214,9,18,0.45),transparent_55%),linear-gradient(155deg,#202128,#0d0d0f)] p-4 text-white shadow-[0_20px_36px_rgba(16,17,20,0.25)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#ff8b91]">
                      One connected system
                    </span>
                    <span className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-[3px] text-[8.5px] font-bold">
                      <span className="h-[5px] w-[5px] rounded-full bg-[#3ddc84]" /> Live
                    </span>
                  </div>
                  <div className="mt-3.5 flex h-[64px] items-end gap-[7px]">
                    {[34, 52, 42, 66, 56, 82, 72, 100].map((h, i) => (
                      <span
                        key={i}
                        style={{ height: `${h}%` }}
                        className={`flex-1 rounded-t-[5px] ${
                          i === 7
                            ? "bg-[linear-gradient(180deg,#ff4d54,#c10610)]"
                            : "bg-white/[0.16]"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                    {["Orders", "Stock", "Website"].map((label) => (
                      <span
                        key={label}
                        className="flex items-center gap-1 text-[9.5px] font-bold text-white/85"
                      >
                        <Check size={11} strokeWidth={3} className="text-[#3ddc84]" /> {label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between px-1 text-[9.5px] font-extrabold tracking-wide text-[#9aa1ac]">
                  <span>REACT</span>
                  <span>NEXT.JS</span>
                  <span>SHOPIFY</span>
                  <span>WORDPRESS</span>
                  <span>STRIPE</span>
                </div>
              </div>

              {/* Services */}
              <div className="px-[18px] py-5">
                <p className="text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-primary">
                  What we build
                </p>
                <p className="mt-1.5 font-display text-[19px] font-semibold leading-tight tracking-[-0.02em] text-[#101114]">
                  Practical software, built for your workflows
                </p>
                <div className="mt-4 space-y-2.5">
                  {services.map(({ icon: Icon, title, body }) => (
                    <div
                      key={title}
                      className="flex items-center gap-3 rounded-[16px] border border-[#e6eaf0] bg-white p-3 shadow-[0_6px_16px_rgba(16,17,20,0.05)]"
                    >
                      <span className="grid h-10 w-10 flex-none place-items-center rounded-[12px] bg-[#fff1f2] text-primary">
                        <Icon size={19} />
                      </span>
                      <div>
                        <p className="text-[13px] font-extrabold leading-tight text-[#101114]">
                          {title}
                        </p>
                        <p className="mt-[3px] text-[10.5px] leading-[1.45] text-[#7c838e]">
                          {body}
                        </p>
                      </div>
                      <ChevronRight size={15} className="ml-auto flex-none text-[#c3c9d2]" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Dine3D showcase */}
              <div className="px-[18px] pb-5">
                <div className="overflow-hidden rounded-[20px] bg-[#101114] text-white shadow-[0_20px_36px_rgba(16,17,20,0.22)]">
                  <div className="bg-[radial-gradient(circle_at_105%_-20%,rgba(214,9,18,0.55),transparent_60%)] p-4 pb-3">
                    <p className="text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#ff8b91]">
                      Featured project
                    </p>
                    <p className="mt-1.5 font-display text-[21px] font-semibold tracking-[-0.02em]">
                      Dine3D
                    </p>
                    <p className="mt-1 text-[11px] leading-[1.55] text-white/70">
                      Our restaurant operating system — POS, kitchen displays, QR menus with dishes
                      in 3D, tables, stock and sales in one place.
                    </p>
                  </div>
                  <div className="space-y-2 px-4 pb-4">
                    {[
                      { icon: QrCode, label: "QR ordering", note: "From the table" },
                      {
                        icon: ReceiptText,
                        label: "Kitchen displays",
                        note: "Automatic",
                      },
                      {
                        icon: Package,
                        label: "Stock & sales",
                        note: "As you trade",
                      },
                    ].map(({ icon: Icon, label, note }) => (
                      <div
                        key={label}
                        className="flex items-center gap-2.5 rounded-[12px] bg-white/[0.07] px-3 py-2.5"
                      >
                        <Icon size={15} className="flex-none text-[#ff8b91]" />
                        <span className="text-[11px] font-bold">{label}</span>
                        <span className="ml-auto text-right text-[9px] font-semibold text-white/50">
                          {note}
                        </span>
                      </div>
                    ))}
                    <span className="flex items-center justify-center gap-1 rounded-[12px] bg-primary py-[11px] text-[11.5px] font-bold">
                      Explore Dine3D <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </div>

              {/* Process */}
              <div className="px-[18px] pb-5">
                <p className="text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-primary">
                  How we work
                </p>
                <p className="mt-1.5 font-display text-[19px] font-semibold tracking-[-0.02em] text-[#101114]">
                  From idea to launch
                </p>
                <div className="mt-4 space-y-0">
                  {steps.map(({ n, title, body }, i) => (
                    <div key={n} className="relative flex gap-3 pb-4 last:pb-0">
                      {i < steps.length - 1 && (
                        <span className="absolute left-[15px] top-8 h-[calc(100%-24px)] w-px bg-[#e6eaf0]" />
                      )}
                      <span className="z-10 grid h-[31px] w-[31px] flex-none place-items-center rounded-full border border-[#ffd7da] bg-[#fff1f2] text-[10px] font-extrabold text-primary">
                        {n}
                      </span>
                      <div className="pt-1">
                        <p className="text-[12.5px] font-extrabold leading-tight text-[#101114]">
                          {title}
                        </p>
                        <p className="mt-[2px] text-[10.5px] text-[#7c838e]">{body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Insights */}
              <div className="px-[18px] pb-5">
                <div className="rounded-[20px] border border-[#e6eaf0] bg-white p-4 shadow-[0_6px_16px_rgba(16,17,20,0.05)]">
                  <span className="rounded-full bg-[#fff1f2] px-2.5 py-[5px] text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-primary">
                    Insights · 6 min read
                  </span>
                  <p className="mt-3 font-display text-[16px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#101114]">
                    Five signs your website is costing you customers
                  </p>
                  <p className="mt-1.5 text-[11px] leading-[1.55] text-[#7c838e]">
                    Common problems that quietly drive potential customers away — and practical ways
                    to fix each one.
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-extrabold text-primary">
                    Read the article <ArrowRight size={13} />
                  </span>
                </div>
              </div>

              {/* Contact CTA + footer */}
              <div className="px-[18px] pb-6">
                <div className="rounded-[20px] bg-[radial-gradient(circle_at_110%_-30%,rgba(255,255,255,0.28),transparent_55%),linear-gradient(150deg,#e00a13,#a8030a)] p-4 text-center text-white shadow-[0_20px_36px_rgba(214,9,18,0.3)]">
                  <p className="font-display text-[18px] font-semibold leading-[1.2] tracking-[-0.02em]">
                    Let&apos;s build what your business needs
                  </p>
                  <p className="mx-auto mt-1.5 max-w-[200px] text-[11px] leading-[1.55] text-white/85">
                    Tell us what you need, and we&apos;ll help define the next step.
                  </p>
                  <span className="mt-3.5 inline-block rounded-[12px] bg-white px-5 py-[11px] text-[11.5px] font-extrabold text-[#b8040b]">
                    Start Your Project
                  </span>
                </div>
                <div className="flex items-center justify-between px-1 pt-4 text-[9px] font-bold text-[#9aa1ac]">
                  <span>© Novalix</span>
                  <span>novalix.tech</span>
                </div>
              </div>
            </div>

            {/* Soft fade where the page passes under the header */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-[linear-gradient(180deg,rgba(16,17,20,0.07),transparent)]" />
          </div>

          {/* Bottom navigation */}
          <div className="z-10 flex h-[60px] flex-none justify-around border-t border-[#e8ecf1] bg-white px-2 pb-4 pt-2">
            {tabs.map(({ icon: Icon, label, active }) => (
              <span
                key={label}
                className={`flex flex-col items-center gap-[3px] text-[8.5px] font-bold ${
                  active ? "text-primary" : "text-[#9aa1ac]"
                }`}
              >
                <Icon size={18} />
                {label}
              </span>
            ))}
          </div>

          <span className="absolute bottom-[5px] left-1/2 z-20 h-1 w-24 -translate-x-1/2 rounded-full bg-[#101114]/85" />
        </div>
      </div>
    </aside>
  );
}
