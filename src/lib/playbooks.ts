export type Playbook = {
  title: string;
  practice: string;
  description: string;
  pages: number;
  edition: string;
  href: string;
};

/** Finished playbooks. Each links to its industry page, where the download form lives. */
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
];
