import type { Todo } from "./types";

const STORAGE_KEY = "ts_todos_v1";

export function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Basic cleanup to match Todo shape
    return parsed
      .filter(
        (t) =>
          t &&
          typeof t === "object" &&
          "id" in t &&
          "text" in t &&
          "done" in t
      )
      .map((t: any) => ({
        id: Number(t.id),
        text: String(t.text),
        done: Boolean(t.done),
      }));
  } catch {
    return [];
  }
}

export function saveTodos(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
