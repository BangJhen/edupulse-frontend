interface WarningListProps {
  warnings: string[];
}

function parseWarning(raw: string): { level: "URGEN" | "PERHATIAN"; text: string } {
  if (raw.startsWith("URGEN ")) {
    return { level: "URGEN", text: raw.slice("URGEN ".length) };
  }
  if (raw.startsWith("PERHATIAN ")) {
    return { level: "PERHATIAN", text: raw.slice("PERHATIAN ".length) };
  }
  return { level: "PERHATIAN", text: raw };
}

export function WarningList({ warnings }: WarningListProps) {
  if (warnings.length === 0) {
    return (
      <p className="mt-2 text-xs text-neutral-600">
        Tidak ada indikator risiko akademik
      </p>
    );
  }

  const parsed = warnings.map(parseWarning);
  const urgent = parsed.filter((w) => w.level === "URGEN");
  const attention = parsed.filter((w) => w.level === "PERHATIAN");

  return (
    <div className="mt-2 space-y-3">
      {urgent.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#991B1B]">
            Prioritas Urgen
          </p>
          <ul className="space-y-1.5">
            {urgent.map((item, idx) => (
              <li
                key={idx}
                className="rounded-r border border-neutral-200 border-l-2 border-l-[#991B1B] bg-white px-3 py-2 text-xs text-neutral-900"
              >
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      )}

      {attention.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
            Perhatian Mata Kuliah
          </p>
          <ul className="space-y-1.5">
            {attention.map((item, idx) => (
              <li
                key={idx}
                className="rounded border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-700"
              >
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
