// Real projects (from github.com/ez1z) that become landmark buildings in the
// Engineering District. id doubles as the window id. Content is sourced from each
// repo's README — see components/windows/* for the interactive demos.

export interface Project {
  id: string;
  name: string;
  /** Architectural metaphor for the building. */
  building: string;
  tagline: string;
  stack: string[];
  live?: string;
  repo: string;
  accent: string; // hex, design-language palette
  /** Landmark placement in the engineering quadrant (x > 0). */
  position: [number, number, number];
  height: number;
}

export const PROJECTS: Project[] = [
  {
    id: "pulse",
    name: "Pulse",
    building: "Hospital",
    tagline: "An attention layer on top of your inbox.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Gmail API", "NextAuth"],
    live: "https://pulsemvp.vercel.app",
    repo: "https://github.com/ez1z/pulse",
    accent: "#f0a07a",
    position: [180, 0, -120],
    height: 7,
  },
  {
    id: "unipath",
    name: "UniPath",
    building: "University Campus",
    tagline: "University search & applications for Turkmen students.",
    stack: ["Next.js 14", "TypeScript", "Supabase", "shadcn/ui", "next-intl", "Gemini AI"],
    live: "https://unipathtm.vercel.app",
    repo: "https://github.com/ez1z/unipath",
    accent: "#7fb0ff",
    position: [230, 0, -90],
    height: 8.5,
  },
  {
    id: "aegis",
    name: "Aegis",
    building: "Command Center",
    tagline: "Capture everything. Surface what matters today.",
    stack: ["Flutter", "Dart", "Offline-first", "Feature-first arch", "Local notifications"],
    repo: "https://github.com/ez1z/aegis",
    accent: "#8fd6a8",
    position: [150, 0, -170],
    height: 6,
  },
  {
    id: "partnerup",
    name: "PartnerUp",
    building: "Tech Office",
    tagline: "Fully-offline realtime party game — phones join by QR.",
    stack: ["Next.js", "TypeScript", "Socket.IO", "Tailwind", "Framer Motion"],
    repo: "https://github.com/ez1z/partnerUp",
    accent: "#5fd0d6",
    position: [260, 0, -160],
    height: 5.5,
  },
];

export const PROJECTS_BY_ID = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
