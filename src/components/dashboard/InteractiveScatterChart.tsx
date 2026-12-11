"use client";

import {
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import type { StudentSummary } from "@/types/akademik";

interface InteractiveScatterChartProps {
  students: StudentSummary[];
  selectedNim: string | null;
  onSelectStudent: (nim: string) => void;
}

interface ScatterPoint {
  nim: string;
  nama: string;
  ipk: number;
  presensi: number;
  tingkatRisiko: StudentSummary["tingkatRisiko"];
  klaster: string;
}

export function InteractiveScatterChart({
  students,
  selectedNim,
  onSelectStudent,
}: InteractiveScatterChartProps) {
  const points: ScatterPoint[] = students.map((s) => ({
    nim: s.nim,
    nama: s.nama,
    ipk: s.ipk,
    presensi: s.persentaseHadir,
    tingkatRisiko: s.tingkatRisiko,
    klaster: s.klasterPerforma,
  }));

  return (
    <div className="rounded-md border border-neutral-200 bg-white p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-neutral-950">
            Peta Sebaran Mahasiswa
          </h2>
          <p className="mt-0.5 text-xs text-neutral-500">
            Klik titik mahasiswa untuk membuka detail capaian
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-neutral-900" />
            Normal
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#991B1B]" />
            Kritis
          </span>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 14, right: 20, left: -12, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
            <XAxis
              type="number"
              dataKey="presensi"
              name="Presensi"
              domain={[50, 100]}
              unit="%"
              tick={{ fill: "#666666", fontSize: 12 }}
              axisLine={{ stroke: "#E5E5E5" }}
              tickLine={false}
            />
            <YAxis
              type="number"
              dataKey="ipk"
              name="IPK"
              domain={[0, 4]}
              ticks={[0, 1, 2, 3, 4]}
              tick={{ fill: "#666666", fontSize: 12 }}
              axisLine={{ stroke: "#E5E5E5" }}
              tickLine={false}
            />
            <ZAxis range={[90, 90]} />
            <ReferenceLine
              x={75}
              stroke="#991B1B"
              strokeDasharray="4 4"
              label={{
                value: "Hadir 75",
                position: "insideTopLeft",
                fill: "#991B1B",
                fontSize: 11,
              }}
            />
            <ReferenceLine
              y={2.0}
              stroke="#991B1B"
              strokeDasharray="4 4"
              label={{
                value: "IPK 2",
                position: "insideBottomRight",
                fill: "#991B1B",
                fontSize: 11,
              }}
            />
            <Tooltip
              cursor={{ strokeDasharray: "3 3", stroke: "#A3A3A3" }}
              content={({ active, payload }) => {
                if (!active || !payload || payload.length === 0) return null;
                const item = payload[0].payload as ScatterPoint;
                return (
                  <div className="rounded-md border border-neutral-200 bg-white px-3 py-2 text-xs">
                    <p className="font-semibold text-neutral-950">{item.nama}</p>
                    <p className="font-mono text-neutral-500">{item.nim}</p>
                    <div className="mt-1.5 flex gap-3 font-mono text-neutral-800">
                      <span>IPK {item.ipk.toFixed(2)}</span>
                      <span>Hadir {item.presensi.toFixed(1)}%</span>
                    </div>
                  </div>
                );
              }}
            />
            <Scatter
              data={points}
              onClick={(entry) => {
                const payload = entry as unknown as ScatterPoint;
                if (payload?.nim) {
                  onSelectStudent(payload.nim);
                }
              }}
              className="cursor-pointer"
            >
              {points.map((entry) => {
                const isSelected = entry.nim === selectedNim;
                const isCritical = entry.tingkatRisiko === "CRITICAL";
                const fill = isCritical ? "#991B1B" : "#171717";
                return (
                  <Cell
                    key={entry.nim}
                    fill={fill}
                    fillOpacity={selectedNim && !isSelected ? 0.35 : 0.9}
                    stroke={isSelected ? "#111111" : "#FFFFFF"}
                    strokeWidth={isSelected ? 3 : 1.5}
                  />
                );
              })}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
