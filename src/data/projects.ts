/**
 * Single source of truth for every project.
 *
 * Rules for this file:
 *  - Only verified facts (user-supplied, the CV, or visible in real assets).
 *  - Anything unknown is NOT written here. It is listed in `missing`, and the
 *    case study shows an "Information required" marker for it.
 *  - Never add metrics, research, testimonials, dates or technologies that
 *    haven't been confirmed.
 */

export type ProjectKind = "client" | "personal";

export type ProjectImage = {
  /** Path under /public. */
  src: string;
  alt: string;
  caption?: string;
  /** CSS object-position when cropped (e.g. "left top" keeps a sidebar). */
  focus?: string;
  /** Pixel size. When set on a cover, the case-study hero uses its true proportions instead of 16:9. */
  width?: number;
  height?: number;
};

export type ProjectLink = {
  label: string;
  href: string;
};

/**
 * Case study content. Every field is optional: leave it out until the real
 * material exists. Do not fill with generic text.
 */
export type CaseStudyContent = {
  introduction?: string[];
  context?: string[];
  challenge?: string[];
  goals?: string[];
  approach?: string[];
  process?: { title: string; text: string }[];
  /** Information architecture / user flows — shown only when provided. */
  flows?: ProjectImage[];
  /** Wireframes — shown only when provided. */
  wireframes?: ProjectImage[];
  visualDesign?: string[];
  /** Key product features, shown as a grid. */
  features?: { title: string; text: string }[];
  outcome?: string[];
};

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  category: string;
  /** What the work covered, e.g. "UI/UX Design". */
  scope?: string;
  /** One-line summary used on cards. */
  description: string;
  /** Short overview paragraph for the case study header (verified only). */
  overview?: string;
  /** My role, e.g. "UI/UX Design". */
  role: string;
  /** Contribution points — only facts from the CV or the user. */
  contribution: string[];
  /** Live website and/or Behance case study. */
  links: ProjectLink[];
  /** Verified delivery status, if known. */
  deliveryStatus?: string;
  cover?: ProjectImage;
  /** Final interface screens, most important first. */
  gallery: ProjectImage[];
  /** Verified information available for this project. */
  available: string[];
  /** Information still required before the case study can be written. */
  missing: string[];
  /** Only set when verified. */
  year?: string;
  caseStudy?: CaseStudyContent;
};

export const kindLabel: Record<ProjectKind, string> = {
  client: "Client Project",
  personal: "Personal Project",
};

const img = (folder: string, file: string, alt: string, extra?: Partial<ProjectImage>): ProjectImage => ({
  src: `/images/projects/${folder}/${file}`,
  alt,
  ...extra,
});

/** Items every case study still needs from the author. */
const NARRATIVE_MISSING = [
  "Project context and background",
  "Design challenge",
  "Goals",
  "Design process",
  "Information architecture / user flows (if available)",
  "Wireframes (if available)",
  "Visual design notes",
  "Outcome and delivery status",
];

const sports = "sports-management";
const nexa = "nexapos";
const pf = "propertyflow";
const bal = "baladna";
const soft = "softone";
const ps = "playsphere";

export const projects: Project[] = [
  {
    slug: "baladna",
    title: "Baladna Offer Mart",
    kind: "client",
    category: "Mobile Application",
    scope: "UI/UX Design & Full-Stack Development",
    description:
      "A supermarket offers app for Qatar, designed and built end to end: user journeys and screens, the mobile app and its backend, delivered as an Android app.",
    overview:
      "Baladna Offer Mart brings a neighbourhood supermarket into an app: daily offers from the nearest branch in Qatar, with delivery or pickup, in English and Arabic.",
    role: "UI/UX Design & Full-Stack Development",
    contribution: [
      "Designed the key screens and end-to-end user journeys, from browsing offers to checkout.",
      "Created user flows, wireframes and high-fidelity screens in Figma.",
      "Developed the mobile app and its backend from the designs, and delivered the Android build as an APK.",
    ],
    links: [
      { label: "Visit app website", href: "https://baladnaapp.com/" },
      {
        label: "Earlier design on Behance",
        href: "https://www.behance.net/gallery/245109953/baladna-Mobile-App",
      },
    ],
    deliveryStatus:
      "Built and delivered as an Android APK. The app's website, baladnaapp.com, lists App Store and Google Play releases as coming soon.",
    cover: img(
      bal,
      "baladna-cover-v3.jpg",
      "Three iPhone mockups on a red backdrop showing the Baladna Offer Mart app: the Offers screen, the Home screen and the Vacation Box package picker, with floating cards for daily offers and delivery or pickup.",
      { width: 2880, height: 1800 },
    ),
    gallery: [
      img(bal, "screen-home.webp", "Home screen with branch selector, product search with barcode scanner, category shortcuts, a promotional banner and Daily Deals.", {
        caption: "Home",
      }),
      img(bal, "screen-offers.webp", "Offers screen: the Offer Zone banner with up to 34% off, discount filters and a grid of discounted products.", {
        caption: "Offer Zone",
      }),
      img(bal, "screen-categories.webp", "Categories screen with a vertical category rail, filter chips and a product grid with add-to-cart buttons.", {
        caption: "Categories",
      }),
      img(bal, "screen-vacation.webp", "Vacation Box screen for choosing a budget package, with Starter and Standard tiers.", {
        caption: "Vacation Box",
      }),
      img(bal, "screen-cart.webp", "Cart screen with a free-delivery progress bar, item quantities, savings per item and a delivery or pickup choice before checkout.", {
        caption: "Cart & checkout",
      }),
      img(bal, "screen-home2.webp", "Home screen scrolled down, showing Trending Items and a fresh meat and seafood banner.", {
        caption: "Home · Trending",
      }),
    ],
    caseStudy: {
      introduction: [
        "Baladna Offer Mart brings a neighbourhood supermarket into an app. Shoppers in Qatar see the daily offers from their nearest branch, then choose delivery or pickup and pay by cash or card.",
        "I designed the experience and built the product end to end: the mobile app, its backend and the Android release. The app works in English and Arabic, with a right-to-left layout for Arabic.",
      ],
      features: [
        { title: "Offer Zone", text: "Daily discounts from the selected branch up front, with filters by discount level and coupon codes." },
        { title: "Categories", text: "Browse dairy, bakery, fresh produce and more, with per-branch stock and prices." },
        { title: "Vacation Box", text: "Fixed-price bundles: pick a budget tier, then choose the items that go in the box." },
        { title: "Delivery or pickup", text: "The delivery fee is shown before ordering, and orders can be tracked live on a map." },
        { title: "Barcode scanner", text: "Scan a product in store to see its price, any offer and stock." },
        { title: "Order again", text: "Repeat past orders quickly. Guests can browse without an account." },
      ],
    },
    available: [
      "Six final app screens (from baladnaapp.com)",
      "Cover composed from the app screens",
      "Feature list and status from the app website",
      "Role: design and full-stack development, including backend and Android build (confirmed by you)",
    ],
    missing: [
      "Technologies used for the app and its backend (e.g. Expo / React Native, Django)",
      "Whether the APK is publicly downloadable, and a link if so",
      "Whether you also built the baladnaapp.com website",
      "Confirmation that product names and prices in the screens are sample data (the app website says they may differ)",
      ...NARRATIVE_MISSING.filter((m) => !m.startsWith("Project context") && !m.startsWith("Outcome")),
    ],
  },
  {
    slug: "softone-qatar",
    title: "SoftOne Qatar",
    kind: "client",
    category: "Corporate Website",
    scope: "UI/UX Design & Frontend Development",
    description:
      "A redesigned corporate website for a trading and contracting company, designed and built with responsive interfaces.",
    overview:
      "A redesigned corporate website for SoftOne, a trading and contracting company based in Doha, Qatar.",
    role: "UI/UX Design & Frontend Development",
    contribution: [
      "Redesigned the corporate website to improve layout, visual presentation and content structure.",
      "Developed the website frontend, implementing responsive interfaces and core frontend functionality across devices.",
    ],
    links: [{ label: "Visit live website", href: "https://softone.qa/" }],
    deliveryStatus:
      "Live website: softone.qa. The site is organised into Home, About, Services (seven service pages), Clients, Industries and Contact.",
    cover: img(
      soft,
      "softone-cover-mockup.jpg",
      "The SoftOne Qatar home page on a laptop against a dark backdrop, with cards for its seven trading and contracting service lines and the responsive design and build.",
      { width: 2880, height: 1800 },
    ),
    gallery: [
      img(
        soft,
        "softone-cover.jpg",
        "SoftOne Qatar home page: a full-width construction photograph with the headline “Building trust. Delivering excellence.”, a navigation bar and two buttons.",
        { caption: "Website · Home" },
      ),
    ],
    caseStudy: {
      context: [
        "SoftOne is a trading and contracting company based in Doha, Qatar. Its website presents seven service lines: civil works, dental materials, water treatment, PRO services, hospitality services, textiles and materials, and road marking.",
        "The company serves the healthcare, hospitality, commercial, residential and industrial sectors (source: the live website).",
      ],
    },
    available: [
      "Live website link",
      "Cover: capture of the live home page",
      "Company and site-structure facts from the public website",
      "Role and contribution (CV)",
    ],
    missing: [
      "Further website captures (inner pages, services, mobile)",
      "Before/after of the previous website, if you want to show the redesign",
      "Technologies actually used for the frontend build",
      ...NARRATIVE_MISSING,
    ],
  },
  {
    slug: "sports-management",
    title: "Sports Management Platform",
    kind: "client",
    category: "Sports Management",
    scope: "Website, Admin Dashboard & Backend",
    description:
      "The public website, admin dashboard and backend for a football academy platform, designed and built end to end. The dashboard is the focus of this case study.",
    overview:
      "A website and management dashboard for GCC Chalissery Football Academy. The admin dashboard covers registrations, tournaments, matches, announcements and the gallery.",
    role: "UI/UX Design & Full-Stack Development",
    contribution: [
      "Designed the public website and management dashboard for a sports academy platform.",
      "Structured dashboard information architecture and data-heavy screens to support day-to-day academy operations.",
      "Developed the platform end to end: the public website, the admin dashboard and the backend behind registrations, tournaments, matches, announcements and the gallery.",
    ],
    links: [{ label: "Visit live website", href: "https://gccacademy.in/" }],
    deliveryStatus: "Live website: gccacademy.in",
    cover: img(
      sports,
      "sports-cover-mockup.jpg",
      "The academy admin dashboard on a laptop, the public website in a browser window behind it and the mobile add-players form on a phone, on a navy backdrop with cards for tournaments and online team entry.",
      { width: 2880, height: 1800 },
    ),
    gallery: [
      img(sports, "dashboard-overview.png", "Admin dashboard Overview: counts for tournaments, open registrations, pending verifications and upcoming matches, a recent activity feed of team entries, and quick actions.", {
        caption: "Admin · Overview",
        focus: "left top",
      }),
      img(sports, "bracket-cropped.jpeg", "Admin dashboard: a U-13 tournament bracket showing quarter-final, semi-final and final rounds.", {
        caption: "Admin · Tournament bracket",
        focus: "left top",
      }),
      img(sports, "matches-admin-cropped.jpeg", "Admin dashboard: a list of scheduled matches with filters for tournament, category and status.", {
        caption: "Admin · Matches",
        focus: "left top",
      }),
      img(sports, "registration-cropped.jpeg", "Public website: tournament page with dates, venue, categories and a team registration button.", {
        caption: "Website · Tournament registration",
      }),
      img(sports, "add-players-mobile-cropped.jpeg", "Mobile website: the add players step of team registration.", {
        caption: "Website · Add players (mobile)",
      }),
      img(sports, "site-hero.png", "Public website home page with the academy name, a headline and a team photograph.", {
        caption: "Website · Home",
      }),
      img(sports, "site-gallery.png", "Public website gallery preview with a horizontally scrolling row of photo cards.", {
        caption: "Website · Gallery",
      }),
    ],
    caseStudy: {
      context: [
        "GCC Chalissery Football Academy is a youth football academy in Chalissery, Kerala, India, affiliated with the All India Football Federation (source: the live website).",
        "The public website covers the academy, team, achievements, tournaments, gallery and contact. Tournaments include fixtures and results, online team entry with age category, squad and documents, and entry tracking by reference code. A separate staff area manages registrations, tournaments, matches, announcements and the gallery.",
      ],
    },
    available: [
      "Live website link",
      "6 interface screens: 2 admin dashboard, 2 tournament registration, 2 public website (4 cropped copies without the dev badge)",
      "Academy and site-structure facts from the public website",
      "Role and contribution (CV), plus full-stack development (confirmed by you)",
    ],
    missing: [
      "Technologies used for the website, dashboard and backend (e.g. Next.js, Django)",
      "Admin screenshots for Registrations, Tournaments list, Announcements and Gallery",
      "Clean re-exports of the four screenshots that show a development badge (cropped copies are used meanwhile)",
      "Confirmation that team, registration and match data in the admin screenshots (including the Overview) can be shown publicly",
      "Client approval for showing academy and player photographs",
      ...NARRATIVE_MISSING,
    ],
  },
  {
    slug: "playsphere",
    title: "PlaySphere",
    kind: "personal",
    category: "Sports Turf Booking Application",
    description:
      "A booking experience for finding sports turfs, checking availability and reserving time slots.",
    overview:
      "A mobile application for finding and booking sports turfs, designed as a personal project.",
    role: "UI/UX Design",
    contribution: [
      "Designed a booking experience for finding sports turfs, checking availability and reserving time slots.",
    ],
    links: [
      {
        label: "View on Behance",
        href: "https://www.behance.net/gallery/241703089/PlaySphere-Turf-Booking-App",
      },
    ],
    deliveryStatus: "Personal, self-initiated project. Not a client deployment.",
    cover: img(
      ps,
      "playsphere-cover-cropped.jpg",
      "PlaySphere cover: two phones on a green background showing a Special Offers screen with discounted time slots and a Select Location screen.",
      { focus: "50% 55%" },
    ),
    gallery: [],
    caseStudy: {
      introduction: [
        "A mobile application for finding and booking sports turfs, designed as a personal project.",
        "The cover shows two of the screens: Special Offers, with discounted time slots, and Select Location, with current location, saved addresses and recent locations.",
      ],
    },
    available: [
      "Cover image (a capture of the Behance page, cropped to remove Behance's bottom bar)",
      "Behance case study link",
      "Role and contribution (CV)",
    ],
    missing: [
      "A clean cover export without Behance's browser interface (small buttons still show at the top-left edge)",
      "Behance case study text (the page blocks automated reading; supply it directly)",
      "Individual interface screens",
      ...NARRATIVE_MISSING,
    ],
  },
  {
    slug: "propertyflow",
    title: "PropertyFlow AI",
    kind: "personal",
    category: "Real Estate Management SaaS",
    description:
      "A SaaS dashboard for managing properties, listings and related business workflows.",
    overview:
      "A real estate management SaaS designed as a personal project, with a landing page and separate admin, agent and user dashboards.",
    role: "UI/UX Design",
    contribution: [
      "Designed a SaaS dashboard for managing properties, listings and related business workflows.",
    ],
    links: [],
    deliveryStatus: "Personal, self-initiated project. Not a client deployment.",
    cover: img(
      pf,
      "propertyflow-cover-mockup.jpg",
      "The PropertyFlow AI admin dashboard on a laptop, with the landing page and the user dashboard in browser windows behind it, on a green backdrop with cards for the three dashboards and the AI command centre.",
      { width: 2880, height: 1800 },
    ),
    gallery: [
      img(pf, "landing.png", "PropertyFlow AI landing page with a headline, call-to-action buttons and a property preview card.", {
        caption: "Landing page",
      }),
      img(pf, "admin-dashboard.png", "Admin dashboard with platform totals, pending approvals and an AI command centre panel.", {
        caption: "Admin dashboard",
        focus: "left top",
      }),
      img(pf, "agent-dashboard.png", "Agent dashboard with listing totals, a lead pipeline and a recommendations panel.", {
        caption: "Agent dashboard",
        focus: "left top",
      }),
      img(pf, "user-dashboard.png", "User dashboard with saved properties, inquiries, appointments and AI recommended properties.", {
        caption: "User dashboard",
        focus: "left top",
      }),
    ],
    available: [
      "4 interface screens: landing page plus admin, agent and user dashboards",
      "Role and contribution (CV)",
    ],
    missing: [
      "Project link (live demo, repository or Behance)",
      "Whether development was also done by you, and the technologies used",
      "Confirmation that the figures on the landing page (listings, agents, cities) are placeholder copy",
      ...NARRATIVE_MISSING,
    ],
  },
  {
    slug: "nexapos",
    title: "NexaPOS",
    kind: "personal",
    category: "Grocery POS & Business Management Platform",
    description:
      "A point-of-sale and business management platform for grocery stores, covering billing and store management screens.",
    overview:
      "A point-of-sale and business management platform for grocery stores, designed as a personal project, with dashboard, billing, product, receipt and report screens.",
    role: "UI/UX Design",
    contribution: [
      "Designed a point-of-sale and business management platform for grocery stores, covering billing and store management screens.",
    ],
    links: [],
    deliveryStatus: "Personal, self-initiated project. Not a client deployment.",
    cover: img(
      nexa,
      "nexapos-cover-mockup.jpg",
      "The NexaPOS billing screen on a laptop, with the reports and dashboard screens in browser windows behind it, on a blue backdrop with cards for fast billing and daily reports.",
      { width: 2880, height: 1800 },
    ),
    gallery: [
      img(nexa, "dashboard.jpeg", "NexaPOS dashboard showing today's sales, bills, a seven-day sales chart and payment breakdown.", {
        caption: "Dashboard",
        focus: "left top",
      }),
      img(nexa, "billing.jpeg", "NexaPOS billing screen with a product grid on the left and the current bill on the right.", {
        caption: "Billing",
        focus: "left top",
      }),
      img(nexa, "products.jpeg", "NexaPOS product catalogue table with search, filters, prices and status.", {
        caption: "Products",
        focus: "left top",
      }),
      img(nexa, "receipt.jpeg", "NexaPOS printable sales receipt with line items, totals and payment details.", {
        caption: "Receipt",
        focus: "left top",
      }),
      img(nexa, "reports.jpeg", "NexaPOS reports screen with date and category filters, summary figures and a sales by day chart.", {
        caption: "Reports",
        focus: "left top",
      }),
    ],
    available: [
      "5 interface screens: dashboard, billing, products, receipt, reports",
      "Role and contribution (CV)",
    ],
    missing: [
      "Project link (live demo, repository or Behance)",
      "Whether development was also done by you, and the technologies used",
      "Confirmation that the shop name, sales and product data in the screens are sample data",
      ...NARRATIVE_MISSING,
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Previous/next in the list, wrapping around at either end. */
export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}

export const projectLabel = (p: Pick<Project, "category" | "scope">) =>
  p.scope ? `${p.category} · ${p.scope}` : p.category;
