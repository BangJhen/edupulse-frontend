import type { TingkatRisiko } from "@/types/akademik";

const RISK_STYLES: Record<TingkatRisiko, { className: string; label: string }> = {
  LOW: {
    className: "border-neutral-200 bg-white text-neutral-600",
    label: "Aman",
  },
  MEDIUM: {
    className: "border-neutral-300 bg-neutral-100 text-neutral-700",
    label: "Pantau",
  },
  HIGH: {
    className: "border-neutral-400 bg-neutral-100 text-neutral-900",
    label: "Tinggi",
  },
  CRITICAL: {
    className: "border-[#991B1B]/30 bg-white text-[#991B1B]",
    label: "Kritis",
  },
};

export function RiskBadge({ risk }: { risk: TingkatRisiko }) {
  const style = RISK_STYLES[risk] ?? RISK_STYLES.LOW;
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium ${style.className}`}
    >
      {style.label}
    </span>
  );
}

const CLUSTER_LABELS: Record<string, string> = {
  "High Achiever": "Unggul",
  "On-Track": "Stabil",
  Underperforming: "Rentan",
};

export function ClusterBadge({ klaster }: { klaster: string }) {
  const label = CLUSTER_LABELS[klaster] ?? klaster;
  return (
    <span className="inline-flex items-center rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-xs font-medium text-neutral-700">
      {label}
    </span>
  );
}
