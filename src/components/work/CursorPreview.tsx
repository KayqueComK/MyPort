import { useEffect, useState, type RefObject } from "react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import type { ProjectData } from "@/data/projects";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media-query";

interface Props {
  /** A lista de projetos: a prévia só aparece com o mouse sobre ela. */
  listRef: RefObject<HTMLElement | null>;
  projects: ProjectData[];
  activeId: string;
}

// Mola um pouco atrasada em relação ao mouse: dá a sensação de peso sem parecer lenta
const SPRING = { stiffness: 260, damping: 32, mass: 0.6 };

/**
 * Imagem do projeto que flutua ao lado do cursor enquanto ele passa pela lista
 * (só desktop com mouse). Segue o ponteiro com mola e inclina um pouco conforme
 * a velocidade. Tudo roda em motion values, sem re-renderizar o React a cada movimento.
 */
export default function CursorPreview({ listRef, projects, activeId }: Props) {
  const canHover = useMediaQuery("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
  const reduceMotion = useReducedMotion();
  const enabled = canHover && !reduceMotion;

  const [inside, setInside] = useState(false);
  // As imagens só são baixadas depois que o mouse entra na lista pela primeira vez
  const [armed, setArmed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, SPRING);
  const y = useSpring(mouseY, SPRING);
  const rotate = useTransform(useVelocity(x), [-2000, 0, 2000], [-6, 0, 6], { clamp: true });

  useEffect(() => {
    const list = listRef.current;
    if (!list || !enabled) return;

    const move = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    const enter = (e: PointerEvent) => {
      // Começa já no cursor, em vez de voar do canto da tela
      mouseX.jump(e.clientX);
      mouseY.jump(e.clientY);
      x.jump(e.clientX);
      y.jump(e.clientY);
      setArmed(true);
      setInside(true);
    };
    const leave = () => setInside(false);

    list.addEventListener("pointermove", move);
    list.addEventListener("pointerenter", enter);
    list.addEventListener("pointerleave", leave);
    return () => {
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerenter", enter);
      list.removeEventListener("pointerleave", leave);
    };
  }, [listRef, enabled, mouseX, mouseY, x, y]);

  if (!enabled || !armed) return null;

  const withImage = projects.filter((p) => p.image);
  const visible = inside && withImage.some((p) => p.id === activeId);

  return (
    <m.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-40" style={{ x, y, rotate }}>
      {/* Fica à direita do cursor e um pouco acima, para não cobrir o nome do projeto */}
      <div className="translate-x-8 -translate-y-[75%]">
        <m.div
          initial={false}
          animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.8 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="relative w-[260px] aspect-video overflow-hidden rounded-xl border border-primary/15 bg-neutral-100 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]"
        >
          {withImage.map((p) => (
            <img
              key={p.id}
              src={p.image}
              alt=""
              width={960}
              height={540}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-500 ease-out"
              style={{ opacity: p.id === activeId ? 1 : 0, scale: p.id === activeId ? "1" : "1.08" }}
            />
          ))}
        </m.div>
      </div>
    </m.div>
  );
}
