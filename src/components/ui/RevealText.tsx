import { m, type Variants } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

const container: Variants = {
  hidden: {},
  visible: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
};

const word: Variants = {
  // Começa abaixo da máscara e sobe; só transform, então não recalcula layout
  hidden: { y: "105%" },
  visible: { y: "0%", transition: { duration: 0.9, ease: EASE_OUT_EXPO } },
};

interface Props {
  text: string;
  /** Segundos entre uma palavra e a próxima. */
  stagger?: number;
}

/**
 * Título que sobe palavra por palavra de dentro de uma máscara, então cada
 * linha aparece em sequência. Segue os estados "hidden" → "visible" do
 * `m.*` pai, então respeita o atraso dele (ex.: a splash da home).
 */
export default function RevealText({ text, stagger = 0.06 }: Props) {
  const words = text.split(" ");

  return (
    <m.span variants={container} custom={stagger} className="inline">
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          {/* A máscara tem um respiro embaixo para não cortar letras como g e p */}
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <m.span variants={word} className="inline-block will-change-transform">
              {w}
            </m.span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </m.span>
  );
}
