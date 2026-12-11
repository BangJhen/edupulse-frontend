"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AlertCircle, ArrowRight, RefreshCw } from "lucide-react";
import { api } from "@/lib/api";
import type { DashboardSummary } from "@/types/akademik";
import { GpaTrendChart } from "@/components/dashboard/GpaTrendChart";
import {
  ClusterSummaryCard,
  GradeDistributionChart,
} from "@/components/dashboard/ClusterChart";
import { ClusterBadge, RiskBadge } from "@/components/ui/RiskBadge";
import { ConnectionBanner } from "@/components/ui/ConnectionBanner";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const summary = await api.getDashboard();
      setData(summary);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat data dasbor.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dasbor Performa Akademik
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pemantauan IPK, presensi kehadiran, klaster performa, dan peringatan dini risiko mahasiswa.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadDashboard}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Segarkan Data
          </button>
          <Link
            href="/mahasiswa"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Kelola Mahasiswa
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {error && <ConnectionBanner message={error} onRetry={loadDashboard} />}

      {loading && !data ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-28 animate-pulse rounded-lg border border-slate-200 bg-white p-5"
            />
          ))}
        </div>
      ) : data ? (
        <>
          {/* 4 Institutional KPI Strip */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">
                Total Mahasiswa Terdaftar
              </p>
              <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-slate-900">
                {data.totalMahasiswaTerdaftar}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Counter statis dari kelas Mahasiswa
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Rata-Rata IPK</p>
              <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-blue-700">
                {data.rataRataIpk.toFixed(2)}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Ambang batas kelayakan ≥ 2.00
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">
                Rata-Rata Presensi
              </p>
              <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-emerald-700">
                {data.rataRataKehadiran.toFixed(1)}%
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Syarat minimal ikut UAS ≥ 75.0%
              </p>
            </div>

            <div className="rounded-lg border border-red-200 bg-red-50/60 p-5">
              <p className="text-xs font-medium text-red-700">
                Mahasiswa Berisiko (High / Critical)
              </p>
              <p className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-red-700">
                {data.jumlahAtRisk}
              </p>
              <p className="mt-2 text-xs text-red-700">
                Perlu sesi perwalian & intervensi dini
              </p>
            </div>
          </section>

          {/* Charts Grid */}
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <GpaTrendChart data={data.trenIpkSemester} />
            </div>
            <div className="lg:col-span-5">
              <ClusterSummaryCard klaster={data.distribusiKlaster} />
            </div>
          </section>

          {/* Early Warning List + Grade Distribution */}
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Peringatan Dini Risiko Akademik (Early Warning)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Evaluasi otomatis berdasarkan presensi, nilai tugas/UTS, IPK, dan kontrak beasiswa
                  </p>
                </div>
                <AlertCircle className="h-5 w-5 text-red-600" />
              </div>

              {data.daftarPeringatan.length === 0 ? (
                <p className="rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                  Seluruh mahasiswa berada pada status performa aman.
                </p>
              ) : (
                <div className="divide-y divide-slate-200">
                  {data.daftarPeringatan.map((item) => (
                    <div
                      key={item.nim}
                      className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/mahasiswa/${item.nim}`}
                            className="text-sm font-semibold text-slate-900 hover:text-blue-700 hover:underline"
                          >
                            {item.nama}
                          </Link>
                          <span className="font-mono text-xs text-slate-500">
                            {item.nim}
                          </span>
                          <RiskBadge risk={item.tingkatRisiko} />
                          <ClusterBadge klaster={item.klaster} />
                        </div>
                        <ul className="space-y-0.5 text-xs text-slate-600">
                          {item.peringatan.slice(0, 2).map((warn, idx) => (
                            <li key={idx}>• {warn}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end sm:gap-1">
                        <div className="font-mono text-xs text-slate-700 tabular-nums">
                          IPK <span className="font-bold">{item.ipk.toFixed(2)}</span> · Hadir{" "}
                          <span className="font-bold">{item.presensi.toFixed(0)}%</span>
                        </div>
                        <Link
                          href={`/mahasiswa/${item.nim}`}
                          className="text-xs font-semibold text-blue-700 hover:underline"
                        >
                          Lihat detail
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <GradeDistributionChart data={data.distribusiNilaiHuruf} />
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}
