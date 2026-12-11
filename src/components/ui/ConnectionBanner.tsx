"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

interface ConnectionBannerProps {
  message: string;
  onRetry?: () => void;
}

export function ConnectionBanner({ message, onRetry }: ConnectionBannerProps) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <div>
            <p className="font-semibold text-red-900">Koneksi ke Backend Java Terputus</p>
            <p className="mt-1 text-red-800">{message}</p>
            <p className="mt-2 font-mono text-xs text-red-700">
              Jalankan backend: cd edupulse-backend && ./mvnw spring-boot:run
            </p>
          </div>
        </div>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 transition-colors hover:bg-red-100"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Muat ulang
          </button>
        )}
      </div>
    </div>
  );
}
