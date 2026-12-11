"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { api } from "@/lib/api";
import type { StudentDetail } from "@/types/akademik";
import { ClusterBadge, RiskBadge } from "@/components/ui/RiskBadge";

interface StudentDetailDrawerProps {
  nim: string | null;
  onClose: () => void;
}

export function StudentDetailDrawer({ nim, onClose }: StudentDetailDrawerProps) {
  const [detail, setDetail] = useState<StudentDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!nim) {
      setDetail(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    api
      .getStudentDetail(nim)
      .then((res) => {
        if (!cancelled) setDetail(res);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Gagal memuat detail");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [nim]);

  if (!nim) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30">
      <div className="flex h-full w-full max-w-lg flex-col border-l border-neutral-200 bg-white">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <div>
            <p className="text-xs text-neutral-500">Detail Mahasiswa</p>
            <h2 className="text-base font-semibold text-neutral-950">
              {detail ? detail.nama : nim}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
            aria-label="Tutup panel"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {loading ? (
            <div className="space-y-3">
              <div className="h-16 animate-pulse rounded bg-neutral-100" />
              <div className="h-28 animate-pulse rounded bg-neutral-100" />
              <div className="h-36 animate-pulse rounded bg-neutral-100" />
            </div>
          ) : error ? (
            <p className="text-xs text-[#991B1B]">{error}</p>
          ) : detail ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-neutral-600">{detail.nim}</span>
                <RiskBadge risk={detail.tingkatRisiko} />
                <ClusterBadge klaster={detail.klasterPerforma} />
              </div>

              <div className="grid grid-cols-3 gap-3 rounded-md border border-neutral-200 bg-neutral-50 p-4">
                <div>
                  <p className="text-xs text-neutral-500">IPK</p>
                  <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-neutral-950">
                    {detail.ipk.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Presensi</p>
                  <p
                    className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                      detail.presensi.memenuhiSyaratUjian
                        ? "text-neutral-950"
                        : "text-[#991B1B]"
                    }`}
                  >
                    {detail.presensi.persentaseHadir.toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Kategori</p>
                  <p className="mt-1.5 text-xs font-semibold text-neutral-900">
                    {detail.tipe === "BEASISWA" ? "Beasiswa" : "Reguler"}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  Peringatan Dini
                </h3>
                {detail.earlyWarning.peringatanDini.length === 0 ? (
                  <p className="mt-2 text-xs text-neutral-600">
                    Tidak ada indikator risiko kritis
                  </p>
                ) : (
                  <ul className="mt-2 space-y-2 text-xs text-[#991B1B]">
                    {detail.earlyWarning.peringatanDini.map((w, idx) => (
                      <li
                        key={idx}
                        className="rounded border border-neutral-200 bg-neutral-50 px-3 py-2"
                      >
                        {w}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  Rekomendasi
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs text-neutral-700">
                  {detail.earlyWarning.rekomendasiTindakan.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  Rekap Mata Kuliah
                </h3>
                {detail.rekapNilai.length === 0 ? (
                  <p className="mt-2 text-xs text-neutral-500">Belum ada nilai tercatat</p>
                ) : (
                  <div className="mt-2 divide-y divide-neutral-200 rounded-md border border-neutral-200">
                    {detail.rekapNilai.map((mk) => (
                      <div
                        key={mk.kodeMK}
                        className="flex items-center justify-between px-3 py-2.5 text-xs"
                      >
                        <div>
                          <p className="font-medium text-neutral-950">{mk.namaMK}</p>
                          <p className="font-mono text-[11px] text-neutral-500">
                            {mk.kodeMK} {mk.sks} SKS
                          </p>
                        </div>
                        <div className="flex items-center gap-2 font-mono">
                          <span className="text-neutral-700">
                            {mk.nilaiAkhir.toFixed(1)}
                          </span>
                          <span className="rounded border border-neutral-300 px-1.5 py-0.5 font-semibold text-neutral-950">
                            {mk.nilaiHuruf}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex items-center justify-between border-t border-neutral-200 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-neutral-300 px-3.5 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
          >
            Tutup
          </button>
          <Link
            href={`/mahasiswa/${nim}`}
            className="inline-flex items-center gap-1.5 rounded-md bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-neutral-800"
          >
            Kelola Nilai
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
