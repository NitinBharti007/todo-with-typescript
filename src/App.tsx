import { useEffect, useMemo, useState } from "react";
import type { Filter, Todo } from "./types";
import { loadTodos, saveTodos } from "./storage";
import { TodoList } from "./TodoList";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = loadTodos();
    if (saved.length > 0) return saved;
    return [
      { id: 1, text: "Learn TypeScript basics", done: true },
      { id: 2, text: "Build a typed Todo app", done: false },
    ];
  });

  const [text, setText] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  function addTodo() {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTodo: Todo = { id: Date.now(), text: trimmed, done: false };
    setTodos((prev) => [newTodo, ...prev]);
    setText("");
  }

  function toggleTodo(id: number) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function editTodo(id: number, nextText: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: nextText } : t))
    );
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.done));
  }

  const visibleTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.done);
    if (filter === "completed") return todos.filter((t) => t.done);
    return todos;
  }, [todos, filter]);

  const completedCount = todos.filter((t) => t.done).length;

  return (
    <div style={{ maxWidth: 560, margin: "40px 400px", fontFamily: "system-ui" }}>
      <h1>Typed Todo App</h1>

      {/* Add todo */}
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTodo();
          }}
          placeholder="Add a todo..."
          style={{ flex: 1, padding: 10 }}
        />
        <button onClick={addTodo} style={{ padding: "10px 14px" }}>
          Add
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
        <button
          onClick={() => setFilter("all")}
          style={{ padding: "8px 12px", fontWeight: filter === "all" ? 700 : 400 }}
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          style={{
            padding: "8px 12px",
            fontWeight: filter === "active" ? 700 : 400,
          }}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={{
            padding: "8px 12px",
            fontWeight: filter === "completed" ? 700 : 400,
          }}
        >
          Completed
        </button>

        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <button
            onClick={clearCompleted}
            disabled={completedCount === 0}
            style={{ padding: "8px 12px" }}
          >
            Clear completed
          </button>
        </div>
      </div>

      {/* List */}
      <TodoList
        todos={visibleTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />

      <p style={{ marginTop: 16, opacity: 0.7, fontSize: 13 }}>
        Tips: Press <b>Enter</b> to add, double-click a todo to edit, press{" "}
        <b>Esc</b> to cancel editing.
      </p>
    </div>
  );
}
