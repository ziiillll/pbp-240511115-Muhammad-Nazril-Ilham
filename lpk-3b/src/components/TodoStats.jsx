import React from "react";

export default function TodoStats({ todos }) {
  // Menghitung jumlah tugas yang belum selesai.
  const belum = todos.filter((todo) => !todo.selesai).length;

  return <p className="todo-stats">{belum} tugas belum selesai</p>;
}
