import { stats } from "@/data/stats";
import { useCountUp } from "@/hooks/useCountUp";

function Stat({ value, suffix = "", label }) {
  const { ref, count } = useCountUp(value);
  return (
    <div ref={ref} className="text-center">
      <p className="text-xl font-extrabold uppercase tracking-tight sm:text-2xl">{count}{suffix}</p>
      <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">{label}</p>
    </div>
  );
}

export function Stats() {
  return (
    <div className="bg-maroon py-8 text-cream">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-5 md:grid-cols-4">
        {stats.map((s) => <Stat key={s.label} {...s} />)}
      </div>
    </div>
  );
}
