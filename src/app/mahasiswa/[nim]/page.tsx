"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  PlusCircle,
  Save,
} from "lucide-react";
import { api } from "@/lib/api";
import type {
  MataKuliahItem,
  StudentDetail,
  TipeKomponenNilai,
} from "@/types/akademik";
import { ClusterBadge, RiskBadge } from "@/components/ui/RiskBadge";
import { ConnectionBanner } from "@/components/ui/ConnectionBanner";

export default function StudentDetailPage() {
  const params = useParams<{ nim: string }>();
  const nim = params.nim;

  const [student, setStudent] = useState<StudentDetail | null>(null);
  const [courses, setCourses] = useState<MataKuliahItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Presensi form state
  const [totalPertemuan, setTotalPertemuan] = useState(14);
  const [jumlahHadir, setJumlahHadir] = useState(12);
  const [jumlahIzin, setJumlahIzin] = useState(1);
  const [jumlahSakit, setJumlahSakit] = useState(0);
  const [jumlahAlpa, setJumlahAlpa] = useState(1);
  const [savingPresensi, setSavingPresensi] = useState(false);

  // Add KomponenNilai form state
  const [kodeMK, setKodeMK] = useState("");
  const [tipeKomponen, setTipeKomponen] = useState<TipeKomponenNilai>("TUGAS");
  const [namaKomponen, setNamaKomponen] = useState("Tugas Besar");
  const [bobotPersen, setBobotPersen] = useState(30);
  const [nilaiMentah, setNilaiMentah] = useState(82);
  const [jumlahTugasSelesai, setJumlahTugasSelesai] = useState(4);
  const [totalTugasWajib, setTotalTugasWajib] = useState(5);
  const [tipeUjian, setTipeUjian] = useState("UTS");
  const [remidial, setRemidial] = useState(false);
  const [nilaiLaporan, setNilaiLaporan] = useState(85);
  const [nilaiResponsi, setNilaiResponsi] = useState(80);
  const [savingNilai, setSavingNilai] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [detail, mkList] = await Promise.all([
        api.getStudentDetail(nim),
        api.getMataKuliah(),
      ]);
      setStudent(detail);
      setCourses(mkList);
      if (mkList.length > 0 && !kodeMK) {
        setKodeMK(mkList[0].kodeMK);
      }
      setTotalPertemuan(detail.presensi.totalPertemuan);
      setJumlahHadir(detail.presensi.jumlahHadir);
      setJumlahIzin(detail.presensi.jumlahIzin);
      setJumlahSakit(detail.presensi.jumlahSakit);
      setJumlahAlpa(detail.presensi.jumlahAlpa);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat profil mahasiswa.");
    } finally {
      setLoading(false);
    }
  }, [nim, kodeMK]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleUpdatePresensi = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPresensi(true);
    setError(null);
    setNotice(null);
    try {
      const updated = await api.updatePresensi(nim, {
        totalPertemuan,
        jumlahHadir,
        jumlahIzin,
        jumlahSakit,
        jumlahAlpa,
      });
      setStudent(updated);
      setNotice("Data presensi berhasil diperbarui dan dievaluasi ulang oleh EarlyWarningEvaluator.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memperbarui presensi.");
    } finally {
      setSavingPresensi(false);
    }
  };

  const handleAddNilai = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingNilai(true);
    setError(null);
    setNotice(null);
    try {
      const updated = await api.addKomponenNilai(nim, {
        kodeMK,
        tipeKomponen,
        namaKomponen,
        bobotPersen,
        nilaiMentah,
        jumlahTugasSelesai: tipeKomponen === "TUGAS" ? jumlahTugasSelesai : undefined,
        totalTugasWajib: tipeKomponen === "TUGAS" ? totalTugasWajib : undefined,
        tipeUjian: tipeKomponen === "UJIAN" ? tipeUjian : undefined,
        remidial: tipeKomponen === "UJIAN" ? remidial : undefined,
        nilaiLaporan: tipeKomponen === "PRAKTIKUM" ? nilaiLaporan : undefined,
        nilaiResponsi: tipeKomponen === "PRAKTIKUM" ? nilaiResponsi : undefined,
      });
      setStudent(updated);
      setNotice(`Komponen nilai (${tipeKomponen}) berhasil ditambahkan dan IPK dihitung ulang.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menambah komponen nilai.");
    } finally {
      setSavingNilai(false);
    }
  };

  if (loading && !student) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-64 animate-pulse rounded bg-slate-200" />
        <div className="h-48 animate-pulse rounded-lg border border-slate-200 bg-white" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/mahasiswa"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Data Mahasiswa
        </Link>
      </div>

      {error && <ConnectionBanner message={error} onRetry={loadData} />}

      {notice && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          {notice}
        </div>
      )}

      {student && (
        <>
          {/* Student Identity & Core Metrics */}
          <section className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    {student.nama}
                  </h1>
                  <RiskBadge risk={student.tingkatRisiko} />
                  <ClusterBadge klaster={student.klasterPerforma} />
                </div>
                <p className="mt-1 font-mono text-sm text-slate-600">
                  NIM {student.nim} · Semester {student.semester} ·{" "}
                  {student.tipe === "BEASISWA"
                    ? `Beasiswa (${student.detailTipe}, Syarat IPK ≥ ${student.ipkMinimumSyarat?.toFixed(2)})`
                    : `Reguler (${student.detailTipe})`}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Status Akademik: <span className="font-semibold text-slate-700">{student.statusAkademik}</span>
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <div>
                  <p className="text-xs text-slate-500">IPK Kumulatif</p>
                  <p className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-blue-700">
                    {student.ipk.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Presensi</p>
                  <p
                    className={`mt-1 font-mono text-2xl font-extrabold tabular-nums ${
                      student.presensi.memenuhiSyaratUjian
                        ? "text-emerald-700"
                        : "text-red-600"
                    }`}
                  >
                    {student.presensi.persentaseHadir.toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Syarat UAS</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {student.presensi.memenuhiSyaratUjian ? "Memenuhi" : "Diskualifikasi"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Early Warning + Abstract Analysis Results */}
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-6">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">
                  Evaluasi Risiko (EarlyWarningEvaluator)
                </h2>
                <AlertTriangle className="h-4 w-4 text-amber-600" />
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-slate-700">Peringatan Dini:</p>
                  {student.earlyWarning.peringatanDini.length === 0 ? (
                    <p className="mt-1 text-xs text-emerald-700">
                      Tidak ditemukan indikator risiko kritis.
                    </p>
                  ) : (
                    <ul className="mt-1.5 space-y-1.5 text-xs text-red-800">
                      {student.earlyWarning.peringatanDini.map((w, i) => (
                        <li
                          key={i}
                          className="rounded border border-red-200 bg-red-50 px-3 py-1.5"
                        >
                          {w}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-700">
                    Rekomendasi Tindakan:
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                    {student.earlyWarning.rekomendasiTindakan.map((rec, i) => (
                      <li key={i}>• {rec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <h2 className="text-base font-semibold text-slate-900">
                  Analisis Nilai & Kehadiran (AnalisisAkademik)
                </h2>
                <div className="mt-3 space-y-3 text-xs">
                  <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                    <p className="font-semibold text-slate-900">
                      AnalisisNilaiAkademik: {student.analisisNilai.performa}
                    </p>
                    <p className="mt-1 text-slate-600">{student.analisisNilai.ringkasan}</p>
                    <div className="mt-2 flex flex-wrap gap-3 font-mono text-[11px] text-slate-700">
                      {Object.entries(student.analisisNilai.statistik).map(([k, v]) => (
                        <span key={k}>
                          {k}: <strong>{v.toFixed(2)}</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                    <p className="font-semibold text-slate-900">
                      AnalisisKehadiran: {student.analisisKehadiran.performa}
                    </p>
                    <p className="mt-1 text-slate-600">
                      {student.analisisKehadiran.ringkasan}
                    </p>
                  </div>
                </div>
              </div>

              {/* Update Presensi Form */}
              <form
                onSubmit={handleUpdatePresensi}
                className="rounded-lg border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Perbarui Rekap Presensi
                  </h2>
                  <button
                    type="submit"
                    disabled={savingPresensi}
                    className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {savingPresensi ? "Menyimpan..." : "Simpan Presensi"}
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {[
                    { label: "Total", val: totalPertemuan, set: setTotalPertemuan },
                    { label: "Hadir", val: jumlahHadir, set: setJumlahHadir },
                    { label: "Izin", val: jumlahIzin, set: setJumlahIzin },
                    { label: "Sakit", val: jumlahSakit, set: setJumlahSakit },
                    { label: "Alpa", val: jumlahAlpa, set: setJumlahAlpa },
                  ].map((f) => (
                    <div key={f.label}>
                      <label className="block text-[11px] font-medium text-slate-500">
                        {f.label}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={f.val}
                        onChange={(e) => f.set(Number(e.target.value))}
                        className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono text-xs"
                      />
                    </div>
                  ))}
                </div>
              </form>
            </div>
          </section>

          {/* Rekap Nilai per Mata Kuliah + Tambah Komponen Nilai */}
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <h2 className="text-base font-semibold text-slate-900">
                Rekap Nilai Semester & Komponen Penilaian Polimorfis
              </h2>
              {student.rekapNilai.length === 0 ? (
                <div className="rounded-lg border border-slate-200 bg-white p-6 text-center text-xs text-slate-500">
                  Belum ada komponen nilai untuk mahasiswa ini. Tambahkan nilai melalui formulir di samping.
                </div>
              ) : (
                student.rekapNilai.map((rekap) => (
                  <div
                    key={rekap.kodeMK}
                    className="overflow-hidden rounded-lg border border-slate-200 bg-white"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
                      <div>
                        <span className="font-mono text-xs font-bold text-blue-700">
                          {rekap.kodeMK}
                        </span>
                        <span className="ml-2 text-sm font-semibold text-slate-900">
                          {rekap.namaMK}
                        </span>
                        <p className="text-xs text-slate-500">
                          {rekap.sks} SKS · Dosen: {rekap.dosenPengampu}
                        </p>
                      </div>
                      <div className="text-right font-mono">
                        <span className="text-lg font-extrabold text-slate-900">
                          {rekap.nilaiAkhir.toFixed(1)}
                        </span>
                        <span className="ml-2 rounded bg-slate-900 px-2 py-0.5 text-xs font-bold text-white">
                          {rekap.nilaiHuruf} ({rekap.nilaiMutu.toFixed(1)})
                        </span>
                      </div>
                    </div>

                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-white text-slate-500">
                          <th className="px-4 py-2">Komponen</th>
                          <th className="px-4 py-2">Tipe OOP</th>
                          <th className="px-4 py-2 text-right">Bobot</th>
                          <th className="px-4 py-2 text-right">Nilai Mentah</th>
                          <th className="px-4 py-2 text-right">Tertimbang</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {rekap.komponen.map((k, idx) => (
                          <tr key={idx}>
                            <td className="px-4 py-2.5">
                              <p className="font-medium text-slate-900">{k.namaKomponen}</p>
                              <p className="text-[11px] text-slate-500">{k.detail}</p>
                            </td>
                            <td className="px-4 py-2.5 font-mono text-[11px] text-slate-600">
                              {k.tipe}
                            </td>
                            <td className="px-4 py-2.5 text-right font-mono tabular-nums">
                              {k.bobotPersen}%
                            </td>
                            <td className="px-4 py-2.5 text-right font-mono tabular-nums">
                              {k.nilaiMentah.toFixed(1)}
                            </td>
                            <td className="px-4 py-2.5 text-right font-mono font-semibold tabular-nums text-slate-900">
                              {k.nilaiTertimbang.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))
              )}
            </div>

            {/* Form Tambah Komponen Nilai */}
            <form
              onSubmit={handleAddNilai}
              className="h-fit rounded-lg border border-slate-200 bg-white p-5 lg:col-span-4"
            >
              <div className="flex items-center gap-2">
                <PlusCircle className="h-4 w-4 text-blue-700" />
                <h2 className="text-sm font-semibold text-slate-900">
                  Tambah Komponen Nilai
                </h2>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Mata Kuliah
                  </label>
                  <select
                    value={kodeMK}
                    onChange={(e) => setKodeMK(e.target.value)}
                    required
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                  >
                    {courses.map((mk) => (
                      <option key={mk.kodeMK} value={mk.kodeMK}>
                        {mk.kodeMK} — {mk.namaMK}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Subclass KomponenNilai
                  </label>
                  <select
                    value={tipeKomponen}
                    onChange={(e) => setTipeKomponen(e.target.value as TipeKomponenNilai)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                  >
                    <option value="TUGAS">NilaiTugas</option>
                    <option value="UJIAN">NilaiUjian (UTS / UAS)</option>
                    <option value="PRAKTIKUM">NilaiPraktikum</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Nama Komponen
                  </label>
                  <input
                    type="text"
                    required
                    value={namaKomponen}
                    onChange={(e) => setNamaKomponen(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Bobot (%)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={bobotPersen}
                      onChange={(e) => setBobotPersen(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
                    />
                  </div>
                  {tipeKomponen !== "PRAKTIKUM" && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Nilai (0–100)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={nilaiMentah}
                        onChange={(e) => setNilaiMentah(Number(e.target.value))}
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
                      />
                    </div>
                  )}
                </div>

                {tipeKomponen === "TUGAS" && (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Tugas Selesai
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={jumlahTugasSelesai}
                        onChange={(e) => setJumlahTugasSelesai(Number(e.target.value))}
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Total Wajib
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={totalTugasWajib}
                        onChange={(e) => setTotalTugasWajib(Number(e.target.value))}
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
                      />
                    </div>
                  </div>
                )}

                {tipeKomponen === "UJIAN" && (
                  <div className="grid grid-cols-2 gap-2 items-center">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Tipe Ujian
                      </label>
                      <select
                        value={tipeUjian}
                        onChange={(e) => setTipeUjian(e.target.value)}
                        className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                      >
                        <option value="UTS">UTS</option>
                        <option value="UAS">UAS</option>
                      </select>
                    </div>
                    <label className="mt-5 flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={remidial}
                        onChange={(e) => setRemidial(e.target.checked)}
                      />
                      Status Remidial
                    </label>
                  </div>
                )}

                {tipeKomponen === "PRAKTIKUM" && (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Nilai Laporan
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={nilaiLaporan}
                        onChange={(e) => setNilaiLaporan(Number(e.target.value))}
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Nilai Responsi
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={nilaiResponsi}
                        onChange={(e) => setNilaiResponsi(Number(e.target.value))}
                        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={savingNilai}
                  className="w-full rounded-md bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
                >
                  {savingNilai ? "Menghitung..." : "Simpan & Hitung Nilai"}
                </button>
              </div>
            </form>
          </section>
        </>
      )}
    </div>
  );
}
