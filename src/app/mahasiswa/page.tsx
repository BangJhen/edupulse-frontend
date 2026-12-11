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
  { value: "ALL", label: "Semua Status" },
  { value: "CRITICAL", label: "Kritis" },
  { value: "HIGH", label: "Risiko Tinggi" },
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
      setError(err instanceof Error ? err.message : "Gagal memuat daftar mahasiswa.");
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
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Data Mahasiswa
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pengelolaan profil Mahasiswa Reguler & Beasiswa, penyaringan risiko, serta pengurutan IPK berbasis Comparable.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
        >
          <Plus className="h-4 w-4" />
          Tambah Mahasiswa
        </button>
      </div>

      {error && <ConnectionBanner message={error} onRetry={loadStudents} />}

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {RISK_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setRiskFilter(f.value)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                riskFilter === f.value
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Cari nama atau NIM..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-md border border-slate-300 py-1.5 pl-8 pr-3 text-xs focus:border-blue-600 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setSortByIpk((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            {sortByIpk ? "Urut: IPK Tertinggi" : "Urut: NIM"}
          </button>
        </div>
      </div>

      {/* Institutional Academic Data Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-slate-800 text-xs font-semibold text-white">
              <th className="px-4 py-3 text-center">No</th>
              <th className="px-4 py-3">NIM</th>
              <th className="px-4 py-3">Nama Mahasiswa</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3 text-right">IPK</th>
              <th className="px-4 py-3 text-right">Presensi</th>
              <th className="px-4 py-3 text-center">Klaster</th>
              <th className="px-4 py-3 text-center">Status Risiko</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {loading ? (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-xs text-slate-500">
                  Memuat data mahasiswa dari Java Backend...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-xs text-slate-500">
                  Tidak ada mahasiswa yang cocok dengan filter saat ini.
                </td>
              </tr>
            ) : (
              filtered.map((m, index) => (
                <tr
                  key={m.nim}
                  className={index % 2 === 1 ? "bg-slate-50/70" : "bg-white"}
                >
                  <td className="px-4 py-3 text-center font-mono text-xs text-slate-500">
                    {index + 1}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-800">
                    {m.nim}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/mahasiswa/${m.nim}`}
                      className="font-semibold text-slate-900 hover:text-blue-700 hover:underline"
                    >
                      {m.nama}
                    </Link>
                    <p className="text-xs text-slate-500">Semester {m.semester}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                      {m.tipe === "BEASISWA" ? "Beasiswa" : "Reguler"}
                    </span>
                    <p className="mt-0.5 text-[11px] text-slate-500">{m.detailTipe}</p>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-bold tabular-nums text-slate-900">
                    {m.ipk.toFixed(2)}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-mono font-semibold tabular-nums ${
                      m.memenuhiSyaratUjian ? "text-emerald-700" : "text-red-600"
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
                      className="text-xs font-semibold text-blue-700 hover:underline"
                    >
                      Detail & Nilai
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
