"use client";

import { RefreshCw } from "lucide-react";

interface ConnectionBannerProps {
  message: string;
  onRetry?: () => void;
}

export function ConnectionBanner({ message, onRetry }: ConnectionBannerProps) {
  return (
    <div className="rounded-md border border-[#991B1B]/30 bg-white p-4 text-sm text-neutral-800">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-[#991B1B]">Koneksi Backend Terputus</p>
          <p className="mt-1 text-xs text-neutral-600">{message}</p>
        </div>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-100"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Muat Ulang
          </button>
        )}
      </div>
    </div>
  );
}
