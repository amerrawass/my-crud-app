import { useEffect, useMemo, useState } from "react";
import ItemRow from "../components/ItemRow";

const STORAGE_KEY = "my_crud_items_v1";

export default function Home() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          setItems(JSON.parse(saved));
          return;
        }

        const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=8");
        const data = await res.json();

        const normalized = data.map((t) => ({
          id: t.id,
          title: t.title,
        }));

        setItems(normalized);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }

    init();
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, loading]);

  function addItem() {
    const value = text.trim();
    if (!value) return;

    const newItem = {
      id: Date.now(),
      title: value,
    };

    setItems((prev) => [newItem, ...prev]);
    setText("");
  }

  function deleteItem(id) {
    setItems((prev) => prev.filter((x) => x.id !== id));
  }

  function updateItem(id, newTitle) {
    setItems((prev) =>
      prev.map((x) => (x.id === id ? { ...x, title: newTitle } : x))
    );
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((x) => x.title.toLowerCase().includes(q));
  }, [items, query]);

  return (
    <div className="min-h-screen bg-[#0b1020] text-white">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">
                My CRUD App
              </h1>
              <p className="mt-1 text-sm text-white/60">
                Add • List • Edit • Delete — with LocalStorage + first-load API
              </p>
            </div>

            <button
              onClick={() => {
                localStorage.removeItem(STORAGE_KEY);
                location.reload();
              }}
              className="rounded-xl bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/15"
              title="Reset local data"
            >
              Reset
            </button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="text-xs text-white/60">New item</label>
              <input
                className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-white/30"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type something..."
                onKeyDown={(e) => e.key === "Enter" && addItem()}
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={addItem}
                className="w-full rounded-xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-black hover:bg-cyan-300"
              >
                Add
              </button>
            </div>

            <div className="sm:col-span-3">
              <label className="text-xs text-white/60">Search</label>
              <input
                className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-white/30"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search items..."
              />
            </div>
          </div>

          <div className="mt-6">
            {loading ? (
              <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-sm text-white/70">
                Loading...
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-sm text-white/70">
                No items found.
              </div>
            ) : (
              <ul className="space-y-3">
                {filtered.map((item) => (
                  <ItemRow
                    key={item.id}
                    item={item}
                    onDelete={deleteItem}
                    onUpdate={updateItem}
                  />
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 text-xs text-white/50">
            Tip: Add item بالـ Enter، و Edit ثم Save للتعديل.
          </div>
        </div>
      </div>
    </div>
  );
}