"use client";

import { useCallback, useEffect, useState } from "react";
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
      setError(err instanceof Error ? err.message : "Gagal memuat daftar mata kuliah");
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
      setError(err instanceof Error ? err.message : "Gagal menambahkan mata kuliah");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-950">
          Mata Kuliah
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Katalog mata kuliah aktif dan rerata nilai kelas
        </p>
      </div>

      {error && <ConnectionBanner message={error} onRetry={loadCourses} />}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-md border border-neutral-200 bg-white lg:col-span-8">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-500">
                <th className="px-4 py-3">Kode</th>
                <th className="px-4 py-3">Mata Kuliah</th>
                <th className="px-4 py-3 text-center">SKS</th>
                <th className="px-4 py-3 text-right">Peserta</th>
                <th className="px-4 py-3 text-right">Rerata</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-xs text-neutral-500">
                    Memuat mata kuliah
                  </td>
                </tr>
              ) : (
                courses.map((mk) => (
                  <tr
                    key={mk.kodeMK}
                    className="bg-white transition-colors hover:bg-neutral-50"
                  >
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-neutral-900">
                      {mk.kodeMK}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-neutral-950">{mk.namaMK}</p>
                      <p className="text-xs text-neutral-500">{mk.dosenPengampu}</p>
                    </td>
                    <td className="px-4 py-3 text-center font-mono text-xs text-neutral-700">
                      {mk.sks}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-neutral-700">
                      {mk.jumlahPeserta}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-neutral-950">
                      {mk.jumlahPeserta > 0 ? mk.rataRataNilai.toFixed(1) : "0"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <form
          onSubmit={handleCreate}
          className="h-fit rounded-md border border-neutral-200 bg-white p-5 lg:col-span-4"
        >
          <h2 className="text-sm font-semibold text-neutral-950">
            Tambah Mata Kuliah
          </h2>

          <div className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-medium text-neutral-700">
                Kode Mata Kuliah
              </label>
              <input
                type="text"
                required
                placeholder="DS305"
                value={kodeMK}
                onChange={(e) => setKodeMK(e.target.value)}
                className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 font-mono text-xs focus:border-neutral-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700">
                Nama Mata Kuliah
              </label>
              <input
                type="text"
                required
                placeholder="Pemrograman Berorientasi Objek"
                value={namaMK}
                onChange={(e) => setNamaMK(e.target.value)}
                className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-xs focus:border-neutral-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700">
                Bobot SKS
              </label>
              <input
                type="number"
                min={1}
                max={6}
                required
                value={sks}
                onChange={(e) => setSks(Number(e.target.value))}
                className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 font-mono text-xs focus:border-neutral-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700">
                Dosen Pengampu
              </label>
              <input
                type="text"
                required
                placeholder="Budi Santoso"
                value={dosenPengampu}
                onChange={(e) => setDosenPengampu(e.target.value)}
                className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-xs focus:border-neutral-900 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-md bg-neutral-900 px-4 py-2 text-xs font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
            >
              {submitting ? "Menyimpan" : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
