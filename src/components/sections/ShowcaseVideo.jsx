import { InlineVideo } from "@/components/media/InlineVideo";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { showcaseVideo } from "@/data/showcaseVideo";

export function ShowcaseVideo() {
  const { title, videoUrl, description } = showcaseVideo;

  return (
    <section
      id="showcase-video"
      aria-labelledby="showcase-video-title"
      className="relative overflow-hidden bg-gradient-to-b from-maroon via-[#5c0505] to-maroon py-20 text-cream"
    >
      {/* Soft glow, same style as the Hero */}
      <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 size-96 -translate-y-1/2 rounded-full bg-[#e8c9a0]/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-20 top-1/2 size-96 -translate-y-1/2 rounded-full bg-[#d94862]/25 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="mb-12 text-center">
          <SectionHeading id="showcase-video-title">Showcase Video</SectionHeading>
        </Reveal>

        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <Reveal>
            {/* Gold frame around the video */}
            <div className="rounded-2xl bg-gradient-to-br from-[#f0d5b0] via-[#d4a98a] to-[#b88a6a] p-2 shadow-2xl sm:p-3">
              <InlineVideo videoUrl={videoUrl} title={title} />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#f0d5b0]">Video</p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-cream/90">{description}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}