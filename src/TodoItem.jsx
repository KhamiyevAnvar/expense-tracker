export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="flex justify-between items-center p-4 bg-white shadow rounded mb-2">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-4 h-4"
        />
        <span
          className={`text-lg ${
            todo.completed ? "line-through text-gray-400" : ""
          }`}
        >
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-red-500 hover:text-red-700 font-bold"
      >
        ✕
      </button>
    </div>
  );
}
