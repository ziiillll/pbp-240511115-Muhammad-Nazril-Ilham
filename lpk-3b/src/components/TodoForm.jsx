import React, { useState } from "react";

export default function TodoForm({ onTambah }) {
  // Menyimpan tulisan yang sedang diketik pada input.
  const [teks, setTeks] = useState("");

  const submit = (e) => {
    e.preventDefault();

    // Jangan menambahkan tugas jika input masih kosong.
    if (teks.trim()) {
      onTambah(teks.trim());
      setTeks("");
    }
  };

  return (
    <form onSubmit={submit} className="todo-form">
      <input
        type="text"
        value={teks}
        onChange={(e) => setTeks(e.target.value)}
        placeholder="Tulis tugas baru..."
        aria-label="Tugas baru"
      />
      <button type="submit">Tambah</button>
    </form>
  );
}
