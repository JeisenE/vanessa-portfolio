import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArtifactCard } from "@/components/artifacts/ArtifactCard";
import { ArtifactDetails } from "@/components/artifacts/ArtifactDetails";

export function WritingCard({ artifact }) {
  return (
    <ArtifactCard label={artifact.label} title={artifact.title}>
      <ArtifactDetails artifact={artifact} />
      <Button asChild variant="outline" size="sm" className="self-start">
        <a href={artifact.file} target="_blank" rel="noreferrer">View artifact <ArrowUpRight size={12} /></a>
      </Button>
    </ArtifactCard>
  );
}
