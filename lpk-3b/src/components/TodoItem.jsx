import React from "react";

export default function TodoItem({ todo, onHapus, onToggle }) {
  return (
    <li className={`todo-item ${todo.selesai ? "selesai" : ""}`}>
      <input
        type="checkbox"
        checked={todo.selesai}
        onChange={() => onToggle(todo.id)}
        aria-label={`Tandai ${todo.teks} sebagai selesai`}
      />

      <span className="teks">{todo.teks}</span>

      <button
        type="button"
        className="hapus"
        onClick={() => onHapus(todo.id)}
      >
        Hapus
      </button>
    </li>
  );
}
