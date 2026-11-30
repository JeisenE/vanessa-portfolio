import { VideoThumbnail } from "@/components/media/VideoThumbnail";
import { useDisclosure } from "@/hooks/useDisclosure";
import { getVideoEmbed } from "@/lib/video";

/** Thumbnail first; the iframe mounts on click, so the video autoplays in place. */
export function InlineVideo({ videoUrl, title }) {
  const { isOpen: isPlaying, open } = useDisclosure();

  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
      {isPlaying ? (
        <iframe
          src={getVideoEmbed(videoUrl)}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="size-full border-0"
        />
      ) : (
        <VideoThumbnail videoUrl={videoUrl} title={title} onPlay={open} />
      )}
    </div>
  );
}