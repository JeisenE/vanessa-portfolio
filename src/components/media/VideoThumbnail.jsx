import { useState } from "react";
import { Play } from "lucide-react";
import { getVideoThumbnail } from "@/lib/video";

/** Thumbnail with a play overlay; falls back to a plain maroon tile if it cannot load. */
export function VideoThumbnail({ videoUrl, title, onPlay }) {
  const [failed, setFailed] = useState(false);
  const src = getVideoThumbnail(videoUrl);

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`Play ${title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-maroon"
    >
      {src && !failed && (
        <img
          src={src}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
      )}
      <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/40">
        <span className="flex size-14 items-center justify-center rounded-full bg-white/90 text-maroon shadow-lg transition group-hover:scale-110">
          <Play size={22} className="ml-1 fill-current" />
        </span>
      </span>
    </button>
  );
}