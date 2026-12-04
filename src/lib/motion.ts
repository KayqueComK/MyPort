import type { Variants } from "framer-motion";

type Ease = [number, number, number, number];

export const EASE_OUT: Ease = [0.25, 1, 0.5, 1];

/** Container que revela os filhos em sequência (estados "hidden" → "visible"). */
export function staggerContainer(staggerChildren: number, delayChildren = 0): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren, delayChildren },
    },
  };
}

/** Item que sobe e aparece quando o container fica "visible". */
export function fadeUpItem(y = 20, duration = 0.4, ease: Ease = EASE_OUT): Variants {
  return {
    hidden: { y, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration, ease },
    },
  };
}
