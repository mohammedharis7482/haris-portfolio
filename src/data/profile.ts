export const profileSummary =
  "UI/UX Designer and Full-Stack Developer who builds digital products end to end, from design through development to deployment. Experienced in user flows, wireframing, prototyping and high-fidelity UI in Figma; frontends with React, Next.js and Tailwind CSS; backends with Python and Django; and mobile apps with Expo and React Native. Comfortable with Git and command-line workflows, and with shipping to the web and Android.";

export const approach = [
  { title: "Understand the problem", text: "Define who the product is for and what it needs to solve before designing anything." },
  { title: "Structure the experience", text: "Organise content, flows and navigation so the product is easy to move through." },
  { title: "Design with clarity", text: "Apply clear hierarchy, consistent components and readable typography." },
  { title: "Refine through iteration", text: "Review and improve the design until the details work together." },
  { title: "Build and ship", text: "Develop, test and deploy the product, then keep improving it." },
] as const;

export const areasOfWork = [
  "UX Design",
  "UI Design",
  "Product Design",
  "Full-Stack Development",
  "Mobile App Development",
  "Deployment",
] as const;

export const tools = {
  design: ["Figma", "Adobe Photoshop", "Adobe Illustrator"],
  frontend: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  backend: ["Python", "Django"],
  mobile: ["Expo", "React Native"],
  workflow: ["Git", "GitHub", "Terminal", "Vercel"],
} as const;

/** Tool groups in display order, with a one-line purpose for each. */
export const toolGroups = [
  { label: "Design", blurb: "Research, flows, UI and visual communication.", items: tools.design },
  { label: "Frontend", blurb: "Responsive, accessible interfaces for the web.", items: tools.frontend },
  { label: "Backend", blurb: "Application logic, data and APIs.", items: tools.backend },
  { label: "Mobile", blurb: "Cross-platform apps, shipped to Android.", items: tools.mobile },
  { label: "Workflow & deployment", blurb: "Version control, the command line and releases.", items: tools.workflow },
] as const;

/** Every tool, flattened (for the tools marquee). */
export const allTools = Object.values(tools).flat();

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "University of Calicut, Kerala, India",
  },
] as const;

export const languages = ["English (Professional)", "Malayalam (Native)"] as const;
