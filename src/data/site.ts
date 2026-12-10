export const site = {
  name: "Mohammed Haris",
  title: "UI/UX Designer & Frontend Developer",
  copyrightYear: 2026,
  location: "Based in Qatar",
  origin: "Originally from Kerala, India",
  email: "mohammedharisar@gmail.com",
  phone: "+974 71936885",
  phoneHref: "tel:+97471936885",
  description:
    "Mohammed Haris is a UI/UX Designer based in Qatar, designing websites, mobile applications and business platforms.",
  hero: "Designing digital experiences that are simple, useful and intuitive.",
  intro:
    "I'm Mohammed Haris, a UI/UX Designer creating thoughtful digital experiences across websites, mobile applications and business platforms, with a strong understanding of frontend development.",
  /** CV served from /public/cv — see CvButton for the fallback when missing. */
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
