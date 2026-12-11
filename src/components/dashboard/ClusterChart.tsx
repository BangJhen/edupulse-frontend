"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DistribusiHurufPoint, DistribusiKlaster } from "@/types/akademik";

export function GradeDistributionChart({ data }: { data: DistribusiHurufPoint[] }) {
  return (
    <div className="rounded-md border border-neutral-200 bg-white p-5">
      <div className="mb-5">
        <h2 className="text-sm font-semibold text-neutral-950">Distribusi Nilai</h2>
        <p className="mt-0.5 text-xs text-neutral-500">
          Rekap nilai huruf seluruh mata kuliah aktif
        </p>
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
            <XAxis
              dataKey="huruf"
              tick={{ fill: "#404040", fontSize: 12, fontWeight: 500 }}
              axisLine={{ stroke: "#E5E5E5" }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: "#666666", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                borderColor: "#E5E5E5",
                borderRadius: "6px",
                fontSize: "12px",
                boxShadow: "none",
              }}
              formatter={(value: number) => [`${value} rekap`, "Jumlah"]}
            />
            <Bar dataKey="jumlah" fill="#262626" radius={[3, 3, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

interface ClusterSummaryCardProps {
  klaster: DistribusiKlaster;
  activeCluster?: string | null;
  onSelectCluster?: (clusterKey: string | null) => void;
}

export function ClusterSummaryCard({
  klaster,
  activeCluster,
  onSelectCluster,
}: ClusterSummaryCardProps) {
  const total =
    klaster.highAchiever + klaster.onTrack + klaster.underperforming || 1;

  const rows = [
    {
      key: "High Achiever",
      label: "Unggul",
      rule: "IPK minimal 3 koma 5 dan hadir minimal 85 persen",
      count: klaster.highAchiever,
      pct: Math.round((klaster.highAchiever / total) * 100),
      barColor: "bg-neutral-900",
    },
    {
      key: "On-Track",
      label: "Stabil",
      rule: "IPK menengah dan hadir minimal 75 persen",
      count: klaster.onTrack,
      pct: Math.round((klaster.onTrack / total) * 100),
      barColor: "bg-neutral-500",
    },
    {
      key: "Underperforming",
      label: "Rentan",
      rule: "IPK rendah atau hadir di bawah 75 persen",
      count: klaster.underperforming,
      pct: Math.round((klaster.underperforming / total) * 100),
      barColor: "bg-neutral-300",
    },
  ];

  return (
    <div className="rounded-md border border-neutral-200 bg-white p-5">
      <div className="mb-4 flex items-baseline justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-neutral-950">Klaster Performa</h2>
          <p className="mt-0.5 text-xs text-neutral-500">
            Klik klaster untuk menyaring grafik dan tabel
          </p>
        </div>
        {activeCluster && onSelectCluster && (
          <button
            type="button"
            onClick={() => onSelectCluster(null)}
            className="text-xs font-medium text-neutral-700 underline underline-offset-4 hover:text-neutral-950"
          >
            Reset
          </button>
        )}
      </div>

      <div className="space-y-2.5">
        {rows.map((row) => {
          const isSelected = activeCluster === row.key;
          return (
            <button
              key={row.key}
              type="button"
              onClick={() =>
                onSelectCluster?.(isSelected ? null : row.key)
              }
              className={`w-full rounded-md border p-3 text-left transition-colors ${
                isSelected
                  ? "border-neutral-900 bg-neutral-50"
                  : "border-transparent hover:border-neutral-200 hover:bg-neutral-50"
              }`}
            >
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <div>
                  <span className="font-medium text-neutral-950">{row.label}</span>
                  <p className="text-xs text-neutral-500">{row.rule}</p>
                </div>
                <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-neutral-900">
                  {row.count} orang
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                <div
                  className={`h-full rounded-full ${row.barColor}`}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
