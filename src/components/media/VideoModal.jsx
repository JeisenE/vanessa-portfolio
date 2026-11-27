import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { VideoDialogCard } from "@/components/media/VideoDialogCard";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useScrollLock } from "@/hooks/useScrollLock";

export function VideoModal({ isOpen, onClose, artifact }) {
  useEscapeKey(onClose, isOpen);
  useScrollLock(isOpen);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={artifact.title}
          className="fixed inset-0 z-[70] grid place-items-center bg-black/85 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <VideoDialogCard artifact={artifact} onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}