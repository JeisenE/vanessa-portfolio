import { Photo } from "@/components/common/Photo";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { about } from "@/data/about";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-5xl px-5 py-20">
      <Reveal className="mb-12 text-center">
        <SectionHeading id="about-title">about me</SectionHeading>
      </Reveal>
      <div className="grid items-center justify-items-center gap-12 md:grid-cols-[auto_1fr]">
        <Reveal>
          <div className="w-64 -rotate-2 rounded-2xl bg-ink p-4 pl-9 shadow-2xl sm:w-72">
            <div className="rounded-sm bg-white p-2 pb-6 shadow-md">
              <Photo src={profile.photo} name={profile.name} className="aspect-[3/4] w-full" />
              <p className="mt-3 text-center font-script text-xl text-ink/70">Hey there! :)</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="w-full">
          <dl className="grid gap-x-8 gap-y-6 text-center sm:grid-cols-2 md:text-left">
            {about.map(({ label, text }) => (
              <div key={label} className="border-t-2 border-maroon pt-3">
                <dt className="text-sm font-extrabold">{label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink/80">{text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
