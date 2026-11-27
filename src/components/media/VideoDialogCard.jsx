import { motion } from "motion/react";
import { X } from "lucide-react";
import { ArtifactDetails } from "@/components/artifacts/ArtifactDetails";
import { getVideoEmbed } from "@/lib/video";

export function VideoDialogCard({ artifact, onClose }) {
  return (
    <motion.div
      className="grid max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl md:grid-cols-[1.7fr_1fr]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="aspect-video w-full self-center bg-black">
        <iframe
          src={getVideoEmbed(artifact.videoUrl)}
          title={artifact.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="size-full border-0"
        />
      </div>
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-maroon">{artifact.label}</p>
          <button
            autoFocus
            type="button"
            aria-label="Close video"
            onClick={onClose}
            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-maroon/20 text-maroon transition hover:bg-maroon hover:text-cream"
          >
            <X size={16} />
          </button>
        </div>
        <h3 className="text-2xl font-extrabold tracking-tight">{artifact.title}</h3>
        <ArtifactDetails artifact={artifact} />
      </div>
    </motion.div>
  );
}