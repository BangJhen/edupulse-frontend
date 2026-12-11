"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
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
      setError(err instanceof Error ? err.message : "Gagal memuat data dasbor");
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
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-950">
            Dasbor
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Ringkasan capaian akademik mahasiswa semester aktif
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadDashboard}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Segarkan
          </button>
          <Link
            href="/mahasiswa"
            className="inline-flex items-center rounded-md bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
          >
            Daftar Mahasiswa
          </Link>
        </div>
      </div>

      {error && <ConnectionBanner message={error} onRetry={loadDashboard} />}

      {loading && !data ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-28 animate-pulse rounded-md border border-neutral-200 bg-white p-5"
            />
          ))}
        </div>
      ) : data ? (
        <>
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-md border border-neutral-200 bg-white p-5">
              <p className="text-xs font-medium text-neutral-500">Total Mahasiswa</p>
              <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-neutral-950">
                {data.totalMahasiswaTerdaftar}
              </p>
              <p className="mt-2 text-xs text-neutral-500">Terdaftar aktif</p>
            </div>

            <div className="rounded-md border border-neutral-200 bg-white p-5">
              <p className="text-xs font-medium text-neutral-500">Rerata IPK</p>
              <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-neutral-950">
                {data.rataRataIpk.toFixed(2)}
              </p>
              <p className="mt-2 text-xs text-neutral-500">Batas minimal 2</p>
            </div>

            <div className="rounded-md border border-neutral-200 bg-white p-5">
              <p className="text-xs font-medium text-neutral-500">Rerata Presensi</p>
              <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-neutral-950">
                {data.rataRataKehadiran.toFixed(1)}%
              </p>
              <p className="mt-2 text-xs text-neutral-500">Minimal hadir 75 persen</p>
            </div>

            <div className="rounded-md border border-neutral-200 bg-white p-5">
              <p className="text-xs font-medium text-neutral-500">Mahasiswa Berisiko</p>
              <p
                className={`mt-2 font-mono text-3xl font-semibold tabular-nums ${
                  data.jumlahAtRisk > 0 ? "text-[#991B1B]" : "text-neutral-950"
                }`}
              >
                {data.jumlahAtRisk}
              </p>
              <p className="mt-2 text-xs text-neutral-500">Perlu pendampingan dini</p>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <GpaTrendChart data={data.trenIpkSemester} />
            </div>
            <div className="lg:col-span-5">
              <ClusterSummaryCard klaster={data.distribusiKlaster} />
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-md border border-neutral-200 bg-white p-5 lg:col-span-7">
              <div className="mb-4">
                <h2 className="text-sm font-semibold text-neutral-950">
                  Peringatan Dini
                </h2>
                <p className="mt-0.5 text-xs text-neutral-500">
                  Mahasiswa yang membutuhkan perhatian dosen wali
                </p>
              </div>

              {data.daftarPeringatan.length === 0 ? (
                <p className="rounded-md border border-neutral-200 bg-neutral-50 p-4 text-xs text-neutral-600">
                  Seluruh mahasiswa berada pada kondisi aman
                </p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {data.daftarPeringatan.map((item) => (
                    <div
                      key={item.nim}
                      className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/mahasiswa/${item.nim}`}
                            className="text-sm font-semibold text-neutral-950 hover:underline"
                          >
                            {item.nama}
                          </Link>
                          <span className="font-mono text-xs text-neutral-500">
                            {item.nim}
                          </span>
                          <RiskBadge risk={item.tingkatRisiko} />
                          <ClusterBadge klaster={item.klaster} />
                        </div>
                        <ul className="space-y-1 text-xs text-neutral-600">
                          {item.peringatan.slice(0, 2).map((warn, idx) => (
                            <li key={idx}>{warn}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end sm:gap-1">
                        <div className="flex items-center gap-3 font-mono text-xs text-neutral-700 tabular-nums">
                          <span>IPK {item.ipk.toFixed(2)}</span>
                          <span>Hadir {item.presensi.toFixed(0)}%</span>
                        </div>
                        <Link
                          href={`/mahasiswa/${item.nim}`}
                          className="text-xs font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
                        >
                          Detail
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
