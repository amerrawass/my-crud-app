import { useState } from "react";

export default function ItemRow({ item, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(item.name);

  function save() {
    const value = draft.trim();
    if (!value) return;
    onUpdate(item.id, value);
    setIsEditing(false);
  }

  function cancel() {
    setDraft(item.name);
    setIsEditing(false);
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-white/10 p-4">
      {/* LEFT */}
      <div className="flex-1">
        {!isEditing ? (
          <p className="text-white text-sm break-words">{item.name}</p>
        ) : (
          <input
            className="w-full rounded-lg bg-white/10 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && save()}
          />
        )}
      </div>

      {/* RIGHT BUTTONS */}
      <div className="flex items-center gap-2">
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="rounded-lg bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20"
          >
            Edit
          </button>
        ) : (
          <>
            <button
              onClick={save}
              className="rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-black hover:bg-emerald-300"
            >
              Save
            </button>
            <button
              onClick={cancel}
              className="rounded-lg bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20"
            >
              Cancel
            </button>
          </>
        )}

        <button
          onClick={() => onDelete(item.id)}
          className="rounded-lg bg-black/40 px-4 py-2 text-sm font-semibold text-red-400 hover:bg-black/60"
        >
          Delete
        </button>
      </div>
    </div>
  );
}