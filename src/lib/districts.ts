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
  overview:    { id: "overview",    label: "City",         center: [0, 8] },
  engineering: { id: "engineering", label: "Projects",     center: [5, 0] },
  education:   { id: "education",   label: "Education",     center: [-9, 2] },
  achievement: { id: "achievement", label: "Achievements", center: [-9, -9] },
  contact:     { id: "contact",     label: "Contact",      center: [9, -9] },
  observatory: { id: "observatory", label: "Observatory",  center: [0, -16] },
};
