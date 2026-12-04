import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";
import TodoStats from "./components/TodoStats.jsx";
import "./App.css";

export default function App() {
  // Mengambil data yang pernah disimpan, lalu menjadikannya state awal.
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("todos")) || [];
    } catch (error) {
      console.error("Data tugas tidak dapat dibaca:", error);
      return [];
    }
  });

  // Menyimpan data setiap kali daftar tugas berubah.
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Menambahkan tugas baru.
  const tambah = (teks) => {
    const tugasBaru = {
      id: Date.now(),
      teks: teks,
      selesai: false
    };

    setTodos([...todos, tugasBaru]);
  };

  // Menghapus tugas berdasarkan ID.
  const hapus = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Mengubah status tugas: selesai atau belum selesai.
  const toggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, selesai: !todo.selesai }
          : todo
      )
    );
  };

  return (
    <div className="app">
      <h1>📝 To-Do List</h1>

      <TodoForm onTambah={tambah} />
      <TodoStats todos={todos} />
      <TodoList
        todos={todos}
        onHapus={hapus}
        onToggle={toggle}
      />
    </div>
  );
}
