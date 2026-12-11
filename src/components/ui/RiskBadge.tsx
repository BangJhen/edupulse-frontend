import type { TingkatRisiko } from "@/types/akademik";

const RISK_STYLES: Record<
  TingkatRisiko,
  { bg: string; text: string; dot: string; label: string }
> = {
  LOW: {
    bg: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-800",
    dot: "bg-emerald-600",
    label: "Aman (Low)",
  },
  MEDIUM: {
    bg: "bg-amber-50 border-amber-200",
    text: "text-amber-800",
    dot: "bg-amber-500",
    label: "Pantau (Medium)",
  },
  HIGH: {
    bg: "bg-orange-50 border-orange-200",
    text: "text-orange-800",
    dot: "bg-orange-600",
    label: "Risiko Tinggi",
  },
  CRITICAL: {
    bg: "bg-red-50 border-red-200",
    text: "text-red-800",
    dot: "bg-red-600",
    label: "Kritis (At-Risk)",
  },
};

export function RiskBadge({ risk }: { risk: TingkatRisiko }) {
  const style = RISK_STYLES[risk] ?? RISK_STYLES.LOW;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.bg} ${style.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  );
}

export function ClusterBadge({ klaster }: { klaster: string }) {
  if (klaster === "High Achiever") {
    return (
      <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 border border-blue-200">
        High Achiever
      </span>
    );
  }
  if (klaster === "Underperforming") {
    return (
      <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 border border-red-200">
        Underperforming
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 border border-slate-200">
      On-Track
    </span>
  );
}
