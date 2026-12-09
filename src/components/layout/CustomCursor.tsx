import { useEffect, useState } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import { useLocation } from "react-router-dom";

const OUTLINE_SPRING = { damping: 28, stiffness: 500, mass: 0.15 };
const DOT_SPRING = { damping: 40, stiffness: 1000 };
const HOVER_TRANSITION = { duration: 0.15 };
// Na home o fundo é azul, então o cursor fica branco para continuar visível
const PRIMARY_RGB = "0, 87, 255";
const LIGHT_RGB = "255, 255, 255";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const isLight = useLocation().pathname === "/";
  const rgb = isLight ? LIGHT_RGB : PRIMARY_RGB;

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const dotX = useSpring(cursorX, DOT_SPRING);
  const dotY = useSpring(cursorY, DOT_SPRING);
  const outlineX = useSpring(cursorX, OUTLINE_SPRING);
  const outlineY = useSpring(cursorY, OUTLINE_SPRING);

  useEffect(() => {
    // Em telas de toque não há cursor para substituir
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      setIsHovering(!!target?.closest("a, button"));
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  // O scale é animado pelo próprio framer-motion, junto com x/y, para que o
  // transform calculado a cada quadro não apague o estado de hover.
  return (
    <>
      <m.div
        className="cursor-dot hidden md:block"
        data-light={isLight || undefined}
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: isHovering ? 0 : 1 }}
        transition={HOVER_TRANSITION}
      />
      <m.div
        className="cursor-outline hidden md:block"
        data-light={isLight || undefined}
        style={{ x: outlineX, y: outlineY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0.2 : 1,
          backgroundColor: `rgba(${rgb}, ${isHovering ? 1 : 0})`,
        }}
        transition={HOVER_TRANSITION}
      />
    </>
  );
}
