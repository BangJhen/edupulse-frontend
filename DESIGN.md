# 🎨 Design System & Visual Guidelines
## EduPulse: Student Performance Analytics System
**Fakultas Informatika — Universitas Telkom Bandung**  
**Program Studi**: S1 Sains Data | **Mata Kuliah**: Pemrograman Berorientasi Objek (PBO)  
**Tahun Akademik**: 2026 / 2027  

---

## 1. Filosofi & Arah Desain (*Design Direction*)

Aplikasi **Student Performance Analytics (*EduPulse*)** dirancang dengan filosofi **"Academic Precision & Early Intervention"**. 

Sistem ini ditujukan untuk civitas akademika (dosen wali, kaprodi, dan mahasiswa sains data) yang mengutamakan kecepatan membaca data, kejelasan indikator risiko, dan keakuratan angka. Desain menghindari estetika *generic dark SaaS* atau *playful consumer apps*, melainkan mengedepankan tampilan analitik institusional yang bersih, terstruktur, dan bernilai fungsional tinggi (*Scandinavian data minimalism meets institutional authority*).

---

## 2. Standar Tipografi (*Typography System*)

Sistem tipografi dipisahkan secara tegas antara **dokumen akademik formal** dan **antarmuka aplikasi web (Web GUI)** guna menjamin konsistensi presentasi:

### A. Dokumen Akademik Formal (Proposal, Laporan, & Word .docx)
* **Font Family Utama**: **Times New Roman**
* **Ukuran & Hierarki Teks**:
  * **Judul Utama Dokumen**: 14 pt, **Bold**, Spasi 1.15, Rata Tengah (*Center*).
  * **Heading 1 / BAB**: 12 pt, **Bold**, ALL CAPS, Spasi 1.15, Rata Kiri/Tengah.
  * **Heading 2 / Sub-bab**: 12 pt, **Bold**, Title Case, Spasi 1.15, Rata Kiri.
  * **Body Text (Paragraf)**: 12 pt, Regular, Spasi 1.15 (atau 1.5 sesuai panduan Telkom), *Justified* / Rata Kiri-Kanan, Indentasi awal paragraf 1 cm.
  * **Teks Tabel**: 10 pt (atau 9 pt untuk tabel padat), Regular, Spasi Single (1.0), Padding sel 120–140 dxa.
  * **Header Tabel**: 10 pt, **Bold**, Background Navy Gelap (`#1E293B`), Teks Putih (`#FFFFFF`), Rata Tengah.
* **Margin Halaman Standar Telkom (A4)**:
  * Kiri: **4 cm** (untuk jilid)
  * Atas: **3 cm**
  * Kanan: **3 cm**
  * Bawah: **3 cm**

### B. Antarmuka Web GUI (Next.js / React Dashboard)
* **Font Utama (Interface & Body)**: **Plus Jakarta Sans** atau **Inter** (sangat nyaman dibaca pada layar monitor dengan berbagai resolusi).
* **Font Angka & Kode (Monospace)**: **JetBrains Mono** (digunakan untuk NIM, Kode Mata Kuliah, Nilai Mutu, dan Angka IPK agar sejajar vertikal).
* **Skala Tipografi Web**:
  * *Hero / Page Title*: `text-2xl font-bold tracking-tight text-slate-900` (24px)
  * *Section Title*: `text-lg font-semibold text-slate-800` (18px)
  * *Card Label*: `text-xs font-medium uppercase tracking-wider text-slate-500` (12px)
  * *Metric Value*: `text-3xl font-extrabold font-mono text-slate-900` (30px)
  * *Table Cell*: `text-sm text-slate-700` (14px)

---

## 3. Palet Warna (*Color Palette Tokens*)

Palet warna dibangun di atas fondasi netral bernuansa slate dengan aksen warna semantik **"Traffic Light"** yang memiliki signifikansi akademik langsung:

| Token Warna | Hex Code | Contoh Penggunaan | Makna Semantik |
| :--- | :---: | :--- | :--- |
| **Canvas Background** | `#F8FAFC` | Latar belakang halaman dasbor web | Bersih, sejuk, tidak melelahkan mata (*Slate 50*) |
| **Card Surface** | `#FFFFFF` | Latar kartu metrik, tabel, kontainer | Putih murni kontras tinggi |
| **Primary Navy** | `#0F172A` | Teks utama, header tabel, tombol primer | Otoritas institusional, kontras teks maksimal (*Slate 900*) |
| **Border Hairline** | `#E2E8F0` | Garis tepi kartu, divider, outline tabel | Batas struktural rapi (*Slate 200*) |
| **Border Active** | `#CBD5E1` | Garis tabel dalam, input focus border | Penegas grid (*Slate 300*) |
| **Emerald Safe (Hijau)** | `#059669` / `#ECFDF5` | Badge *Safe*, IPK $\ge 3.50$, Presensi $\ge 85\%$ | Performa aman / *High Achiever* |
| **Amber Warning (Kuning)** | `#D97706` / `#FFFBEB` | Badge *Warning*, Presensi $75\%-80\%$, Tugas Telat | Peringatan dini / perlu perhatian |
| **Crimson Critical (Merah)** | `#DC2626` / `#FEF2F2` | Badge *Critical Risk*, Presensi $<75\%$, IPK $<2.00$ | Bahaya tidak lulus / tindakan segera |
| **Telkom Academic Blue** | `#1D4ED8` / `#EFF6FF` | Tautan aktif, bar chart rata-rata, SKS pill | Identitas akademik Telkom University |

---

## 4. Desain Komponen Dasbor (*Component Specs*)

### A. Kartu Metrik Ringkasan (*Summary Stat Card*)
* **Bentuk**: Kotak dengan sudut halus (*border-radius*: 8px / `rounded-lg`).
* **Border & Shadow**: `border border-slate-200 shadow-sm bg-white p-5`.
* **Anatomi**:
  1. Label atas (abu-abu kecil, misal: "TOTAL MAHASISWA TERDAFTAR").
  2. Angka utama besar font-mono (misal: "128").
  3. Keterangan status bawah (badge kecil dengan indikator persentase atau perbandingan).

### B. Badge Indikator Risiko (*Traffic-Light Status Badge*)
* Bentuk *pill* (`rounded-full px-2.5 py-0.5 text-xs font-semibold`).
* Selalu menggunakan kombinasi titik warna (*dot indicator*) + label teks:
  * 🟢 **Aman**: Lingkaran hijau + teks `"LOW RISK / ON TRACK"` (bg: `#ECFDF5`, text: `#065F46`).
  * 🟡 **Peringatan**: Lingkaran kuning + teks `"MODERATE / WATCH"` (bg: `#FFFBEB`, text: `#92400E`).
  * 🔴 **Kritis**: Lingkaran merah + teks `"CRITICAL / AT-RISK"` (bg: `#FEF2F2`, text: `#991B1B`).

### C. Tabel Data Akademik
* Header tabel berwarna gelap (`#1E293B`) dengan teks putih tebal.
* Baris bergaris selang-seling (*zebra striping*): Putih murni (`#FFFFFF`) dan Slate lembut (`#F8FAFC`).
* Format perataan teks:
  * Kolom No & Status: Rata Tengah (*Center*).
  * Kolom Nama & Mata Kuliah: Rata Kiri (*Left*).
  * Kolom Nilai, Bobot, Presensi, dan IPK: Rata Kanan (*Right*) dengan font monospace agar desimal lurus vertikal.

### D. Visualisasi Grafik (Chart.js / Recharts)
* **Grafik Garis Tren IPK**: Garis solid warna Biru Telkom (`#1D4ED8`) dengan titik data bulat, dilengkapi garis horizontal putus-putus merah (`#DC2626`) sebagai ambang batas IPK Kritis 2.00.
* **Grafik Batang Distribusi Nilai**: Batang vertikal dengan warna gradasi biru-slate untuk kelompok nilai A, AB, B, BC, C, D, dan E.

---

## 5. Panduan Prompting Gambar & Diagram (*Master Image Prompting Guidelines*)

Untuk memastikan seluruh materi visual (flowchart, UI mockup, ilustrasi modul) yang di-*generate* menggunakan AI (Midjourney, DALL-E, Ideogram, dsb.) memiliki konsistensi visual yang seragam, gunakan formula berikut:

### 📐 Rumus Master Prompt:
$$\text{[Subjek & Tipe Gambar]} + \text{[Konteks Sistem: EduPulse Analytics]} + \text{[Struktur Konten/Flow]} + \text{[Palet Warna & Gaya Visual]} + \text{[Parameter Teknis]}$$

### A. Template Prompt untuk Diagram Alur / Feature Flowchart
```text
Professional modern technical flowchart diagram for an academic software named "EduPulse: Student Performance Analytics". 
Structured horizontal layout on pure white background (#FFFFFF). 
Left side: Input nodes for Student Profiles, Course Catalog, Attendance Records, and Multi-component Scores. 
Center: Core Java OOP calculation engine with weighted GPA computation and rule-based risk evaluation. 
Right side: Output dashboard with interactive trend charts and red-yellow-green early warning indicator cards. 
Visual style: Clean vector infographic, crisp lines, 90-degree orthogonal connectors, navy blue (#0F172A) and slate gray accents with emerald green and amber badges. Minimalist, high contrast, publication-quality, 8k resolution. --ar 16:9
```

### B. Template Prompt untuk Mockup Antarmuka Web Dashboard
```text
Sleek, modern web dashboard UI mockup for "EduPulse Student Performance Analytics". 
Clean white and slate-50 background, crisp layout designed with Tailwind CSS aesthetics. 
Top navigation bar with academic institution logo and user profile. 
Main view contains:
- 4 top metric cards: Total Students, Class Average GPA (3.42), Attendance Rate (91.2%), and At-Risk Alerts (3 Critical).
- Center left: Elegant line chart tracking semester GPA trends across 6 semesters with a red warning threshold line.
- Center right: Performance clustering doughnut chart and early warning alert list with traffic-light badges.
- Bottom: Structured academic data table with zebra rows, monospaced student IDs, and action buttons. 
Crisp typography in Plus Jakarta Sans, ultra-clean UI, professional SaaS design, trending on Dribbble, Figma vector preview. --ar 16:9
```

### 🚫 Kata Kunci Negatif (*Negative Prompts / Hal yang Harus Dihindari*):
* `dark neon`, `cyberpunk`, `glowing glassmorphism overload`, `futuristic HUD`, `fantasy gaming UI`, `blurry text`, `distorted flowchart arrows`, `cluttered icons`, `3D cartoon characters`, `low resolution`.

---

## 6. Berkas Terkait di Workspace
1. **Word Document Tabel 2.1 (Times New Roman)**:  
   👉 [**`Tabel_2.1_Pemetaan_7_Konsep_OOP.docx`**](file:///Users/bangjhener/Desktop/Telkom/Semester%205/PBO/Tubes/Tabel_2.1_Pemetaan_7_Konsep_OOP.docx)
2. **Dokumen Proposal Utama**:  
   👉 [**`Proposal Tugas Besar PBO_Kelompok 2.md`**](file:///Users/bangjhener/Desktop/Telkom/Semester%205/PBO/Tubes/Proposal%20Tugas%20Besar%20PBO_Kelompok%202.md)
3. **Diagram Kelas Resmi (Mermaid Monochrome)**:  
   👉 [**`Class_Diagram_EduPulse.png`**](file:///Users/bangjhener/Desktop/Telkom/Semester%205/PBO/Tubes/Class_Diagram_EduPulse.png)
