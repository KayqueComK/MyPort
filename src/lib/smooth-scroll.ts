import type Lenis from "lenis";

let lenis: Lenis | null = null;

/**
 * Liga a rolagem com inércia (Lenis) só onde ela ajuda: mouse ou trackpad, e
 * sem "reduzir movimento". No toque o celular já rola suave sozinho.
 * Devolve a função que desliga.
 */
export function startSmoothScroll(): () => void {
  const wantsSmooth =
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!wantsSmooth) return () => {};

  let cancelled = false;
  // Baixado depois do JavaScript inicial: a página não espera pela rolagem suave
  import("lenis").then(({ default: LenisClass }) => {
    if (cancelled) return;
    lenis = new LenisClass({ lerp: 0.1, autoRaf: true, anchors: true });
  });

  return () => {
    cancelled = true;
    lenis?.destroy();
    lenis = null;
  };
}

/** Volta ao topo na hora, inclusive com o Lenis ligado (usado na troca de página). */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}
