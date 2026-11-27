import { Badge } from "@/components/ui/badge";
import { profile } from "@/data/profile";
import { useLetterReveal } from "@/hooks/useLetterReveal";

export function Hero() {
  const titleRef = useLetterReveal();

  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-gradient-to-br from-[#2e0000] via-maroon to-[#8c1d2f] pt-12 text-center text-cream"
    >
      {/* Decorative blurred shapes */}
      <div aria-hidden className="pointer-events-none absolute -left-24 top-10 size-96 rounded-full bg-[#e8c9a0]/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 size-[28rem] rounded-full bg-[#d94862]/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 size-64 -translate-x-1/2 rounded-full bg-[#f5d9a8]/10 blur-2xl" />

      <div className="relative z-10 flex flex-col items-center gap-5 px-5">
        <h1
          id="hero-title"
          ref={titleRef}
          aria-label={profile.name}
          className="text-5xl font-extrabold tracking-tighter sm:text-7xl"
        >
          {[...profile.name].map((char, i) => (
            <span key={i} data-char aria-hidden className="inline-block">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>
        <p className="max-w-sm text-sm font-medium leading-relaxed text-cream/90">{profile.tagline}</p>
        <ul className="flex flex-wrap justify-center gap-3">
          {profile.pills.map((p) => (
            <li key={p}>
              <Badge>{p}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}