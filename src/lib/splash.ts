const SPLASH_KEY = "kiq-splash-shown";

/** Tempo que a splash fica visível antes de começar a sumir (ms). */
export const SPLASH_VISIBLE_MS = 2500;
/** Quando o conteúdo da home pode começar a animar, contado do início da splash (ms). */
const CONTENT_DELAY_MS = 2800;

let decided = false;
let startedAt: number | null = null;

/**
 * Decide, uma única vez por carregamento da página, se a splash aparece nesta
 * sessão. Pode ser chamada por qualquer componente, em qualquer ordem: a
 * primeira chamada lê e grava o sessionStorage, as seguintes reutilizam a decisão.
 */
export function isSplashActive(): boolean {
  if (!decided) {
    decided = true;
    if (!sessionStorage.getItem(SPLASH_KEY)) {
      sessionStorage.setItem(SPLASH_KEY, "1");
      startedAt = performance.now();
    }
  }
  return startedAt !== null;
}

/** Segundos que o conteúdo deve esperar para não animar por trás da splash. */
export function contentDelayAfterSplash(): number {
  if (!isSplashActive() || startedAt === null) return 0;
  const remaining = CONTENT_DELAY_MS - (performance.now() - startedAt);
  return Math.max(0, remaining) / 1000;
}
