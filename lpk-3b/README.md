# LKP 3B - To-Do List React

Project ini merupakan versi React dari aplikasi To-Do List pada LKP 3A.
Tampilan dibuat tetap sederhana dan mengikuti warna serta susunan aplikasi sebelumnya.

## Cara menjalankan

1. Buka folder `lpk-3b` di Visual Studio Code.
2. Buka terminal pada folder tersebut.
3. Jalankan perintah:

   ```bash
   npm install
   npm run dev
   ```

4. Buka alamat yang muncul di terminal, biasanya `http://localhost:5173`.

## Fitur

- Menambahkan tugas.
- Menandai tugas selesai atau belum selesai.
- Menghapus tugas.
- Menghitung jumlah tugas yang belum selesai.
- Menyimpan tugas di localStorage agar tetap ada setelah halaman di-refresh.

## Komponen React

- `App.jsx`: mengelola daftar tugas dan state utama.
- `TodoForm.jsx`: form untuk menambahkan tugas.
- `TodoStats.jsx`: menampilkan jumlah tugas yang belum selesai.
- `TodoList.jsx`: menampilkan seluruh daftar tugas.
- `TodoItem.jsx`: menampilkan satu tugas beserta checkbox dan tombol hapus.
