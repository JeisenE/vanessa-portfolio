import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArtifactCard } from "@/components/artifacts/ArtifactCard";
import { ArtifactDetails } from "@/components/artifacts/ArtifactDetails";
import { VideoThumbnail } from "@/components/media/VideoThumbnail";
import { VideoModal } from "@/components/media/VideoModal";
import { useDisclosure } from "@/hooks/useDisclosure";

export function VideoCard({ artifact }) {
  const { isOpen, open, close } = useDisclosure();
  return (
    <ArtifactCard label={artifact.label} title={artifact.title}>
      <VideoThumbnail videoUrl={artifact.videoUrl} title={artifact.title} onPlay={open} />
      <ArtifactDetails artifact={artifact} />
      <Button variant="outline" size="sm" className="self-start" onClick={open}>
        View artifact <Play size={10} className="fill-current" />
      </Button>
      <VideoModal isOpen={isOpen} onClose={close} artifact={artifact} />
    </ArtifactCard>
  );
}
