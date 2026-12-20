import { experience } from "../data/resume";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-[var(--color-border)] py-20"
    >
      <div className="mx-auto max-w-5xl px-6">
        <p className="section-label mb-3">Experience</p>
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-white md:text-4xl">
          Where I’ve worked
        </h2>
        <ol className="relative mt-10 space-y-8 border-l border-[var(--color-border)] pl-8">
          {experience.map((item) => (
            <li key={`${item.company}-${item.role}`} className="relative">
              <span className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-surface)]" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-white">{item.company}</h3>
                  <p className="mt-1 text-slate-300">{item.role}</p>
                </div>
                <time className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-muted)]">
                  {item.period}
                </time>
              </div>
              <ul className="mt-4 space-y-2">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 text-sm leading-relaxed text-[var(--color-muted)] before:mt-2 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-[var(--color-accent)] before:content-['']"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
