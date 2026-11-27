import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { growth } from "@/data/growth";

export function Growth() {
  return (
    <section aria-labelledby="growth-title" className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHeading id="growth-title">my growth story</SectionHeading>
        <ol className="mt-8 space-y-6 border-l-2 border-maroon pl-6">
          {growth.map(({ phase, text }, i) => (
            <li key={phase}>
              <Reveal delay={i * 0.08}>
                <h3 className="font-bold">{phase}</h3>
                <p className="max-w-prose text-sm text-ink/75">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
