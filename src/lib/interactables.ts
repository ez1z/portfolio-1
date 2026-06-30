// Things the player can walk up to and "enter". Projects open their window. Shared by
// Player (proximity prompt) and Signage (distances). Pure helpers live in ./proximity.
import { PROJECTS } from "./projects";
import type { Interactable } from "./proximity";

export const INTERACTABLES: Interactable[] = [
  ...PROJECTS.map((p) => ({ id: p.id, label: p.name, x: p.position[0], z: p.position[2] })),
];
