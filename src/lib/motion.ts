import type { Variants } from "framer-motion";

type Ease = [number, number, number, number];

export const EASE_OUT: Ease = [0.25, 1, 0.5, 1];
/** Curva das animações maiores (troca de página, títulos): sai rápido e assenta devagar. */
export const EASE_OUT_EXPO: Ease = [0.16, 1, 0.3, 1];
/** Curva da cortina da troca de página: acelera e freia, para cobrir e descobrir a tela por igual. */
export const EASE_IN_OUT: Ease = [0.76, 0, 0.24, 1];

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

/**
 * Props para um bloco aparecer quando entra na tela ao rolar, uma vez só.
 * `inherit: false` desliga a herança do pai: sem isso o bloco animaria junto
 * com a página, ainda fora da tela.
 */
export const revealOnScroll = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.35 },
  inherit: false,
} as const;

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
