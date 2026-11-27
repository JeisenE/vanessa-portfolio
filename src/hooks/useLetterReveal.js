import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { animate, stagger } from "animejs";

export function useLetterReveal() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced || !ref.current) return;
    const anim = animate(ref.current.querySelectorAll("[data-char]"), {
      opacity: [0, 1],
      translateY: [48, 0],
      delay: stagger(45),
      duration: 900,
      ease: "outExpo",
    });
    return () => anim.pause();
  }, [reduced]);

  return ref;
}
