import { Suspense } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { EASE_IN_OUT } from "@/lib/motion";
import { scrollToTop } from "@/lib/smooth-scroll";

/** Segundos para a cortina cobrir a página que sai e para descobrir a que entra. */
const COVER_S = 0.5;
const REVEAL_S = 0.65;

/**
 * Vira `true` quando a primeira página termina de sair. No primeiro carregamento
 * não há página saindo, então não há cortina para abrir. (`initial={false}` no
 * AnimatePresence não serve: cancelaria também a entrada de tudo dentro da página.)
 */
let hasNavigated = false;

function handleExitComplete() {
  hasNavigated = true;
  scrollToTop();
}

/**
 * Troca de página com uma cortina azul: ela sobe cobrindo a página atual,
 * a rolagem volta ao topo por trás dela, e a cortina continua subindo para
 * revelar a página nova. Só anima `transform` (scaleY), então roda na GPU.
 *
 * Com "reduzir movimento" a cortina não aparece: as páginas só trocam com um fade curto.
 */
export default function PageTransition() {
  const { pathname } = useLocation();
  // Guarda a página que está saindo enquanto ela anima, em vez de trocar na hora
  const outlet = useOutlet();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
      <m.div
        key={pathname}
        // Só opacidade aqui: um transform neste elemento quebraria o fundo `fixed` da home
        initial={reduceMotion && hasNavigated ? { opacity: 0 } : false}
        animate={{ opacity: 1, transition: { duration: 0.2 } }}
        exit={reduceMotion ? { opacity: 0, transition: { duration: 0.15 } } : undefined}
        className="flex-1 flex flex-col"
      >
        <Suspense fallback={null}>{outlet}</Suspense>

        {!reduceMotion && (
          <>
            {/* Cobre a página que sai, crescendo de baixo para cima */}
            <m.div
              aria-hidden
              className="page-curtain"
              style={{ originY: 1 }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 0 }}
              exit={{ scaleY: 1, transition: { duration: COVER_S, ease: EASE_IN_OUT } }}
            />
            {/* Revela a página que entra, encolhendo para cima */}
            <m.div
              aria-hidden
              className="page-curtain"
              style={{ originY: 0 }}
              initial={{ scaleY: hasNavigated ? 1 : 0 }}
              animate={{ scaleY: 0, transition: { duration: REVEAL_S, ease: EASE_IN_OUT, delay: 0.08 } }}
            />
          </>
        )}
      </m.div>
    </AnimatePresence>
  );
}
