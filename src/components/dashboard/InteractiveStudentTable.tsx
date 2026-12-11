"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, Search } from "lucide-react";
import type { StudentSummary } from "@/types/akademik";
import { ClusterBadge, RiskBadge } from "@/components/ui/RiskBadge";

interface InteractiveStudentTableProps {
  students: StudentSummary[];
  selectedNim: string | null;
  activeCluster: string | null;
  onClearCluster: () => void;
  onSelectStudent: (nim: string) => void;
}

type SortField = "nama" | "ipk" | "presensi" | "risiko";

const RISK_ORDER: Record<string, number> = {
  CRITICAL: 4,
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1,
};

const RISK_OPTIONS = [
  { value: "ALL", label: "Semua" },
  { value: "CRITICAL", label: "Kritis" },
  { value: "HIGH", label: "Tinggi" },
  { value: "MEDIUM", label: "Pantau" },
  { value: "LOW", label: "Aman" },
];

const CLUSTER_LABEL: Record<string, string> = {
  "High Achiever": "Unggul",
  "On-Track": "Stabil",
  Underperforming: "Rentan",
};

export function InteractiveStudentTable({
  students,
  selectedNim,
  activeCluster,
  onClearCluster,
  onSelectStudent,
}: InteractiveStudentTableProps) {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("ALL");
  const [sortField, setSortField] = useState<SortField>("ipk");
  const [sortAsc, setSortAsc] = useState(false);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(field === "nama");
    }
  };

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students
      .filter((s) => {
        if (riskFilter !== "ALL" && s.tingkatRisiko !== riskFilter) return false;
        if (q && !s.nama.toLowerCase().includes(q) && !s.nim.toLowerCase().includes(q)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortField === "nama") cmp = a.nama.localeCompare(b.nama);
        if (sortField === "ipk") cmp = a.ipk - b.ipk;
        if (sortField === "presensi") cmp = a.persentaseHadir - b.persentaseHadir;
        if (sortField === "risiko") {
          cmp = (RISK_ORDER[a.tingkatRisiko] ?? 0) - (RISK_ORDER[b.tingkatRisiko] ?? 0);
        }
        return sortAsc ? cmp : -cmp;
      });
  }, [students, riskFilter, search, sortField, sortAsc]);

  return (
    <div className="rounded-md border border-neutral-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-neutral-200 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-semibold text-neutral-950">
              Tabel Interaktif Mahasiswa
            </h2>
            {activeCluster && (
              <button
                type="button"
                onClick={onClearCluster}
                className="rounded border border-neutral-300 bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-800 hover:bg-neutral-200"
              >
                Klaster {CLUSTER_LABEL[activeCluster] ?? activeCluster} Hapus
              </button>
            )}
          </div>
          <p className="mt-0.5 text-xs text-neutral-500">
            Klik kolom untuk mengurutkan atau klik baris untuk melihat detail
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            {RISK_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setRiskFilter(opt.value)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  riskFilter === opt.value
                    ? "bg-neutral-900 text-white"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="relative w-48">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Cari nama atau NIM"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-md border border-neutral-300 py-1 pl-8 pr-2.5 text-xs focus:border-neutral-900 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-500">
              <th className="px-4 py-3">NIM</th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => toggleSort("nama")}
                  className="inline-flex items-center gap-1 hover:text-neutral-900"
                >
                  Nama
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3 text-right">
                <button
                  type="button"
                  onClick={() => toggleSort("ipk")}
                  className="inline-flex items-center gap-1 hover:text-neutral-900"
                >
                  IPK
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3 text-right">
                <button
                  type="button"
                  onClick={() => toggleSort("presensi")}
                  className="inline-flex items-center gap-1 hover:text-neutral-900"
                >
                  Presensi
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3 text-center">Klaster</th>
              <th className="px-4 py-3 text-center">
                <button
                  type="button"
                  onClick={() => toggleSort("risiko")}
                  className="inline-flex items-center gap-1 hover:text-neutral-900"
                >
                  Risiko
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-xs text-neutral-500">
                  Tidak ada data mahasiswa yang sesuai filter
                </td>
              </tr>
            ) : (
              rows.map((m) => {
                const isSelected = m.nim === selectedNim;
                return (
                  <tr
                    key={m.nim}
                    onClick={() => onSelectStudent(m.nim)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? "bg-neutral-100" : "bg-white hover:bg-neutral-50"
                    }`}
                  >
                    <td className="px-4 py-3 font-mono text-xs text-neutral-600">
                      {m.nim}
                    </td>
                    <td className="px-4 py-3 font-medium text-neutral-950">
                      {m.nama}
                    </td>
                    <td className="px-4 py-3 text-xs text-neutral-600">
                      {m.tipe === "BEASISWA" ? "Beasiswa" : "Reguler"}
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
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
