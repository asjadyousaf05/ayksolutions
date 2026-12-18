import {
  ArrowRight,
  Bell,
  Briefcase,
  CalendarCheck,
  Check,
  ChevronDown,
  ClipboardList,
  Download,
  Heart,
  Image as ImageIcon,
  LayoutDashboard,
  LayoutGrid,
  Link,
  List,
  Lock,
  Mail,
  Minus,
  MonitorSmartphone,
  MousePointerClick,
  Package,
  Phone,
  Play,
  Plus,
  Quote,
  ReceiptText,
  Redo2,
  RefreshCw,
  ScanBarcode,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  TextAlignStart,
  TrendingUp,
  TriangleAlert,
  Truck,
  Type,
  Undo2,
  UserCheck,
  UserPlus,
  Users,
  Warehouse,
  Wrench,
} from "lucide-react";
import type { ComponentType } from "react";

/**
 * Service hero visuals — one code-built device per service, in the
 * same spirit as the homepage phone in HeroDeviceVisual.
 *
 * Each device floats gently with one faint red glow behind it, and a
 * real interface lives inside it, playing a short, calm story on a
 * 12–16s loop:
 *
 * - custom-websites: a laptop whose site scrolls hero → services →
 *   enquiry form, fills the form in, sends it, scrolls home.
 * - web-apps: a portal dashboard; the chart draws itself, a live
 *   update lands, and a task crosses the board into Done.
 * - wordpress: the block editor; the inserter opens, a services
 *   block joins the page, then Publish puts it live.
 * - shopify-ecommerce: one phone, one purchase — product, cart
 *   drawer, quantity stepped up, checkout, confirmation.
 * - custom-software: a workflow on a dark canvas, a pulse ticking
 *   off order → stock → approval → invoice → email → dashboard.
 * - inventory: a scanner reading a barcode while the stock
 *   dashboard updates the row and raises a low-stock alert.
 *
 * The scenes are drawn with the `.svc-` classes in styles.css
 * (design and animation together, so the standalone preview in
 * preview/service-heroes-preview.html uses exactly the same CSS).
 * Hovering pauses the story so a visitor can read it, and
 * prefers-reduced-motion stills every scene on a complete frame.
 * Everything on the screens is neutral demo UI — generic item
 * names, SKUs and quantities, with no invented revenue, ratings,
 * clients or prices. The whole canvas is aria-hidden; the aside
 * carries the description instead.
 *
 * On the restyled detail pages the device sits in a glass panel on the
 * dark hero (src/app/services/services.css). That file also restates the
 * devices' margin/padding under .nvx, because the .svc- block in
 * styles.css lives in @layer utilities and the unlayered .nvx reset
 * would otherwise strip the spacing out of every screen.
 */

/**
 * The professional photo for each service, shared by the listing rows and
 * the detail-page intro so the two can't drift apart. Same pictures,
 * alt text and captions as the homepage accordion.
 */
export const servicePhotos: Record<string, { src: string; alt: string; caption: string }> = {
  "custom-websites": {
    src: "/home/svc-websites.jpg",
    alt: "A designer reviewing a business website on a large monitor and phone",
    caption: "Custom websites · Enquiry-first",
  },
  "web-apps": {
    src: "/home/svc-webapps.jpg",
    alt: "A team using a business dashboard on laptops",
    caption: "Web applications · Portals & dashboards",
  },
  wordpress: {
    src: "/home/svc-wordpress.jpg",
    alt: "An editor publishing a blog article",
    caption: "WordPress · Yours to edit",
  },
  "shopify-ecommerce": {
    src: "/home/svc-ecommerce.jpg",
    alt: "A premium online store packing an order",
    caption: "Shopify & e-commerce · Selling online",
  },
  "custom-software": {
    src: "/home/svc-software.jpg",
    alt: "An operations team reviewing workflow software on a large display",
    caption: "Custom software · Built around you",
  },
  inventory: {
    src: "/home/svc-inventory.jpg",
    alt: "A worker scanning stock in a modern warehouse",
    caption: "Inventory & POS · Stock that agrees",
  },
};

function CustomWebsitesVisual() {
  return (
    <>
      <div className="svc-laptop">
        <div className="svc-lid">
          <div className="svc-screen">
            <div className="svc-chrome">
              <span className="svc-dots">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span className="svc-url">
                <Lock className="svc-ic" />
                yourbusiness.com
              </span>
              <RefreshCw className="svc-ic" />
            </div>
            <div className="svc-site-nav">
              <span className="svc-site-logo">
                yourbrand<b>.</b>
              </span>
              <span>Services</span>
              <span>Work</span>
              <span>About</span>
              <span>Contact</span>
              <span className="svc-nav-cta">Get a quote</span>
            </div>
            <div className="svc-site-view">
              <div className="svc-site-scroll">
                <div className="svc-site-hero">
                  <div>
                    <span className="svc-eyebrow">
                      <i></i>Now booking new projects
                    </span>
                    <p className="svc-site-h">
                      A website that turns visits into <span>enquiries.</span>
                    </p>
                    <p className="svc-site-p">
                      Fast on every phone, and built around the one action you want visitors to
                      take.
                    </p>
                    <div className="svc-btn-row">
                      <span className="svc-btn-red">
                        Get a quote <ArrowRight className="svc-ic" />
                      </span>
                      <span className="svc-btn-line">Our services</span>
                    </div>
                  </div>
                  <div className="svc-shopfront">
                    <span className="sun"></span>
                    <div className="building">
                      <span className="sign">YOURBRAND</span>
                      <span className="awning"></span>
                      <span className="window"></span>
                      <span className="door"></span>
                    </div>
                    <span className="open">
                      <i></i>Open today
                    </span>
                  </div>
                </div>
                <div className="svc-site-services">
                  <p className="svc-site-kicker">What we do</p>
                  <p className="svc-site-h2">Everything your site needs, handled</p>
                  <div className="svc-service-grid">
                    <div className="svc-service-card">
                      <span className="tile">
                        <MonitorSmartphone className="svc-ic-lg" />
                      </span>
                      <p className="svc-h4">Web design</p>
                      <p>Designed around your customers, not a template.</p>
                    </div>
                    <div className="svc-service-card">
                      <span className="tile">
                        <Search className="svc-ic-lg" />
                      </span>
                      <p className="svc-h4">SEO &amp; blogs</p>
                      <p>Pages Google can read, and content worth ranking.</p>
                    </div>
                    <div className="svc-service-card">
                      <span className="tile">
                        <ShieldCheck className="svc-ic-lg" />
                      </span>
                      <p className="svc-h4">Care &amp; support</p>
                      <p>Updates, backups and a person who answers.</p>
                    </div>
                  </div>
                </div>
                <div className="svc-site-form">
                  <div className="svc-form-copy">
                    <p className="svc-site-kicker">Start a project</p>
                    <p className="svc-site-h2">Tell us what you need</p>
                    <p>
                      Two minutes now saves a week of emails. We will reply with the next step, not
                      a sales script.
                    </p>
                    <span className="svc-contact-row">
                      <Mail className="svc-ic" />
                      hello@yourbusiness.com
                    </span>
                    <span className="svc-contact-row">
                      <Phone className="svc-ic" />
                      Call or WhatsApp
                    </span>
                  </div>
                  <div className="svc-form-card">
                    <div className="svc-field f1">
                      <span className="svc-field-label">Your name</span>
                      <div className="svc-input">
                        <span className="ph">Full name</span>
                        <span className="typed">Alex Morgan</span>
                      </div>
                    </div>
                    <div className="svc-field f2">
                      <span className="svc-field-label">Email</span>
                      <div className="svc-input">
                        <span className="ph">you@example.com</span>
                        <span className="typed">alex@example.com</span>
                      </div>
                    </div>
                    <div className="svc-field f3">
                      <span className="svc-field-label">What do you need?</span>
                      <div className="svc-input">
                        <span className="ph">A few sentences is plenty</span>
                        <span className="typed">We need a new website…</span>
                      </div>
                    </div>
                    <div className="svc-send">
                      <span className="go">
                        Send enquiry <ArrowRight className="svc-ic" />
                      </span>
                      <span className="done">
                        <Check className="svc-ic" /> Enquiry sent
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="svc-laptop-base"></div>
      </div>
    </>
  );
}

function WebAppsVisual() {
  return (
    <>
      <div className="svc-win svc-app">
        <div className="svc-side">
          <div className="svc-side-brand">
            <span className="svc-mark">N</span>Portal
          </div>
          <div className="svc-side-nav">
            <span className="on">
              <LayoutDashboard className="svc-ic" />
              Overview
            </span>
            <span>
              <Briefcase className="svc-ic" />
              Projects<i>8</i>
            </span>
            <span>
              <Users className="svc-ic" />
              Customers
            </span>
            <span>
              <ReceiptText className="svc-ic" />
              Invoices
            </span>
            <span>
              <TrendingUp className="svc-ic" />
              Reports
            </span>
            <span>
              <Settings className="svc-ic" />
              Settings
            </span>
          </div>
          <div className="svc-side-user">
            <span className="svc-avatar">AM</span>
            <span>
              <b>Alex M.</b>
              <small>Admin</small>
            </span>
          </div>
        </div>
        <div className="svc-main">
          <div className="svc-topbar">
            <p className="svc-h3">Overview</p>
            <span className="svc-search">
              <Search className="svc-ic" />
              Search…
            </span>
            <span className="svc-bell">
              <Bell className="svc-ic" />
              <i></i>
            </span>
            <span className="svc-avatar">AM</span>
          </div>
          <div className="svc-content">
            <div className="svc-row">
              <div className="svc-panel svc-chart">
                <div className="svc-panel-h">
                  Activity <small>This week</small>
                </div>
                <div className="svc-bars">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <div className="svc-days">
                  <span>M</span>
                  <span>T</span>
                  <span>W</span>
                  <span>T</span>
                  <span>F</span>
                  <span>S</span>
                  <span>Today</span>
                </div>
              </div>
              <div className="svc-panel svc-feed">
                <div className="svc-panel-h">
                  Live updates{" "}
                  <small className="live">
                    <i></i>Live
                  </small>
                </div>
                <ul>
                  <li className="new">
                    <span className="tile">
                      <Download className="svc-ic" />
                    </span>
                    Report exported<small>now</small>
                  </li>
                  <li>
                    <span className="tile">
                      <Check className="svc-ic" />
                    </span>
                    Invoice approved<small>12m</small>
                  </li>
                  <li>
                    <span className="tile">
                      <UserPlus className="svc-ic" />
                    </span>
                    Customer added<small>1h</small>
                  </li>
                </ul>
              </div>
            </div>
            <div className="svc-board">
              <div className="svc-col">
                <p className="svc-h4">
                  <i></i>To do<small>2</small>
                </p>
                <div className="svc-task">
                  <span className="tag">Booking</span>
                  <p>Calendar page</p>
                </div>
                <div className="svc-task">
                  <span className="tag">Email</span>
                  <p>Reminder templates</p>
                </div>
              </div>
              <div className="svc-col doing">
                <p className="svc-h4">
                  <i></i>In progress<small>2</small>
                </p>
                <div className="svc-slot" style={{ opacity: 0.55 }}></div>
                <div className="svc-task" style={{ marginTop: "6px" }}>
                  <span className="tag">Reports</span>
                  <p>CSV export</p>
                </div>
              </div>
              <div className="svc-col done">
                <p className="svc-h4">
                  <i></i>Done<small>1</small>
                </p>
                <div className="svc-task">
                  <span className="tag green">Access</span>
                  <p>Login &amp; roles</p>
                </div>
                <div className="svc-slot"></div>
              </div>
              <div className="svc-task moving">
                <span className="tag red">Client portal</span>
                <p>Dashboard home</p>
                <span className="svc-checkdot">
                  <Check className="svc-ic" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function WordPressVisual() {
  return (
    <>
      <div className="svc-win svc-wp">
        <div className="svc-chrome">
          <span className="svc-dots">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <span className="svc-url">
            <Lock className="svc-ic" />
            yourbusiness.com/wp-admin
          </span>
          <RefreshCw className="svc-ic" />
        </div>
        <div className="svc-wp-bar">
          <span className="svc-wp-logo">W</span>
          <span className="svc-wp-tool svc-wp-plus">
            <Plus className="svc-ic-lg" />
          </span>
          <span className="svc-wp-tool">
            <Undo2 className="svc-ic-lg" />
          </span>
          <span className="svc-wp-tool dim">
            <Redo2 className="svc-ic-lg" />
          </span>
          <span className="svc-wp-page-name">
            Homepage<small>Edit page</small>
          </span>
          <span className="svc-wp-preview">Preview</span>
          <span className="svc-wp-publish">
            <span className="go">Publish</span>
            <span className="done">
              <Check className="svc-ic" />
              Published
            </span>
          </span>
        </div>
        <div className="svc-wp-body">
          <div className="svc-wp-canvas">
            <p className="svc-wp-title">Home</p>
            <p className="svc-wp-h">Services your customers can book online</p>
            <p className="svc-wp-p">
              Pick a time that suits you, tell us what you need, and we will confirm by email — no
              phone tag, no waiting on hold.
            </p>
            <div className="svc-wp-img">
              <span>
                Book an appointment<small>Same-week times, confirmed by email</small>
              </span>
            </div>
            <div className="svc-wp-new">
              <div className="svc-wp-addline">
                <i>
                  <Plus className="svc-ic" />
                </i>
                Type / to add a block
              </div>
              <div className="svc-wp-block">
                <div className="svc-wp-toolbar">
                  <span className="on">
                    <LayoutGrid className="svc-ic" />
                  </span>
                  <span>B</span>
                  <span>
                    <em>I</em>
                  </span>
                  <span>
                    <Link className="svc-ic" />
                  </span>
                  <span>
                    <TextAlignStart className="svc-ic" />
                  </span>
                </div>
                <p className="svc-h4">Our services</p>
                <div className="svc-wp-cols">
                  <div>
                    <span className="tile">
                      <CalendarCheck className="svc-ic" />
                    </span>
                    Consultations
                  </div>
                  <div>
                    <span className="tile">
                      <Wrench className="svc-ic" />
                    </span>
                    Repairs
                  </div>
                  <div>
                    <span className="tile">
                      <ClipboardList className="svc-ic" />
                    </span>
                    Maintenance
                  </div>
                </div>
              </div>
            </div>
            <div className="svc-inserter">
              <div className="find">
                <Search className="svc-ic" />
                Search blocks
              </div>
              <div className="svc-inserter-grid">
                <span>
                  <Type className="svc-ic" />
                  Heading
                </span>
                <span>
                  <ImageIcon className="svc-ic" />
                  Image
                </span>
                <span className="pick">
                  <LayoutGrid className="svc-ic" />
                  Columns
                </span>
                <span>
                  <MousePointerClick className="svc-ic" />
                  Buttons
                </span>
                <span>
                  <Quote className="svc-ic" />
                  Quote
                </span>
                <span>
                  <List className="svc-ic" />
                  List
                </span>
              </div>
            </div>
          </div>
          <div className="svc-wp-side">
            <div className="svc-wp-tabs">
              <span className="on">Page</span>
              <span>Block</span>
            </div>
            <div className="svc-wp-sec">
              <p className="svc-h4">Summary</p>
              <div className="svc-wp-row">
                Status
                <span className="svc-wp-status">
                  <span className="draft">Draft</span>
                  <span className="live">Published</span>
                </span>
              </div>
              <div className="svc-wp-row">
                URL<b>yoursite.com</b>
              </div>
              <div className="svc-wp-row">
                Author<b>Your team</b>
              </div>
            </div>
            <div className="svc-wp-sec">
              <p className="svc-h4">
                Featured image <ChevronDown className="svc-ic" />
              </p>
              <div className="svc-wp-thumb"></div>
            </div>
            <div className="svc-wp-sec">
              <div className="svc-wp-row" style={{ marginTop: 0 }}>
                Comments<span className="svc-wp-toggle"></span>
              </div>
              <div className="svc-wp-row">
                SEO checks<b>Passed</b>
              </div>
            </div>
          </div>
          <div className="svc-toast">
            <span className="svc-checkdot">
              <Check className="svc-ic" />
            </span>
            Page published. <a>View page</a>
          </div>
        </div>
      </div>
    </>
  );
}

function ShopifyVisual() {
  return (
    <>
      <div className="svc-phone">
        <div className="svc-phone-screen">
          <span className="svc-island"></span>
          <div className="svc-statusbar">
            <span>9:41</span>
            <span className="icons">
              <svg width="14" height="9" viewBox="0 0 15 10" fill="currentColor">
                <rect x="0" y="7" width="2.5" height="3" rx="1"></rect>
                <rect x="4" y="5" width="2.5" height="5" rx="1"></rect>
                <rect x="8" y="2.5" width="2.5" height="7.5" rx="1"></rect>
                <rect x="12" y="0" width="2.5" height="10" rx="1"></rect>
              </svg>
              <svg width="20" height="10" viewBox="0 0 25 12">
                <rect
                  x="0.7"
                  y="0.7"
                  width="20"
                  height="10.6"
                  rx="3.2"
                  fill="none"
                  stroke="currentColor"
                  opacity=".4"
                ></rect>
                <rect x="2.2" y="2.2" width="15" height="7.6" rx="1.8" fill="currentColor"></rect>
              </svg>
            </span>
          </div>
          <div className="svc-shop-head">
            <span className="svc-site-logo">
              yourstore<b>.</b>
            </span>
            <span className="spacer"></span>
            <Search className="svc-ic-lg" />
            <span className="svc-bag">
              <ShoppingBag className="svc-ic-lg" />
              <i>1</i>
            </span>
          </div>
          <div className="svc-product">
            <p className="svc-crumb">Home / Ceramics / Vases</p>
            <div className="svc-vase-scene">
              <span className="arch"></span>
              <span className="stem a"></span>
              <span className="stem b"></span>
              <span className="stem c"></span>
              <span className="shelf"></span>
              <span className="svc-vase"></span>
              <span className="heart">
                <Heart className="svc-ic" />
              </span>
            </div>
            <div className="svc-dots-row">
              <i className="on"></i>
              <i></i>
              <i></i>
              <i></i>
            </div>
            <p className="svc-h3">Stoneware vase</p>
            <p className="sub">Matte clay · Hand-finished · In stock</p>
            <div className="svc-option">
              Size <span>Small</span>
              <span className="on">Medium</span>
              <span>Large</span>
            </div>
            <p className="svc-ship-note">
              <Truck className="svc-ic" />
              Dispatched in 1–2 business days
            </p>
          </div>
          <div className="svc-add">
            <span className="go">
              <ShoppingBag className="svc-ic" />
              Add to cart
            </span>
            <span className="done">
              <Check className="svc-ic" />
              Added to cart
            </span>
          </div>
          <div className="svc-scrim"></div>
          <div className="svc-drawer">
            <div className="grab"></div>
            <p className="svc-h4">
              Your cart <small>Free returns</small>
            </p>
            <div className="svc-cart-item">
              <span className="svc-thumb">
                <span className="svc-vase"></span>
              </span>
              <span>
                <b>Stoneware vase</b>
                <small>Matte clay · Medium</small>
              </span>
              <span className="svc-qty">
                <i>
                  <Minus className="svc-ic" />
                </i>
                <span className="svc-swap">
                  <span className="n1">1</span>
                  <span className="n2">2</span>
                </span>
                <i className="plus">
                  <Plus className="svc-ic" />
                </i>
              </span>
            </div>
            <p className="svc-cart-note">
              <Truck className="svc-ic" />
              Shipping calculated at checkout
            </p>
            <div className="svc-checkout">
              <Lock className="svc-ic" />
              Checkout
            </div>
            <p className="svc-pay-row">CARDS · APPLE PAY · GOOGLE PAY</p>
          </div>
          <div className="svc-confirmed">
            <span className="svc-big-check">
              <Check className="svc-ic" />
            </span>
            <p className="svc-h3">Order confirmed</p>
            <p>Thank you — we have emailed your receipt, and your order is being packed.</p>
            <div className="svc-cart-item">
              <span className="svc-thumb">
                <span className="svc-vase"></span>
              </span>
              <span>
                <b>Stoneware vase × 2</b>
                <small>Matte clay · Medium</small>
                <small>Arriving this week</small>
              </span>
            </div>
          </div>
          <span className="svc-homebar"></span>
        </div>
      </div>
    </>
  );
}

function CustomSoftwareVisual() {
  return (
    <>
      <div className="svc-win svc-flow">
        <div className="svc-flow-bar">
          <span className="svc-dots">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <span>
            Operations / <b>Workflows</b>
          </span>
          <span className="svc-run">
            <Play className="svc-ic" />
            Run workflow
          </span>
        </div>
        <div className="svc-flow-head">
          <div>
            <p className="svc-h3">New order</p>
            <small>From checkout to invoice, without retyping</small>
          </div>
          <span className="svc-auto">
            <i></i>Runs automatically
          </span>
        </div>
        <div className="svc-flow-canvas">
          <span className="svc-wire h w1"></span>
          <span className="svc-wire v w2"></span>
          <span className="svc-wire h w3"></span>
          <span className="svc-pulse"></span>
          <div className="svc-node n1">
            <span className="tile">
              <ShoppingCart className="svc-ic" />
            </span>
            <b>New order</b>
            <small>Online store</small>
            <span className="svc-checkdot">
              <Check className="svc-ic" />
            </span>
          </div>
          <div className="svc-node n2">
            <span className="tile">
              <Package className="svc-ic" />
            </span>
            <b>Check stock</b>
            <small>Inventory</small>
            <span className="svc-checkdot">
              <Check className="svc-ic" />
            </span>
          </div>
          <div className="svc-node n3">
            <span className="tile">
              <UserCheck className="svc-ic" />
            </span>
            <b>Approval</b>
            <small>Manager</small>
            <span className="svc-checkdot">
              <Check className="svc-ic" />
            </span>
          </div>
          <div className="svc-node n4">
            <span className="tile">
              <ReceiptText className="svc-ic" />
            </span>
            <b>Create invoice</b>
            <small>Accounting</small>
            <span className="svc-checkdot">
              <Check className="svc-ic" />
            </span>
          </div>
          <div className="svc-node n5">
            <span className="tile">
              <Mail className="svc-ic" />
            </span>
            <b>Email customer</b>
            <small>Confirmation</small>
            <span className="svc-checkdot">
              <Check className="svc-ic" />
            </span>
          </div>
          <div className="svc-node n6">
            <span className="tile">
              <LayoutDashboard className="svc-ic" />
            </span>
            <b>Update dashboard</b>
            <small>Reports</small>
            <span className="svc-checkdot">
              <Check className="svc-ic" />
            </span>
          </div>
        </div>
        <div className="svc-flow-foot">
          <span className="sync">
            <RefreshCw className="svc-ic" />
          </span>
          Store · Inventory · Accounting · Email
          <b>In sync</b>
        </div>
      </div>
    </>
  );
}

function InventoryVisual() {
  return (
    <>
      <div className="svc-win svc-stock">
        <div className="svc-stock-head">
          <span className="svc-mark">
            <Package className="svc-ic" />
          </span>
          <p className="svc-h3">Inventory</p>
          <span className="svc-warehouse">
            <Warehouse className="svc-ic" />
            Main warehouse <ChevronDown className="svc-ic" />
          </span>
        </div>
        <div className="svc-stock-cols">
          <span>Item</span>
          <span>Stock level</span>
          <span></span>
        </div>
        <div className="svc-stock-row hit">
          <span className="svc-stock-item">
            <span className="svc-swatch vase">
              <span className="svc-vase"></span>
            </span>
            <span>
              <b>Stoneware vase</b>
              <small>SKU-1042 · Ceramics</small>
            </span>
          </span>
          <span className="svc-level">
            <span className="svc-meter">
              <i className="grow"></i>
            </span>
            <span className="svc-swap">
              <span className="n1">24</span>
              <span className="n2">36</span>
            </span>
          </span>
          <span className="svc-state">In stock</span>
        </div>
        <div className="svc-stock-row">
          <span className="svc-stock-item">
            <span className="svc-swatch tote"></span>
            <span>
              <b>Linen tote</b>
              <small>SKU-2210 · Textiles</small>
            </span>
          </span>
          <span className="svc-level">
            <span className="svc-meter">
              <i style={{ width: "78%" }}></i>
            </span>
            58
          </span>
          <span className="svc-state">In stock</span>
        </div>
        <div className="svc-stock-row">
          <span className="svc-stock-item">
            <span className="svc-swatch glass"></span>
            <span>
              <b>Glass tumbler</b>
              <small>SKU-3105 · Glassware</small>
            </span>
          </span>
          <span className="svc-level">
            <span className="svc-meter">
              <i className="low" style={{ width: "12%" }}></i>
            </span>
            6
          </span>
          <span className="svc-state low">Low stock</span>
        </div>
        <div className="svc-stock-row">
          <span className="svc-stock-item">
            <span className="svc-swatch throw"></span>
            <span>
              <b>Cotton throw</b>
              <small>SKU-2277 · Textiles</small>
            </span>
          </span>
          <span className="svc-level">
            <span className="svc-meter">
              <i style={{ width: "52%" }}></i>
            </span>
            31
          </span>
          <span className="svc-state">In stock</span>
        </div>
        <div className="svc-alert">
          <span className="tile">
            <TriangleAlert className="svc-ic-lg" />
          </span>
          <span>
            <b>Glass tumbler is running low</b>
            <small>6 left in the main warehouse</small>
          </span>
          <span className="reorder">Reorder</span>
        </div>
      </div>
      <div className="svc-scanner">
        <div className="speaker"></div>
        <div className="svc-scanner-screen">
          <div className="svc-scanner-head">
            Receiving <small>Bay 2</small>
          </div>
          <div className="svc-viewfinder">
            <div className="svc-label">
              <b>STONEWARE VASE</b>
              <div className="svc-barcode"></div>
              <small>SKU-1042</small>
            </div>
            <span className="svc-corner tl"></span>
            <span className="svc-corner tr"></span>
            <span className="svc-corner bl"></span>
            <span className="svc-corner br"></span>
            <span className="svc-scanline"></span>
            <span className="svc-scanned">
              <span className="svc-checkdot">
                <Check className="svc-ic" />
              </span>
            </span>
          </div>
          <div className="svc-scanner-info">
            <div className="waiting">Point the scanner at the box label…</div>
            <div className="found">
              <b>Stoneware vase</b>
              <small>SKU-1042 · Matte clay, medium</small>
              <span className="qty-line">
                Box of 12 <Check className="svc-ic" />
              </span>
            </div>
          </div>
          <div className="svc-scan-recent">
            Earlier today<b>Linen tote × 20 · Bay 2</b>
          </div>
        </div>
        <div className="svc-trigger">
          <ScanBarcode className="svc-ic" />
          SCAN
        </div>
      </div>
    </>
  );
}

const scenes: Record<string, { description: string; Visual: ComponentType }> = {
  "custom-websites": {
    description:
      "a laptop whose website scrolls from its hero to its services, then fills in and sends the enquiry form",
    Visual: CustomWebsitesVisual,
  },
  "web-apps": {
    description:
      "a client portal dashboard where the activity chart updates, a live update arrives, and a task moves across the board into Done",
    Visual: WebAppsVisual,
  },
  wordpress: {
    description:
      "the WordPress block editor adding a services block to a homepage, then publishing the page",
    Visual: WordPressVisual,
  },
  "shopify-ecommerce": {
    description:
      "a phone storefront where a vase is added to the cart, the quantity is stepped up, and checkout ends in an order confirmation",
    Visual: ShopifyVisual,
  },
  "custom-software": {
    description:
      "an automated workflow running from a new order through stock, approval and invoice to the customer email",
    Visual: CustomSoftwareVisual,
  },
  inventory: {
    description:
      "a warehouse scanner reading a box barcode while the inventory dashboard updates the stock level and raises a low-stock alert",
    Visual: InventoryVisual,
  },
};

export function ServiceHeroVisual({ slug, title }: { slug: string; title: string }) {
  const { description, Visual } = scenes[slug] ?? scenes["custom-websites"];

  return (
    <aside aria-label={`Animated illustration for ${title}: ${description}`} className="svc-stage">
      <div className="svc-fit">
        <div className="svc-canvas" aria-hidden="true">
          {/* One faint glow behind the device — the only decoration */}
          <div className="svc-glow" />
          <div className="svc-floor" />
          <div className="svc-float">
            <Visual />
          </div>
        </div>
      </div>
    </aside>
  );
}
