import { ReactNode } from "react";

interface PanelProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function Panel({ title, subtitle, children }: PanelProps) {
  return (
    <section className="rounded-3xl bg-summit-800/80 p-5 shadow-ridge ring-1 ring-white/10 md:p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-ridge-100">{title}</h2>
        {subtitle && <p className="text-sm text-ridge-300">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}
