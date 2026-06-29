// Desktop icons. Each maps to a window id and, optionally, the district the camera
// flies to when opened. ponytail: glyphs are placeholder chars now; swap for real
// icons whenever. The id doubles as the window key (lib/windows content).

import type { DistrictId } from "./districts";

export interface DesktopItem {
  /** Window id opened on click; also the activeWindow value in the store. */
  id: string;
  label: string;
  /** Placeholder glyph until real icons land. */
  glyph: string;
  /** Camera flies here on open. Omit for windows with no place (e.g. Terminal). */
  district?: DistrictId;
}

export const DESKTOP_ITEMS: DesktopItem[] = [
  { id: "about", label: "About", glyph: "◎", district: "overview" },
  { id: "projects", label: "Projects", glyph: "▤", district: "engineering" },
  { id: "experience", label: "Experience", glyph: "❖", district: "education" },
  { id: "achievements", label: "Achievements", glyph: "✦", district: "achievement" },
  { id: "resume", label: "Resume", glyph: "▦", district: "overview" },
  { id: "terminal", label: "Terminal", glyph: "❯" },
  { id: "contact", label: "Contact", glyph: "✉", district: "contact" },
  { id: "settings", label: "Settings", glyph: "⚙", district: "overview" },
];
