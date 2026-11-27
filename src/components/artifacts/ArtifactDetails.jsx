const FIELDS = [["what", "What it is"], ["learned", "What I learned"], ["growth", "How it helped me grow"]];

export function ArtifactDetails({ artifact }) {
  return <p className="flex-1 text-sm leading-relaxed text-ink/75">{artifact.description}</p>;
}
