interface ExploreSectionProps {
  notes: string[];
}

export function ExploreSection({ notes }: ExploreSectionProps) {
  return (
    <section className="rounded-3xl bg-summit-800/75 p-5 shadow-ridge ring-1 ring-white/10 md:p-6">
      <h2 className="text-lg font-semibold text-ridge-100">探索任务卡</h2>
      <p className="text-sm text-ridge-300">面向户外执行的风险与补给提示</p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {notes.map((note) => (
          <article key={note} className="rounded-2xl bg-summit-700/70 p-4 ring-1 ring-white/10">
            <p className="text-sm leading-relaxed text-ridge-100">{note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
