# EduPulse Frontend (Tampilan Web)

Proyek ini adalah **Frontend (Tampilan Web)** untuk aplikasi **EduPulse Analytics** (Tugas Besar PBO Kelompok 2, S1 Sains Data, Universitas Telkom Bandung).

---

## 1. Penjelasan Sederhana (Untuk Orang Awam)

Aplikasi ini hanyalah **layar tampilan** yang kamu buka di browser (Chrome, Safari, Edge).
- Semua hitungan penting (IPK, syarat UAS, deteksi risiko, laporan) **tidak dihitung di sini**, melainkan dihitung oleh **Backend Java (`edupulse-backend`)**.
- Tugas Frontend ini adalah menampilkan hasil hitungan Java tersebut dalam bentuk **kartu ringkasan, grafik interaktif, tabel yang bisa diklik, dan tombol unduh laporan**.

Karena itu, pastikan **Backend Java sudah menyala terlebih dahulu** di port `8080` sebelum membuka website ini.

---

## 2. Cara Menjalankan (Cukup 3 Langkah)

Pastikan di laptop sudah terpasang **Node.js** (cek dengan mengetik `node -v` di Terminal).

1. Buka Terminal di dalam folder `edupulse-frontend`.
2. Pasang paket yang dibutuhkan (cukup sekali di awal):
   ```bash
   npm install
   ```
3. Nyalakan server tampilan web:
   ```bash
   npm run dev
   ```
4. Buka browser lalu ketik alamat: **`http://localhost:3000`**

### Cara Menjalankan via Docker (Opsional)
```bash
docker build -t edupulse-frontend .
docker run -p 3000:3000 edupulse-frontend
```

---

## 3. Struktur Folder Sederhana (Hanya 4 Folder)

Semua kode tampilan ada di dalam folder `src/` dan sengaja dibuat datar agar mudah dicari:

```text
src/
├── app/            -> Halaman utama yang tampil di browser
├── components/     -> Potongan tampilan (grafik, tabel, modal, sidebar)
├── lib/            -> Penghubung ke Backend Java
└── types/          -> Daftar nama kolom data dari Backend Java
```

### Isi Folder `src/app/` (Halaman Website)
| File | Halaman di Browser | Isi Halaman |
| :--- | :--- | :--- |
| `layout.tsx` | Semua halaman | Kerangka dasar, jenis huruf, dan pembungkus sidebar |
| `globals.css` | Semua halaman | Pengaturan warna dasar monokrom |
| `page.tsx` | `http://localhost:3000/` | **Dasbor**: kartu KPI, peta sebaran interaktif, klaster, tabel interaktif, grafik tren IPK dan distribusi nilai |
| `mahasiswa/page.tsx` | `http://localhost:3000/mahasiswa` | **Mahasiswa**: daftar lengkap mahasiswa, filter risiko, pencarian, tombol tambah mahasiswa |
| `mahasiswa/[nim]/page.tsx` | `http://localhost:3000/mahasiswa/103052400009` | **Detail Mahasiswa**: ubah presensi, tambah nilai Tugas/Ujian/Praktikum, lihat analisis dan peringatan |
| `matakuliah/page.tsx` | `http://localhost:3000/matakuliah` | **Mata Kuliah**: daftar mata kuliah aktif dan formulir tambah mata kuliah |
| `laporan/page.tsx` | `http://localhost:3000/laporan` | **Laporan**: pratinjau laporan dan tombol unduh file TXT atau CSV |

### Isi Folder `src/components/` (Potongan Tampilan)
| File | Fungsi (Bahasa Sederhana) |
| :--- | :--- |
| `AppShell.tsx` | Menu samping (sidebar) dan bilah atas aplikasi |
| `InteractiveScatterChart.tsx` | Grafik titik sebaran IPK dan Presensi (bisa diklik per mahasiswa) |
| `InteractiveStudentTable.tsx` | Tabel mahasiswa di Dasbor (bisa urutkan kolom, cari, filter, dan klik baris) |
| `StudentDetailDrawer.tsx` | Panel geser di sisi kanan yang muncul saat titik grafik atau baris tabel diklik |
| `ClusterChart.tsx` | Grafik batang distribusi nilai huruf dan kartu Klaster Performa yang bisa diklik untuk menyaring data |
| `GpaTrendChart.tsx` | Grafik garis tren IPK antar semester |
| `AddStudentModal.tsx` | Jendela pop-up formulir tambah mahasiswa baru |
| `RiskBadge.tsx` | Label status risiko (`Aman`, `Pantau`, `Tinggi`, `Kritis`) dan klaster (`Unggul`, `Stabil`, `Rentan`) |
| `WarningList.tsx` | Pemisah tampilan peringatan **Prioritas Urgen** dan **Perhatian Mata Kuliah** |
| `ConnectionBanner.tsx` | Pesan pemberitahuan jika Backend Java belum dinyalakan |

### Isi Folder `src/lib/` dan `src/types/`
- `src/lib/api.ts` — Satu-satunya file yang menghubungi Backend Java di `http://localhost:8080/api/v1`.
- `src/types/akademik.ts` — Daftar bentuk data (seperti NIM, nama, IPK, presensi) agar cocok dengan data yang dikirim Java.

---

## 4. Jika Muncul Masalah Saat Membuka Website

1. **Muncul pesan "Koneksi Backend Terputus"**
   Artinya server Java belum menyala. Buka terminal lain, masuk ke folder `edupulse-backend`, lalu jalankan `./mvnw spring-boot:run`. Setelah menyala, klik tombol **Muat Ulang**.
2. **Tampilan berantakan / tanpa warna**
   Jangan jalankan `npm run build` saat `npm run dev` sedang berjalan. Hentikan `npm run dev` (`Ctrl + C`), hapus folder `.next`, lalu jalankan `npm run dev` lagi.

---

## 5. Library yang Digunakan
Sengaja dibuat minimal agar ringan dan mudah dipelajari:
- **Next.js dan React** — Framework pembuat halaman web.
- **Tailwind CSS** — Pengatur tata letak dan tampilan monokrom.
- **Recharts** — Pembuat grafik garis, batang, dan sebaran titik.
- **Lucide React** — Ikon sederhana.
