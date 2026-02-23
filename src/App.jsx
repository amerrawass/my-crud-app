import { useEffect, useMemo, useState } from "react";

function safeParse(value, fallback) {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const STORAGE_KEY = "my_crud_items";

  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? safeParse(saved, []) : [];
  });

  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const isEditing = editingId !== null;

  const editingItem = useMemo(
    () => items.find((x) => x.id === editingId),
    [items, editingId]
  );

  useEffect(() => {
    if (editingItem) setText(editingItem.name);
    if (!editingItem && editingId !== null) setEditingId(null);
  }, [editingItem, editingId]);

  function addOrUpdate() {
    const value = text.trim();
    if (!value) return;

    if (isEditing) {
      setItems((prev) =>
        prev.map((it) => (it.id === editingId ? { ...it, name: value } : it))
      );
      setEditingId(null);
      setText("");
      return;
    }

    const newItem = { id: crypto?.randomUUID?.() ?? String(Date.now()), name: value };
    setItems((prev) => [newItem, ...prev]);
    setText("");
  }

  function startEdit(id) {
    setEditingId(id);
  }

  function cancelEdit() {
    setEditingId(null);
    setText("");
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((it) => it.id !== id));
    if (editingId === id) cancelEdit();
  }

  function clearAll() {
    setItems([]);
    cancelEdit();
  }

  return (
    <div className="min-h-screen w-screen bg-gradient-to-b from-[#070b16] to-[#0c1633] flex items-center justify-center p-6">
      <div className="w-[min(980px,96vw)] rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.45)] p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
              My CRUD App
            </h1>
            <p className="mt-2 text-white/60">
              Add • List • Edit • Delete (LocalStorage)
            </p>
          </div>

          <button
            onClick={clearAll}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
          >
            Clear all
          </button>
        </div>

        <div className="mt-7 flex flex-col md:flex-row gap-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addOrUpdate()}
            placeholder={isEditing ? "Update item..." : "Add item..."}
            className="flex-1 rounded-2xl bg-white/10 border border-white/10 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-white/30"
          />

          <button
            onClick={addOrUpdate}
            className="rounded-2xl px-6 py-3 font-semibold text-white bg-[#2b5cff] hover:bg-[#3b6cff] shadow-lg shadow-[#2b5cff]/20"
          >
            {isEditing ? "Update" : "Add"}
          </button>

          {isEditing && (
            <button
              onClick={cancelEdit}
              className="rounded-2xl px-6 py-3 font-semibold text-white/80 bg-white/10 hover:bg-white/15 border border-white/10"
            >
              Cancel
            </button>
          )}
        </div>

        <div className="mt-6">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white/70">
              No items yet. Add your first one 👆
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-center justify-between gap-3"
                >
                  <div className="text-white font-medium break-words">
                    {item.name}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => startEdit(item.id)}
                      className="rounded-xl px-4 py-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/10"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="rounded-xl px-4 py-2 text-sm font-semibold text-white bg-red-500/20 hover:bg-red-500/30 border border-red-500/30"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 text-xs text-white/40">
Tip: Type an item and press Enter to add it quickly.        </div>
      </div>
    </div>
  );
}