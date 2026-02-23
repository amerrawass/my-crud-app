import { useEffect, useState } from "react";

export default function TodoForm({ onAdd, onUpdate, editingTodo, onCancelEdit }) {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (editingTodo) setTitle(editingTodo.title);
    else setTitle("");
  }, [editingTodo]);

  function handleSubmit(e) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;

    if (editingTodo) {
      onUpdate({ ...editingTodo, title: value });
    } else {
      onAdd(value);
    }
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full">
      <input
        className="flex-1 border rounded-lg px-3 py-2"
        placeholder={editingTodo ? "Update todo..." : "Add a new todo..."}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button className="bg-black text-white px-4 py-2 rounded-lg">
        {editingTodo ? "Update" : "Add"}
      </button>

      {editingTodo && (
        <button
          type="button"
          onClick={onCancelEdit}
          className="border px-4 py-2 rounded-lg"
        >
          Cancel
        </button>
      )}
    </form>
  );
}