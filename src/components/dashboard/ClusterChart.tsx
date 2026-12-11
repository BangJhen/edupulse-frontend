"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DistribusiHurufPoint, DistribusiKlaster } from "@/types/akademik";

export function GradeDistributionChart({ data }: { data: DistribusiHurufPoint[] }) {
  const colors: Record<string, string> = {
    A: "#059669",
    AB: "#10B981",
    B: "#1D4ED8",
    BC: "#3B82F6",
    C: "#D97706",
    D: "#EA580C",
    E: "#DC2626",
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Distribusi Nilai Mutu (A–E)
        </h2>
        <p className="text-xs text-slate-500">
          Agregasi seluruh rekap mata kuliah aktif mahasiswa
        </p>
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis
              dataKey="huruf"
              tick={{ fill: "#334155", fontSize: 12, fontWeight: 600 }}
              axisLine={{ stroke: "#CBD5E1" }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: "#64748B", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                borderColor: "#CBD5E1",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value: number) => [`${value} rekap MK`, "Jumlah"]}
            />
            <Bar dataKey="jumlah" radius={[4, 4, 0, 0]} maxBarSize={36}>
              {data.map((entry) => (
                <Cell key={entry.huruf} fill={colors[entry.huruf] ?? "#1E293B"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function ClusterSummaryCard({ klaster }: { klaster: DistribusiKlaster }) {
  const total =
    klaster.highAchiever + klaster.onTrack + klaster.underperforming || 1;

  const rows = [
    {
      label: "High Achiever",
      rule: "IPK ≥ 3.50 & Presensi ≥ 85%",
      count: klaster.highAchiever,
      pct: Math.round((klaster.highAchiever / total) * 100),
      barColor: "bg-emerald-600",
      textColor: "text-emerald-700",
    },
    {
      label: "On-Track",
      rule: "2.75 ≤ IPK < 3.50 & Presensi ≥ 75%",
      count: klaster.onTrack,
      pct: Math.round((klaster.onTrack / total) * 100),
      barColor: "bg-blue-700",
      textColor: "text-blue-700",
    },
    {
      label: "Underperforming",
      rule: "IPK < 2.75 atau Presensi < 75%",
      count: klaster.underperforming,
      pct: Math.round((klaster.underperforming / total) * 100),
      barColor: "bg-red-600",
      textColor: "text-red-700",
    },
  ];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Performance Clustering
        </h2>
        <p className="text-xs text-slate-500">
          Klasifikasi objektif berbasis IPK dan tingkat presensi
        </p>
      </div>

      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="flex items-baseline justify-between text-sm">
              <div>
                <span className="font-semibold text-slate-900">{row.label}</span>
                <span className="ml-2 text-xs text-slate-500">{row.rule}</span>
              </div>
              <span className={`font-mono text-sm font-bold tabular-nums ${row.textColor}`}>
                {row.count} ({row.pct}%)
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${row.barColor}`}
                style={{ width: `${row.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
