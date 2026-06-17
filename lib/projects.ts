export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  href?: string;
}

export const projects: Project[] = [
  {
    id: "logistics-tracker",
    title: "CargoFlow Mobile",
    description:
      "Flutter logistics tracker with real-time shipment status, route mapping, and offline-first sync for field coordinators.",
    image: "/projects/logistics.svg",
    techStack: ["Flutter", "Firebase", "Dart"],
    href: "https://github.com",
  },
  {
    id: "security-dashboard",
    title: "Sentinel Dashboard",
    description:
      "React security operations dashboard visualizing vulnerability scans, network alerts, and compliance posture in one view.",
    image: "/projects/security.svg",
    techStack: ["React", "TypeScript", "Tailwind"],
    href: "https://github.com",
  },
  {
    id: "supply-chain-analytics",
    title: "TradeLens Analytics",
    description:
      "Supply-chain analytics MVP correlating import/export data with market signals for trade decision support.",
    image: "/projects/analytics.svg",
    techStack: ["Next.js", "Python", "PostgreSQL"],
  },
];
