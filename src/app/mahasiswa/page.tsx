"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpDown, Plus, Search } from "lucide-react";
import { api } from "@/lib/api";
import type { StudentSummary } from "@/types/akademik";
import { ClusterBadge, RiskBadge } from "@/components/ui/RiskBadge";
import { ConnectionBanner } from "@/components/ui/ConnectionBanner";
import { AddStudentModal } from "@/components/mahasiswa/AddStudentModal";

const RISK_FILTERS = [
  { value: "ALL", label: "Semua" },
  { value: "CRITICAL", label: "Kritis" },
  { value: "HIGH", label: "Tinggi" },
  { value: "MEDIUM", label: "Pantau" },
  { value: "LOW", label: "Aman" },
];

export default function MahasiswaListPage() {
  const [students, setStudents] = useState<StudentSummary[]>([]);
  const [riskFilter, setRiskFilter] = useState("ALL");
  const [sortByIpk, setSortByIpk] = useState(true);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await api.getStudents({
        sortBy: sortByIpk ? "ipk" : "nim",
        risk: riskFilter,
      });
      setStudents(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat daftar mahasiswa");
    } finally {
      setLoading(false);
    }
  }, [riskFilter, sortByIpk]);

  useEffect(() => {
    void loadStudents();
  }, [loadStudents]);

  const filtered = students.filter((s) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return s.nama.toLowerCase().includes(q) || s.nim.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-950">
            Mahasiswa
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Daftar mahasiswa reguler dan beasiswa beserta status akademik
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-md bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
        >
          <Plus className="h-4 w-4" />
          Tambah Mahasiswa
        </button>
      </div>

      {error && <ConnectionBanner message={error} onRetry={loadStudents} />}

      <div className="flex flex-col gap-3 rounded-md border border-neutral-200 bg-white p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {RISK_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setRiskFilter(f.value)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                riskFilter === f.value
                  ? "bg-neutral-900 text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Cari nama atau NIM"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-md border border-neutral-300 py-1.5 pl-8 pr-3 text-xs focus:border-neutral-900 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setSortByIpk((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            {sortByIpk ? "Urut IPK" : "Urut NIM"}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-md border border-neutral-200 bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-500">
              <th className="px-4 py-3 text-center">No</th>
              <th className="px-4 py-3">NIM</th>
              <th className="px-4 py-3">Nama</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3 text-right">IPK</th>
              <th className="px-4 py-3 text-right">Presensi</th>
              <th className="px-4 py-3 text-center">Klaster</th>
              <th className="px-4 py-3 text-center">Risiko</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {loading ? (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-xs text-neutral-500">
                  Memuat data mahasiswa
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-xs text-neutral-500">
                  Tidak ada data mahasiswa yang sesuai
                </td>
              </tr>
            ) : (
              filtered.map((m, index) => (
                <tr
                  key={m.nim}
                  className="bg-white transition-colors hover:bg-neutral-50"
                >
                  <td className="px-4 py-3 text-center font-mono text-xs text-neutral-400">
                    {index + 1}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-neutral-700">
                    {m.nim}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/mahasiswa/${m.nim}`}
                      className="font-medium text-neutral-950 hover:underline"
                    >
                      {m.nama}
                    </Link>
                    <p className="text-xs text-neutral-500">Semester {m.semester}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-xs font-medium text-neutral-800">
                      {m.tipe === "BEASISWA" ? "Beasiswa" : "Reguler"}
                    </p>
                    <p className="text-xs text-neutral-500">{m.detailTipe}</p>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-neutral-950">
                    {m.ipk.toFixed(2)}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-mono tabular-nums ${
                      m.memenuhiSyaratUjian
                        ? "text-neutral-800"
                        : "font-semibold text-[#991B1B]"
                    }`}
                  >
                    {m.persentaseHadir.toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-center">
                    <ClusterBadge klaster={m.klasterPerforma} />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <RiskBadge risk={m.tingkatRisiko} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/mahasiswa/${m.nim}`}
                      className="text-xs font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
                    >
                      Detail
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AddStudentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={loadStudents}
      />
    </div>
  );
}
