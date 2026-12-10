export type Experience = {
  company: string;
  role: string;
  /** Work arrangement or location, shown beside the role. */
  meta?: string;
  period: string;
  /** Resume-only detail, from the CV. */
  highlights: string[];
};

export const experience: Experience[] = [
  {
    company: "Helpdesk Qatar",
    role: "UI/UX Designer & Full-Stack Developer",
    meta: "Remote · Freelance",
    period: "Dec 2025 – Present",
    highlights: [
      "Design user interfaces for websites, mobile applications and business dashboards for clients across retail, corporate and sports sectors.",
      "Translate client requirements into user flows, wireframes and high-fidelity interactive prototypes in Figma.",
      "Develop web and mobile applications end to end, covering frontend, backend and deployment, including Android builds.",
      "Prepare implementation-ready files and specifications for developer handoff.",
    ],
  },
  {
    company: "Softroniics",
    role: "UI/UX Mentor & Graphic Designer",
    meta: "Palakkad, Kerala, India",
    period: "Mar 2026 – Oct 2026",
    highlights: [
      "Mentored students in UI/UX fundamentals, including research, wireframing, prototyping and visual design in Figma.",
      "Reviewed student work and gave structured feedback on usability, layout, hierarchy and consistency.",
      "Created graphic design and visual communication materials using Adobe Photoshop and Illustrator.",
    ],
  },
  {
    company: "Aspira Design",
    role: "UI/UX Design Intern",
    meta: "Bangalore, India",
    period: "Jul 2025 – Jan 2026",
    highlights: [
      "Created user flows, wireframes and high-fidelity UI screens in Figma for web and mobile interfaces.",
      "Applied user-centred design principles and responsive layout practices, and iterated on designs from review feedback.",
    ],
  },
];
