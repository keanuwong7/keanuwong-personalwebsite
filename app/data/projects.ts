export type Project = {
  id: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  secondaryTags?: string[];
  pinned?: boolean;
  href?: string;
};

export const projects: Project[] = [
  {
    id: "personal-website-portfolio",
    title: "Personal Website Portfolio",
    date: "Spring 2025–Current",
    pinned: true,
    description:
      "Designed and developed a responsive personal portfolio website using React, Next.js, TypeScript, Tailwind CSS, and CSS to showcase professional experience, technical skills, and project work. Implemented scroll-driven layouts, animated UI interactions, and accessible design patterns; deployed on Vercel with optimized performance and cross-device compatibility.",
    tags: ["React", "Next.js", "Tailwind", "CSS", "TypeScript", "Vercel"],
  },
  {
    id: "arden",
    title: "Arden",
    date: "June 2026",
    description:
      "Built an internal knowledge management platform for a lean startup team to centralize documentation, product updates, customer feedback, and integration context in one searchable workspace. Integrated Anthropic Claude API and Google Drive API with an AI agent to support document search, Q&A, and knowledge retrieval; scoped features deliberately to deliver high-impact functionality across engineering, sales, and operations.",
    tags: ["TypeScript", "Next.js", "Anthropic API", "Google Drive API"],
    secondaryTags: ["AI Agents"],
  },
  {
    id: "project-sentinel",
    title: "Project Sentinel",
    date: "January 2026",
    description:
      "Served as a fair housing discrimination tester for Project Sentinel in Santa Clara, California, conducting phone-based tests of housing providers and visiting residential units and apartment complexes to evaluate compliance with fair housing laws. Documented interactions through detailed, objective written narratives and standardized reports, maintaining accuracy, integrity, and unbiased observation throughout each assignment.",
    tags: [],
  },
  {
    id: "keeshee",
    title: "Keeshee",
    date: "June 2025",
    description:
      "Co-developed Keeshee, a clothing brand, from product concept through production of custom blank hoodies, beanies, and hats. Designed and built the brand e-commerce website using React, Next.js, Tailwind CSS, and Shopify API integration to support product presentation, online sales, and scalable storefront management.",
    tags: ["React", "Next.js", "Tailwind", "Shopify API"],
    secondaryTags: ["Product Design", "Marketing", "Manufacturing"],
  },
];

export function getOrderedProjects(projectList: Project[] = projects): Project[] {
  return [
    ...projectList.filter((project) => project.pinned),
    ...projectList.filter((project) => !project.pinned),
  ];
}
