import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { WritingCard } from "@/components/artifacts/WritingCard";
import { VideoCard } from "@/components/artifacts/VideoCard";
import { videoArtifacts, writingArtifacts } from "@/data/artifacts";

function ArtifactGroup({ title, items, Card }) {
  return (
    <div className="mt-14 first-of-type:mt-0">
      <SectionHeading as="h3" className="mb-6 text-3xl sm:text-4xl">{title}</SectionHeading>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((artifact, i) => (
          <li key={artifact.id}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <Card artifact={artifact} />
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Showcase() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="mx-auto max-w-6xl px-5 py-20">
      <header className="mb-12 text-center">
        <SectionHeading id="portfolio-title">portfolio showcase</SectionHeading>
        <p className="mt-2 text-xs font-bold">Final, polished versions of my course artifacts</p>
      </header>
      <ArtifactGroup title="writing" items={writingArtifacts} Card={WritingCard} />
      <ArtifactGroup title="videos" items={videoArtifacts} Card={VideoCard} />
    </section>
  );
}
