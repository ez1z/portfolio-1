// Gamified objectives. Completion is detected by TaskTracker watching the store
// (player position, open window, terminal). Keep the list short — it's flavor, not a quest log.

export interface Task {
  id: string;
  label: string;
}

export const TASKS: Task[] = [
  { id: "first-steps", label: "Take your first steps (WASD / arrows)" },
  { id: "engineering", label: "Walk into the Engineering District" },
  { id: "open-project", label: "Open a project" },
  { id: "terminal", label: "Find the hidden terminal (~)" },
  { id: "observatory", label: "Reach the Observatory" },
];
