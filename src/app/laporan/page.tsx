"use client";

import { useCallback, useEffect, useState } from "react";
import { Download } from "lucide-react";
import { api } from "@/lib/api";
import type { ReportPreview } from "@/types/akademik";
import { ConnectionBanner } from "@/components/ui/ConnectionBanner";

export default function LaporanPage() {
  const [format, setFormat] = useState<"txt" | "csv">("txt");
  const [preview, setPreview] = useState<ReportPreview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPreview = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getReportPreview(format);
      setPreview(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat pratinjau laporan");
    } finally {
      setLoading(false);
    }
  }, [format]);

  useEffect(() => {
    void loadPreview();
  }, [loadPreview]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-950">
            Laporan
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Pratinjau dan unduh rekap performa akademik mahasiswa
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={api.getReportExportUrl("txt")}
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3.5 py-2 text-xs font-medium text-neutral-800 hover:bg-neutral-50"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh TXT
          </a>
          <a
            href={api.getReportExportUrl("csv")}
            className="inline-flex items-center gap-1.5 rounded-md bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-neutral-800"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh CSV
          </a>
        </div>
      </div>

      {error && <ConnectionBanner message={error} onRetry={loadPreview} />}

      <div className="rounded-md border border-neutral-200 bg-white">
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFormat("txt")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                format === "txt"
                  ? "bg-neutral-900 text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              Teks TXT
            </button>
            <button
              type="button"
              onClick={() => setFormat("csv")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                format === "csv"
                  ? "bg-neutral-900 text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              Tabel CSV
            </button>
          </div>
          {preview && (
            <span className="font-mono text-xs text-neutral-500">
              {preview.generatedAt}
            </span>
          )}
        </div>

        <div className="p-5">
          {loading ? (
            <div className="h-64 animate-pulse rounded bg-neutral-100" />
          ) : preview ? (
            <pre className="max-h-[520px] overflow-auto rounded-md border border-neutral-200 bg-neutral-50 p-4 font-mono text-xs leading-relaxed text-neutral-800">
              {preview.content}
            </pre>
          ) : null}
        </div>
      </div>
    </div>
  );
}
