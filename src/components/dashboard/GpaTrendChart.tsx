"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TrenIpkPoint } from "@/types/akademik";

export function GpaTrendChart({ data }: { data: TrenIpkPoint[] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Tren Rata-Rata IPK Antar Semester
          </h2>
          <p className="text-xs text-slate-500">
            Garis putus-putus merah menandai ambang batas IPK kritis (2.00)
          </p>
        </div>
        <span className="font-mono text-xs text-slate-500">Skala 0.00 – 4.00</span>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis
              dataKey="semester"
              tick={{ fill: "#64748B", fontSize: 12 }}
              axisLine={{ stroke: "#CBD5E1" }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 4]}
              ticks={[0, 1, 2, 3, 4]}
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
              formatter={(value: number) => [value.toFixed(2), "Rata-rata IPK"]}
            />
            <ReferenceLine
              y={2.0}
              stroke="#DC2626"
              strokeDasharray="5 5"
              label={{
                value: "Batas Kritis 2.00",
                position: "insideTopRight",
                fill: "#DC2626",
                fontSize: 11,
              }}
            />
            <Line
              type="monotone"
              dataKey="rataRataIpk"
              stroke="#1D4ED8"
              strokeWidth={2.5}
              dot={{ r: 4, fill: "#1D4ED8", strokeWidth: 2, stroke: "#FFFFFF" }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
