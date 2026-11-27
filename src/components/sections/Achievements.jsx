import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { achievements } from "@/data/achievements";

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="ach-title" className="mx-auto max-w-5xl px-5 py-20">
      <SectionHeading id="ach-title">beyond the classroom</SectionHeading>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {achievements.map(({ title, items }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <h3 className="mb-3 bg-maroon px-4 py-2 text-xs font-bold uppercase tracking-widest text-cream">{title}</h3>
            <ul className="list-inside list-disc space-y-1 text-sm text-ink/80">
              {items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
