// Districts as walkable places. `center` is where the camera/character teleports to and
// the zone tasks check against. (Camera poses from the old fly-camera are gone — the
// Player controller owns the camera now.)

export type DistrictId =
  | "overview"
  | "engineering"
  | "education"
  | "achievement"
  | "contact"
  | "observatory";

export interface District {
  id: DistrictId;
  label: string;
  /** Ground-plane center [x, z]. */
  center: [number, number];
}

export const DISTRICTS: Record<DistrictId, District> = {
  overview:    { id: "overview",    label: "City Center",  center: [0, 0] },
  engineering: { id: "engineering", label: "Projects",     center: [180, -120] },
  education:   { id: "education",   label: "Education",    center: [-260, 140] },
  achievement: { id: "achievement", label: "Achievements", center: [-200, -300] },
  contact:     { id: "contact",     label: "Contact",      center: [320, 240] },
  observatory: { id: "observatory", label: "Observatory",  center: [0, -480] },
};
