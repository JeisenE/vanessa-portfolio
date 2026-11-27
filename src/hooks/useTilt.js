import { useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

export function useTilt(max = 7) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 150, damping: 18 };
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), spring);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), spring);

  const onPointerMove = (e) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => { x.set(0); y.set(0); };

  return { style: { rotateX, rotateY, transformPerspective: 1000 }, handlers: { onPointerMove, onPointerLeave } };
}
