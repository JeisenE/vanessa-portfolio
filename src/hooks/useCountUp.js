import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { animate } from "animejs";

export function useCountUp(value) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [count, setCount] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    const counter = { n: 0 };
    const anim = animate(counter, {
      n: value,
      duration: 1600,
      ease: "outExpo",
      onUpdate: () => setCount(Math.round(counter.n)),
    });
    return () => anim.pause();
  }, [inView, reduced, value]);

  return { ref, count };
}
