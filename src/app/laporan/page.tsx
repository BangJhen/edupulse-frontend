"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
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
      setError(err instanceof Error ? err.message : "Gagal memuat pratinjau laporan.");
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
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Laporan & Ekspor Akademik
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Student Academic Health Sheet yang dihasilkan langsung oleh kelas VisualisasiData (implements Reportable).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={api.getReportExportUrl("txt")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh .TXT
          </a>
          <a
            href={api.getReportExportUrl("csv")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh .CSV
          </a>
        </div>
      </div>

      {error && <ConnectionBanner message={error} onRetry={loadPreview} />}

      <div className="rounded-lg border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFormat("txt")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${
                format === "txt"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Format Laporan (.TXT)
            </button>
            <button
              type="button"
              onClick={() => setFormat("csv")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${
                format === "csv"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              Format Tabel (.CSV)
            </button>
          </div>
          {preview && (
            <span className="font-mono text-xs text-slate-500">
              Generated: {preview.generatedAt}
            </span>
          )}
        </div>

        <div className="p-5">
          {loading ? (
            <div className="h-64 animate-pulse rounded bg-slate-100" />
          ) : preview ? (
            <pre className="max-h-[520px] overflow-auto rounded-md border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
              {preview.content}
            </pre>
          ) : null}
        </div>
      </div>
    </div>
  );
}
