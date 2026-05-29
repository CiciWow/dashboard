interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
}

export function MetricCard({ label, value, unit }: MetricCardProps) {
  return (
    <article className="rounded-2xl bg-summit-700/80 p-4 shadow-ridge shadow-black/35 ring-1 ring-white/10">
      <p className="text-xs uppercase tracking-[0.14em] text-ridge-300">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-ridge-100">
        {value} {unit && <span className="text-base text-ridge-200">{unit}</span>}
      </p>
    </article>
  );
}
