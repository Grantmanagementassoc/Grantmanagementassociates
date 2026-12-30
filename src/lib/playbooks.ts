export type Playbook = {
  title: string;
  practice: string;
  description: string;
  pages: number;
  edition: string;
  href: string;
  /** True when the link opens the PDF itself. */
  pdf?: boolean;
};

/** Finished playbooks. Most link to the industry page where the download form lives. */
export const playbooks: Playbook[] = [
  {
    title: "The Defense Industrial Powerhouse",
    practice: "Defense & Technology",
    description:
      "How a defense tech company moves from a post-Series B capability gap to a lasting place in programs of record.",
    pages: 163,
    edition: "2026",
    href: "/industries/defense",
  },
  {
    title: "The American Critical Path",
    practice: "Manufacturing & Critical Materials",
    description:
      "Capital strategy for U.S. manufacturers and mineral processors, covering federal grants, direct loans, equity and offtake agreements.",
    pages: 150,
    edition: "Version 3.0, 2026",
    href: "/industries/manufacturing",
  },
  {
    title: "After the Cliff: Post-IIJA Water Funding",
    practice: "Water Infrastructure",
    description:
      "How utilities, water districts and irrigation systems can secure federal and state capital as infrastructure law funding runs out.",
    pages: 50,
    edition: "2026",
    href: "/industries/water-infrastructure",
  },
  {
    title: "Every Home Served",
    practice: "Tribal Water & Sanitation",
    description:
      "How Tribal councils can fund water and sanitation projects, meet match requirements and protect sovereignty in state agreements.",
    pages: 42,
    edition: "Version 1.6, 2026",
    href: "/GMA_Every_Home_Served_v1.6_2026.pdf",
    pdf: true,
  },
];
