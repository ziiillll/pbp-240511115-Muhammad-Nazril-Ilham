import React from "react";

import TodoItem from "./TodoItem.jsx";

export default function TodoList({ todos, onHapus, onToggle }) {
  // Tampilkan pesan jika belum ada tugas.
  if (todos.length === 0) {
    return <p className="kosong">Belum ada tugas. Tambahkan!</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onHapus={onHapus}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
