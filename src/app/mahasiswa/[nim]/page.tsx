"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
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

  const [totalPertemuan, setTotalPertemuan] = useState(14);
  const [jumlahHadir, setJumlahHadir] = useState(12);
  const [jumlahIzin, setJumlahIzin] = useState(1);
  const [jumlahSakit, setJumlahSakit] = useState(0);
  const [jumlahAlpa, setJumlahAlpa] = useState(1);
  const [savingPresensi, setSavingPresensi] = useState(false);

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
      setError(err instanceof Error ? err.message : "Gagal memuat profil mahasiswa");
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
      setNotice("Data presensi berhasil diperbarui");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memperbarui presensi");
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
      setNotice("Komponen nilai berhasil ditambahkan");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menambah komponen nilai");
    } finally {
      setSavingNilai(false);
    }
  };

  if (loading && !student) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-56 animate-pulse rounded bg-neutral-200" />
        <div className="h-44 animate-pulse rounded-md border border-neutral-200 bg-white" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/mahasiswa"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Mahasiswa
        </Link>
      </div>

      {error && <ConnectionBanner message={error} onRetry={loadData} />}

      {notice && (
        <div className="rounded-md border border-neutral-300 bg-white px-4 py-3 text-xs font-medium text-neutral-800">
          {notice}
        </div>
      )}

      {student && (
        <>
          <section className="rounded-md border border-neutral-200 bg-white p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-semibold tracking-tight text-neutral-950">
                    {student.nama}
                  </h1>
                  <RiskBadge risk={student.tingkatRisiko} />
                  <ClusterBadge klaster={student.klasterPerforma} />
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-500">
                  <span className="font-mono text-neutral-700">NIM {student.nim}</span>
                  <span>Semester {student.semester}</span>
                  <span>
                    {student.tipe === "BEASISWA"
                      ? `Beasiswa ${student.detailTipe}`
                      : `Reguler ${student.detailTipe}`}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-neutral-600">{student.statusAkademik}</p>
              </div>

              <div className="grid grid-cols-3 gap-6 border-t border-neutral-200 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <div>
                  <p className="text-xs text-neutral-500">IPK</p>
                  <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-neutral-950">
                    {student.ipk.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Presensi</p>
                  <p
                    className={`mt-1 font-mono text-2xl font-semibold tabular-nums ${
                      student.presensi.memenuhiSyaratUjian
                        ? "text-neutral-950"
                        : "text-[#991B1B]"
                    }`}
                  >
                    {student.presensi.persentaseHadir.toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Syarat UAS</p>
                  <p
                    className={`mt-1.5 text-sm font-semibold ${
                      student.presensi.memenuhiSyaratUjian
                        ? "text-neutral-950"
                        : "text-[#991B1B]"
                    }`}
                  >
                    {student.presensi.memenuhiSyaratUjian ? "Memenuhi" : "Tidak Memenuhi"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-md border border-neutral-200 bg-white p-5 lg:col-span-6">
              <h2 className="text-sm font-semibold text-neutral-950">
                Evaluasi Risiko
              </h2>

              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-xs font-medium text-neutral-500">Peringatan Dini</p>
                  {student.earlyWarning.peringatanDini.length === 0 ? (
                    <p className="mt-1.5 text-xs text-neutral-600">
                      Tidak ditemukan indikator risiko kritis
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-2 text-xs text-[#991B1B]">
                      {student.earlyWarning.peringatanDini.map((w, i) => (
                        <li
                          key={i}
                          className="rounded border border-neutral-200 bg-neutral-50 px-3 py-2"
                        >
                          {w}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <p className="text-xs font-medium text-neutral-500">Rekomendasi</p>
                  <ul className="mt-2 space-y-1.5 text-xs text-neutral-700">
                    {student.earlyWarning.rekomendasiTindakan.map((rec, i) => (
                      <li key={i}>{rec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="rounded-md border border-neutral-200 bg-white p-5">
                <h2 className="text-sm font-semibold text-neutral-950">
                  Analisis Akademik
                </h2>
                <div className="mt-3 space-y-3 text-xs">
                  <div className="rounded-md border border-neutral-200 bg-neutral-50 p-3">
                    <p className="font-medium text-neutral-950">
                      Analisis Nilai {student.analisisNilai.performa}
                    </p>
                    <p className="mt-1 text-neutral-600">{student.analisisNilai.ringkasan}</p>
                  </div>
                  <div className="rounded-md border border-neutral-200 bg-neutral-50 p-3">
                    <p className="font-medium text-neutral-950">
                      Analisis Kehadiran {student.analisisKehadiran.performa}
                    </p>
                    <p className="mt-1 text-neutral-600">
                      {student.analisisKehadiran.ringkasan}
                    </p>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleUpdatePresensi}
                className="rounded-md border border-neutral-200 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-neutral-950">
                    Perbarui Presensi
                  </h2>
                  <button
                    type="submit"
                    disabled={savingPresensi}
                    className="rounded-md bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
                  >
                    {savingPresensi ? "Menyimpan" : "Simpan"}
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
                      <label className="block text-[11px] font-medium text-neutral-500">
                        {f.label}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={f.val}
                        onChange={(e) => f.set(Number(e.target.value))}
                        className="mt-1 w-full rounded border border-neutral-300 px-2 py-1.5 font-mono text-xs focus:border-neutral-900 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </form>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <h2 className="text-sm font-semibold text-neutral-950">
                Rekap Nilai Semester
              </h2>
              {student.rekapNilai.length === 0 ? (
                <div className="rounded-md border border-neutral-200 bg-white p-6 text-center text-xs text-neutral-500">
                  Belum ada komponen nilai untuk mahasiswa ini
                </div>
              ) : (
                student.rekapNilai.map((rekap) => (
                  <div
                    key={rekap.kodeMK}
                    className="overflow-hidden rounded-md border border-neutral-200 bg-white"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 bg-neutral-50 px-4 py-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-neutral-700">
                            {rekap.kodeMK}
                          </span>
                          <span className="text-sm font-semibold text-neutral-950">
                            {rekap.namaMK}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          {rekap.sks} SKS {rekap.dosenPengampu}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 font-mono">
                        <span className="text-base font-semibold text-neutral-950">
                          {rekap.nilaiAkhir.toFixed(1)}
                        </span>
                        <span className="rounded border border-neutral-300 bg-white px-2 py-0.5 text-xs font-semibold text-neutral-900">
                          {rekap.nilaiHuruf}
                        </span>
                      </div>
                    </div>

                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-neutral-200 bg-white text-neutral-500">
                          <th className="px-4 py-2 font-medium">Komponen</th>
                          <th className="px-4 py-2 font-medium">Jenis</th>
                          <th className="px-4 py-2 text-right font-medium">Bobot</th>
                          <th className="px-4 py-2 text-right font-medium">Nilai</th>
                          <th className="px-4 py-2 text-right font-medium">Tertimbang</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {rekap.komponen.map((k, idx) => (
                          <tr key={idx}>
                            <td className="px-4 py-2.5">
                              <p className="font-medium text-neutral-900">{k.namaKomponen}</p>
                              <p className="text-[11px] text-neutral-500">{k.detail}</p>
                            </td>
                            <td className="px-4 py-2.5 font-mono text-[11px] text-neutral-600">
                              {k.tipe}
                            </td>
                            <td className="px-4 py-2.5 text-right font-mono tabular-nums text-neutral-700">
                              {k.bobotPersen}%
                            </td>
                            <td className="px-4 py-2.5 text-right font-mono tabular-nums text-neutral-700">
                              {k.nilaiMentah.toFixed(1)}
                            </td>
                            <td className="px-4 py-2.5 text-right font-mono font-semibold tabular-nums text-neutral-950">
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

            <form
              onSubmit={handleAddNilai}
              className="h-fit rounded-md border border-neutral-200 bg-white p-5 lg:col-span-4"
            >
              <h2 className="text-sm font-semibold text-neutral-950">
                Tambah Nilai
              </h2>

              <div className="mt-4 space-y-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-700">
                    Mata Kuliah
                  </label>
                  <select
                    value={kodeMK}
                    onChange={(e) => setKodeMK(e.target.value)}
                    required
                    className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs focus:border-neutral-900 focus:outline-none"
                  >
                    {courses.map((mk) => (
                      <option key={mk.kodeMK} value={mk.kodeMK}>
                        {mk.kodeMK} {mk.namaMK}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700">
                    Jenis Komponen
                  </label>
                  <select
                    value={tipeKomponen}
                    onChange={(e) => setTipeKomponen(e.target.value as TipeKomponenNilai)}
                    className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs focus:border-neutral-900 focus:outline-none"
                  >
                    <option value="TUGAS">Tugas</option>
                    <option value="UJIAN">Ujian</option>
                    <option value="PRAKTIKUM">Praktikum</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700">
                    Nama Komponen
                  </label>
                  <input
                    type="text"
                    required
                    value={namaKomponen}
                    onChange={(e) => setNamaKomponen(e.target.value)}
                    className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-xs focus:border-neutral-900 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-neutral-700">
                      Bobot Persen
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={bobotPersen}
                      onChange={(e) => setBobotPersen(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 font-mono text-xs focus:border-neutral-900 focus:outline-none"
                    />
                  </div>
                  {tipeKomponen !== "PRAKTIKUM" && (
                    <div>
                      <label className="block text-xs font-medium text-neutral-700">
                        Nilai Angka
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={nilaiMentah}
                        onChange={(e) => setNilaiMentah(Number(e.target.value))}
                        className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 font-mono text-xs focus:border-neutral-900 focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {tipeKomponen === "TUGAS" && (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700">
                        Tugas Selesai
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={jumlahTugasSelesai}
                        onChange={(e) => setJumlahTugasSelesai(Number(e.target.value))}
                        className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 font-mono text-xs focus:border-neutral-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-700">
                        Total Wajib
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={totalTugasWajib}
                        onChange={(e) => setTotalTugasWajib(Number(e.target.value))}
                        className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 font-mono text-xs focus:border-neutral-900 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {tipeKomponen === "UJIAN" && (
                  <div className="grid grid-cols-2 items-center gap-2">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700">
                        Tipe Ujian
                      </label>
                      <select
                        value={tipeUjian}
                        onChange={(e) => setTipeUjian(e.target.value)}
                        className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs focus:border-neutral-900 focus:outline-none"
                      >
                        <option value="UTS">UTS</option>
                        <option value="UAS">UAS</option>
                      </select>
                    </div>
                    <label className="mt-5 flex items-center gap-2 text-xs text-neutral-700">
                      <input
                        type="checkbox"
                        checked={remidial}
                        onChange={(e) => setRemidial(e.target.checked)}
                      />
                      Remidial
                    </label>
                  </div>
                )}

                {tipeKomponen === "PRAKTIKUM" && (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700">
                        Nilai Laporan
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={nilaiLaporan}
                        onChange={(e) => setNilaiLaporan(Number(e.target.value))}
                        className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 font-mono text-xs focus:border-neutral-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-700">
                        Nilai Responsi
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={nilaiResponsi}
                        onChange={(e) => setNilaiResponsi(Number(e.target.value))}
                        className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 font-mono text-xs focus:border-neutral-900 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={savingNilai}
                  className="w-full rounded-md bg-neutral-900 px-4 py-2 text-xs font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
                >
                  {savingNilai ? "Menyimpan" : "Simpan Nilai"}
                </button>
              </div>
            </form>
          </section>
        </>
      )}
    </div>
  );
}
