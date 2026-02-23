export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  return (
    <li className="flex items-center justify-between gap-3 border rounded-xl p-3">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5"
        />
        <span className={todo.completed ? "line-through text-gray-500" : ""}>
          {todo.title}
        </span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(todo)}
          className="px-3 py-1 rounded-lg border"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="px-3 py-1 rounded-lg bg-red-600 text-white"
        >
          Delete
        </button>
      </div>
    </li>
  );
}