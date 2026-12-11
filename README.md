# EduPulse Analytics — Frontend (Next.js + Tailwind CSS)

Antarmuka Web GUI untuk **EduPulse Analytics System** (*Student Performance Analytics*), Tugas Besar Pemrograman Berorientasi Objek (PBO) Semester 5 — S1 Sains Data, Fakultas Informatika, Universitas Telkom Bandung (Kelompok 2).

Aplikasi ini berfungsi sebagai *presentation layer* ringan yang berkomunikasi langsung dengan **Backend Java Spring Boot (`edupulse-backend`)** melalui REST API `/api/v1`.

---

## Prasyarat

- **Node.js 18+** (disarankan Node 20+) dan **npm**.
- **Backend Java (`edupulse-backend`)** sudah berjalan di `http://localhost:8080`.

---

## Cara Menjalankan (Lokal)

1. **Install dependensi**:
   ```bash
   npm install
   ```

2. **Konfigurasi URL Backend** *(opsional, default sudah mengarah ke `http://localhost:8080/api/v1`)*:
   ```bash
   cp .env.example .env.local
   ```
   Isi `.env.local`:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api/v1
   ```

3. **Jalankan mode development**:
   ```bash
   npm run dev
   ```

4. Buka browser dan akses: **`http://localhost:3000`**

### Build Produksi
```bash
npm run build
npm run start
```

### Menjalankan dengan Docker
```bash
docker build --build-arg NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api/v1 -t edupulse-frontend .
docker run -p 3000:3000 edupulse-frontend
```

---

## Library yang Digunakan (Minimal & Terarah)

- **Next.js 15 (App Router) & React 19** — Routing & rendering halaman modular.
- **Tailwind CSS v4** — Styling konsisten mengikuti sistem desain institusional (*Telkom Maroon* `#A31C24`, *Deep Academic Navy* `#1B2A4A`, *Plus Jakarta Sans* & *JetBrains Mono*).
- **Recharts** — Visualisasi tren IPK semester dan distribusi nilai huruf.
- **Lucide React** — Ikon antarmuka minimalis.

---

## Struktur Folder Modular

```text
src/
├── app/
│   ├── layout.tsx              # Font (Plus Jakarta Sans, JetBrains Mono) & AppShell
│   ├── globals.css             # Token warna & styling dasar
│   ├── page.tsx                # Dasbor Analitik (KPI, Grafik, Early Warning Alerts)
│   ├── mahasiswa/
│   │   ├── page.tsx            # Daftar Mahasiswa (filter risiko, cari, sort IPK, tambah)
│   │   └── [nim]/page.tsx      # Detail Mahasiswa (presensi, input nilai polimorfis, analisis)
│   ├── matakuliah/page.tsx     # Katalog Mata Kuliah & tambah mata kuliah
│   └── laporan/page.tsx        # Pratinjau & ekspor Academic Health Sheet (.txt / .csv)
├── components/
│   ├── layout/AppShell.tsx     # Sidebar navigasi responsif
│   ├── dashboard/              # GpaTrendChart, ClusterChart
│   ├── mahasiswa/              # AddStudentModal
│   └── ui/                     # RiskBadge, ConnectionBanner
├── lib/api.ts                  # Typed fetch client ke Backend Java (/api/v1)
└── types/akademik.ts           # Kontrak TypeScript 1:1 dengan Java DTO
```

---

## Troubleshooting Koneksi ke Backend

- Jika muncul banner **"Tidak dapat terhubung ke Backend Java"**, pastikan `edupulse-backend` sudah berjalan di port `8080` (`./mvnw spring-boot:run`).
- Jika menjalankan Frontend di port selain `3000`, tambahkan origin tersebut pada environment variable `EDUPULSE_CORS_ALLOWED_ORIGINS` di sisi Backend.
