export const site = {
  name: "Mohammed Haris",
  title: "UI/UX Designer & Full-Stack Developer",
  copyrightYear: 2026,
  location: "Based in Qatar",
  origin: "Originally from Kerala, India",
  email: "mohammedharisar@gmail.com",
  phone: "+974 71936885",
  phoneHref: "tel:+97471936885",
  description:
    "Mohammed Haris is a UI/UX Designer and Full-Stack Developer based in Qatar, designing and building websites, mobile apps and business platforms from idea to launch.",
  hero: "Designing digital experiences that are simple, useful and intuitive.",
  intro:
    "I'm Mohammed Haris, a UI/UX Designer and Full-Stack Developer. I take digital products from idea to launch: designing the experience, building the frontend, backend and mobile app, and deploying it.",
  /**
   * Public portfolio address printed on the CV. Update when the site moves to
   * its final domain, then regenerate the CV with `npm run cv`.
   */
  portfolioUrl: "https://mohammed-haris-portfolio-two.vercel.app",
  /** CV PDF in /public/cv, generated from /resume/print by `npm run cv`. */
  cv: { href: "/cv/Mohammed-Haris-CV.pdf", file: "cv/Mohammed-Haris-CV.pdf" },
} as const;

/** Profile links, taken from the CV. */
export const socials: { label: string; url?: string }[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/mohammed-haris-178332325/" },
  { label: "Behance", url: "https://www.behance.net/mohdharis21" },
  { label: "GitHub", url: "https://github.com/mohammedharis7482" },
];

export const nav = [
  { label: "About Me", href: "/about" },
  { label: "Resume", href: "/resume" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;
