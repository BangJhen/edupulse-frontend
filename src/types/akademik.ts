export type TipeMahasiswa = "REGULER" | "BEASISWA";
export type TingkatRisiko = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type TipeKomponenNilai = "TUGAS" | "UJIAN" | "PRAKTIKUM";

export interface DistribusiKlaster {
  highAchiever: number;
  onTrack: number;
  underperforming: number;
}

export interface TrenIpkPoint {
  semester: string;
  rataRataIpk: number;
  batasKritis: number;
}

export interface DistribusiHurufPoint {
  huruf: string;
  jumlah: number;
}

export interface AlertItem {
  nim: string;
  nama: string;
  tipe: TipeMahasiswa;
  ipk: number;
  presensi: number;
  tingkatRisiko: TingkatRisiko;
  klaster: string;
  peringatan: string[];
  rekomendasi: string[];
}

export interface DashboardSummary {
  totalMahasiswaTerdaftar: number;
  rataRataIpk: number;
  rataRataKehadiran: number;
  jumlahAtRisk: number;
  distribusiKlaster: DistribusiKlaster;
  trenIpkSemester: TrenIpkPoint[];
  distribusiNilaiHuruf: DistribusiHurufPoint[];
  daftarPeringatan: AlertItem[];
}

export interface StudentSummary {
  nim: string;
  nama: string;
  semester: number;
  tipe: TipeMahasiswa;
  detailTipe: string;
  ipkMinimumSyarat: number | null;
  beasiswaAman: boolean | null;
  ipk: number;
  persentaseHadir: number;
  memenuhiSyaratUjian: boolean;
  klasterPerforma: string;
  tingkatRisiko: TingkatRisiko;
  statusAkademik: string;
  jumlahPeringatan: number;
}

export interface PresensiDto {
  totalPertemuan: number;
  jumlahHadir: number;
  jumlahIzin: number;
  jumlahSakit: number;
  jumlahAlpa: number;
  persentaseHadir: number;
  memenuhiSyaratUjian: boolean;
  ringkasan: string;
}

export interface KomponenNilaiDto {
  tipe: TipeKomponenNilai;
  namaKomponen: string;
  bobotPersen: number;
  nilaiMentah: number;
  nilaiTertimbang: number;
  detail: string;
}

export interface RekapNilaiDto {
  kodeMK: string;
  namaMK: string;
  sks: number;
  dosenPengampu: string;
  nilaiAkhir: number;
  nilaiHuruf: string;
  nilaiMutu: number;
  komponen: KomponenNilaiDto[];
}

export interface AnalisisNilaiDto {
  statistik: Record<string, number>;
  performa: string;
  mataKuliahKritis: string[];
  ringkasan: string;
}

export interface AnalisisKehadiranDto {
  statistik: Record<string, number>;
  performa: string;
  risikoKetidakhadiran: boolean;
  ringkasan: string;
}

export interface EarlyWarningDto {
  lulus: boolean;
  tingkatRisiko: TingkatRisiko;
  peringatanDini: string[];
  rekomendasiTindakan: string[];
}

export interface TrenIpsPoint {
  semester: string;
  ips: number;
}

export interface StudentDetail extends StudentSummary {
  presensi: PresensiDto;
  rekapNilai: RekapNilaiDto[];
  analisisNilai: AnalisisNilaiDto;
  analisisKehadiran: AnalisisKehadiranDto;
  earlyWarning: EarlyWarningDto;
  trenIps: TrenIpsPoint[];
}

export interface CreateStudentPayload {
  nim: string;
  nama: string;
  semester: number;
  tipe: TipeMahasiswa;
  jalurMasuk?: string;
  jenisBeasiswa?: string;
  ipkMinimumSyarat?: number;
  totalPertemuan: number;
  jumlahHadir: number;
  jumlahIzin: number;
  jumlahSakit: number;
  jumlahAlpa: number;
}

export interface UpdatePresensiPayload {
  totalPertemuan: number;
  jumlahHadir: number;
  jumlahIzin: number;
  jumlahSakit: number;
  jumlahAlpa: number;
}

export interface AddKomponenNilaiPayload {
  kodeMK: string;
  tipeKomponen: TipeKomponenNilai;
  namaKomponen: string;
  bobotPersen: number;
  nilaiMentah: number;
  jumlahTugasSelesai?: number;
  totalTugasWajib?: number;
  tipeUjian?: string;
  remidial?: boolean;
  nilaiLaporan?: number;
  nilaiResponsi?: number;
}

export interface MataKuliahItem {
  kodeMK: string;
  namaMK: string;
  sks: number;
  dosenPengampu: string;
  jumlahPeserta: number;
  rataRataNilai: number;
  distribusiHuruf: Record<string, number>;
}

export interface CreateMataKuliahPayload {
  kodeMK: string;
  namaMK: string;
  sks: number;
  dosenPengampu: string;
}

export interface ReportPreview {
  format: string;
  content: string;
  generatedAt: string;
}
