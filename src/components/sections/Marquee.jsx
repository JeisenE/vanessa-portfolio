import { competencies } from "@/data/about";

export function Marquee() {
  const items = [...competencies, ...competencies]; // duplicated for a seamless loop
  return (
    <div className="overflow-hidden border-t border-cream/20 bg-maroon py-6 text-cream" aria-label="Core competencies">
      <ul className="flex w-max animate-marquee gap-14 whitespace-nowrap text-sm font-medium uppercase tracking-[0.3em]">
        {items.map((c, i) => (
          <li key={i} aria-hidden={i >= competencies.length}>{c}</li>
        ))}
      </ul>
    </div>
  );
}