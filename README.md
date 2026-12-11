# EduPulse Frontend — Next.js Web GUI Dashboard

Repositori frontend Web GUI untuk aplikasi **Student Performance Analytics (*EduPulse Analytics System*)**, Tugas Besar Pemrograman Berorientasi Objek (PBO) Semester 5 — S1 Sains Data, Fakultas Informatika, Telkom University Bandung (Kelompok 2).

## Tech Stack
- **Framework**: Next.js (App Router) + React + TypeScript
- **Styling**: Tailwind CSS (mengikuti token desain di [`DESIGN.md`](./DESIGN.md))
- **Tipografi**: Plus Jakarta Sans & JetBrains Mono
- **Charting**: Recharts / Chart.js
- **Backend Integration**: REST API JSON ke `edupulse-backend` (Spring Boot Java, default `http://localhost:8080/api/v1`)

## Fitur Utama Dashboard
1. **Ringkasan KPI & Klaster Performa**: Total mahasiswa, rata-rata IPK, tingkat kehadiran, jumlah mahasiswa berisiko, dan distribusi klaster (*High Achiever*, *On-Track*, *Underperforming*).
2. **Manajemen Mahasiswa & Presensi**: Daftar mahasiswa Reguler & Beasiswa, filter risiko, pengurutan IPK, dan pencatatan presensi.
3. **Input Komponen Nilai**: Penambahan `NilaiTugas`, `NilaiUjian`, dan `NilaiPraktikum` per mata kuliah.
4. **Early Warning System (Traffic-Light Badges)**: Peringatan dini presensi < 75%, tugas < 60%, UTS < 50, dan syarat IPK beasiswa beserta rekomendasi tindakan.
5. **Visualisasi Tren & Ekspor Laporan**: Grafik tren nilai/IPK, distribusi nilai mata kuliah, serta unduh laporan `.txt` / `.csv`.

## Konfigurasi Environment
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api/v1
```

## Status Repositori
Repositori ini baru diinisialisasi (`git init`) dan siap untuk tahap scaffolding proyek Next.js (App Router) + Tailwind CSS.
