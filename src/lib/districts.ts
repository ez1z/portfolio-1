// District registry — the single source of truth for "where the camera goes".
// Every "fly to X" in the app is just a pose lookup here (see plan: camera = data).
// Phase 1 only uses `overview`; the rest are seeded for Phase 2's camera rig.

export type DistrictId =
  | "overview"
  | "engineering"
  | "education"
  | "achievement"
  | "contact"
  | "observatory";

export interface CameraPose {
  /** Camera world position. */
  position: [number, number, number];
  /** Point the camera looks at. */
  lookAt: [number, number, number];
}

export interface District {
  id: DistrictId;
  label: string;
  pose: CameraPose;
}

export const DISTRICTS: Record<DistrictId, District> = {
  overview: {
    id: "overview",
    label: "City",
    pose: { position: [20, 14, 20], lookAt: [0, 2, 0] },
  },
  engineering: {
    id: "engineering",
    label: "Projects",
    pose: { position: [10, 7, 14], lookAt: [4, 1, 0] },
  },
  education: {
    id: "education",
    label: "Education",
    pose: { position: [-12, 7, 12], lookAt: [-6, 1, 0] },
  },
  achievement: {
    id: "achievement",
    label: "Achievements",
    pose: { position: [-12, 8, -12], lookAt: [-5, 1, -6] },
  },
  contact: {
    id: "contact",
    label: "Contact",
    pose: { position: [14, 7, -12], lookAt: [6, 1, -6] },
  },
  observatory: {
    id: "observatory",
    label: "Observatory",
    pose: { position: [0, 26, 22], lookAt: [0, 12, 0] },
  },
};
