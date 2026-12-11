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
    <div className="rounded-md border border-neutral-200 bg-white p-5">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-neutral-950">Tren IPK</h2>
          <p className="mt-0.5 text-xs text-neutral-500">
            Garis putus menandai batas minimal IPK 2
          </p>
        </div>
        <span className="font-mono text-xs text-neutral-500">Skala 0 sampai 4</span>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
            <XAxis
              dataKey="semester"
              tick={{ fill: "#666666", fontSize: 12 }}
              axisLine={{ stroke: "#E5E5E5" }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 4]}
              ticks={[0, 1, 2, 3, 4]}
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
              formatter={(value: number) => [value.toFixed(2), "Rerata IPK"]}
            />
            <ReferenceLine
              y={2.0}
              stroke="#991B1B"
              strokeDasharray="4 4"
              label={{
                value: "Batas Kritis 2",
                position: "insideTopRight",
                fill: "#991B1B",
                fontSize: 11,
              }}
            />
            <Line
              type="monotone"
              dataKey="rataRataIpk"
              stroke="#171717"
              strokeWidth={2}
              dot={{ r: 3.5, fill: "#171717", strokeWidth: 2, stroke: "#FFFFFF" }}
              activeDot={{ r: 5, fill: "#171717" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
