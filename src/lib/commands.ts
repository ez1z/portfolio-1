// Terminal command parser. Pure-ish: takes raw input + a small side-effect API and
// returns the lines to print. Keeping side effects behind `api` makes it testable
// (see commands.test.ts) and keeps the Terminal component dumb.

import type { DistrictId } from "./districts";
import type { TimeOfDay } from "./store";
import type { GitHubStats } from "./github";

export interface CommandApi {
  /** Teleport ("transport") the character to a district. */
  goto: (id: DistrictId) => void;
  setTimeOfDay: (t: TimeOfDay) => void;
  toggleWireframe: () => void;
  clearScreen: () => void;
  /** Live GitHub stats, or null while loading / on failure. */
  githubStats: GitHubStats | null;
}

// Project / district name → district the camera flies to. Projects live in the
// engineering district for now; Phase 4 gives each its own building pose.
const GOTO: Record<string, DistrictId> = {
  pulse: "engineering",
  aegis: "engineering",
  unipath: "engineering",
  partnerup: "engineering",
  projects: "engineering",
  engineering: "engineering",
  education: "education",
  achievements: "achievement",
  achievement: "achievement",
  contact: "contact",
  observatory: "observatory",
  city: "overview",
  overview: "overview",
  home: "overview",
};

const HELP = [
  "Available commands:",
  "  help · about · projects · whoami · hire · controls",
  "  goto <pulse|aegis|unipath|partnerup|observatory|city>   (transport)",
  "  day · night · dawn · evening   (time of day)",
  "  wireframe · stats · clear",
];

const CONTROLS = [
  "Move : WASD / arrow keys",
  "Jump : Space     Run : Shift",
  "Transport : goto <place>",
];

const PROJECTS = [
  "Pulse      — email attention manager (Engineering District)",
  "UniPath    — university search for Turkmen students",
  "Aegis      — offline-first productivity command center",
  "PartnerUp  — offline realtime party game",
  "[ Future construction site — upcoming ]",
];

const TIME: Record<string, TimeOfDay> = {
  day: "day",
  night: "night",
  dawn: "dawn",
  evening: "evening",
};

export function runCommand(raw: string, api: CommandApi): string[] {
  const input = raw.trim();
  if (!input) return [];
  const [cmd, ...rest] = input.toLowerCase().split(/\s+/);
  const arg = rest.join(" ");

  // Easter eggs first (full-line matches).
  if (input.toLowerCase() === "sudo hire eziz")
    return ["Permission granted.", "Welcome aboard."];
  if (cmd === "coffee") return ["☕", "Developer productivity increased."];
  if (input.toLowerCase() === "rm -rf city")
    return ["Nice try.", "System protection enabled."];

  switch (cmd) {
    case "help":
      return HELP;
    case "about":
      return [
        "Eziz — software engineer.",
        "Through hardships to the stars.",
      ];
    case "whoami":
      return ["eziz"];
    case "hire":
      return ["Try: sudo hire eziz"];
    case "projects":
      return PROJECTS;
    case "controls":
      return CONTROLS;
    case "goto": {
      const id = GOTO[arg];
      if (!id) return [`goto: unknown destination '${arg || ""}'`];
      api.goto(id);
      return [`Transporting to ${arg}...`];
    }
    case "day":
    case "night":
    case "dawn":
    case "evening":
      api.setTimeOfDay(TIME[cmd]);
      return [`Time set to ${cmd}.`];
    case "wireframe":
      api.toggleWireframe();
      return ["Blueprint mode toggled."];
    case "stats": {
      const g = api.githubStats;
      if (!g) return ["Fetching live GitHub data…", "(try again in a moment)"];
      const pad = (label: string, v: string | number) => `${label.padEnd(20)}: ${v}`;
      return [
        `@${g.user} — live from github.com`,
        pad("Public repos", g.repos),
        pad("Total stars", g.stars),
        pad("Followers", g.followers),
        pad("Years coding", `${Math.max(1, new Date().getFullYear() - g.since)}+ (since ${g.since})`),
        pad("Languages", g.languages.slice(0, 6).join(", ") || "—"),
      ];
    }
    case "clear":
      api.clearScreen();
      return [];
    case "theme":
      return ["Themes follow time of day — try `night` or `day`."];
    case "city":
      api.goto("overview");
      return ["Transporting to city center..."];
    default:
      return [`command not found: ${cmd} — type 'help'`];
  }
}
