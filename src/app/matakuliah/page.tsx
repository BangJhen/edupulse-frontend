"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { api } from "@/lib/api";
import type { MataKuliahItem } from "@/types/akademik";
import { ConnectionBanner } from "@/components/ui/ConnectionBanner";

export default function MataKuliahPage() {
  const [courses, setCourses] = useState<MataKuliahItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [kodeMK, setKodeMK] = useState("");
  const [namaMK, setNamaMK] = useState("");
  const [sks, setSks] = useState(3);
  const [dosenPengampu, setDosenPengampu] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await api.getMataKuliah();
      setCourses(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat katalog mata kuliah.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCourses();
  }, [loadCourses]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await api.createMataKuliah({
        kodeMK: kodeMK.trim().toUpperCase(),
        namaMK: namaMK.trim(),
        sks,
        dosenPengampu: dosenPengampu.trim(),
      });
      setKodeMK("");
      setNamaMK("");
      setDosenPengampu("");
      await loadCourses();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menambahkan mata kuliah.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Katalog Mata Kuliah
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Daftar mata kuliah prodi S1 Sains Data (Map&lt;String, MataKuliah&gt;) beserta rata-rata capaian kelas.
        </p>
      </div>

      {error && <ConnectionBanner message={error} onRetry={loadCourses} />}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white lg:col-span-8">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-slate-800 text-xs font-semibold text-white">
                <th className="px-4 py-3">Kode</th>
                <th className="px-4 py-3">Mata Kuliah & Dosen</th>
                <th className="px-4 py-3 text-center">SKS</th>
                <th className="px-4 py-3 text-right">Peserta</th>
                <th className="px-4 py-3 text-right">Rata-Rata</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-xs text-slate-500">
                    Memuat mata kuliah...
                  </td>
                </tr>
              ) : (
                courses.map((mk, idx) => (
                  <tr key={mk.kodeMK} className={idx % 2 === 1 ? "bg-slate-50/70" : "bg-white"}>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-blue-700">
                      {mk.kodeMK}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">{mk.namaMK}</p>
                      <p className="text-xs text-slate-500">{mk.dosenPengampu}</p>
                    </td>
                    <td className="px-4 py-3 text-center font-mono text-xs font-semibold">
                      {mk.sks}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs tabular-nums">
                      {mk.jumlahPeserta}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-bold tabular-nums text-slate-900">
                      {mk.jumlahPeserta > 0 ? mk.rataRataNilai.toFixed(1) : "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <form
          onSubmit={handleCreate}
          className="h-fit rounded-lg border border-slate-200 bg-white p-5 lg:col-span-4"
        >
          <div className="flex items-center gap-2">
            <Plus className="h-4 w-4 text-slate-900" />
            <h2 className="text-sm font-semibold text-slate-900">
              Tambah Mata Kuliah Baru
            </h2>
          </div>

          <div className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Kode Mata Kuliah
              </label>
              <input
                type="text"
                required
                placeholder="CII3B4"
                value={kodeMK}
                onChange={(e) => setKodeMK(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Nama Mata Kuliah
              </label>
              <input
                type="text"
                required
                placeholder="Pemrograman Berorientasi Objek"
                value={namaMK}
                onChange={(e) => setNamaMK(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Bobot SKS
              </label>
              <input
                type="number"
                min={1}
                max={6}
                required
                value={sks}
                onChange={(e) => setSks(Number(e.target.value))}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Dosen Pengampu
              </label>
              <input
                type="text"
                required
                placeholder="Dr. Budi Santoso"
                value={dosenPengampu}
                onChange={(e) => setDosenPengampu(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
            >
              {submitting ? "Menyimpan..." : "Simpan Mata Kuliah"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
