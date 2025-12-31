import { useEffect, useRef, useState } from "react";
import type { Todo } from "./types";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, nextText: string) => void;
};

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const inputRef = useRef<HTMLInputElement | null>(null);

  // If parent updates todo.text, keep draft in sync when not editing
  useEffect(() => {
    if (!isEditing) setDraft(todo.text);
  }, [todo.text, isEditing]);

  // Autofocus when entering edit mode
  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  function startEdit() {
    setIsEditing(true);
    setDraft(todo.text);
  }

  function cancelEdit() {
    setIsEditing(false);
    setDraft(todo.text);
  }

  function saveEdit() {
    const trimmed = draft.trim();
    if (!trimmed) return; // simple rule: no empty todos
    onEdit(todo.id, trimmed);
    setIsEditing(false);
  }

  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 0",
        borderBottom: "1px solid #eee",
      }}
    >
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        disabled={isEditing}
      />

      {!isEditing ? (
        <span
          onDoubleClick={startEdit}
          title="Double-click to edit"
          style={{
            flex: 1,
            cursor: "pointer",
            textDecoration: todo.done ? "line-through" : "none",
          }}
        >
          {todo.text}
        </span>
      ) : (
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") saveEdit();
            if (e.key === "Escape") cancelEdit();
          }}
          style={{ flex: 1, padding: 8 }}
        />
      )}

      {!isEditing ? (
        <>
          <button onClick={startEdit} style={{ padding: "6px 10px" }}>
            Edit
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            style={{ padding: "6px 10px" }}
            aria-label={`Delete ${todo.text}`}
            title="Delete"
          >
            ✕
          </button>
        </>
      ) : (
        <>
          <button onClick={saveEdit} style={{ padding: "6px 10px" }}>
            Save
          </button>
          <button onClick={cancelEdit} style={{ padding: "6px 10px" }}>
            Cancel
          </button>
        </>
      )}
    </li>
  );
}
