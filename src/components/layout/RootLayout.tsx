import { useEffect } from "react";
import { LazyMotion, MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { LanguageProvider } from "@/context/LanguageContext";
import { preloadPages } from "@/page-imports";
import { startSmoothScroll } from "@/lib/smooth-scroll";
import Header from "./Header";
import Vignette from "./Vignette";
import CustomCursor from "./CustomCursor";
import SplashScreen from "./SplashScreen";
import LanguageScramble from "./LanguageScramble";
import PageTransition from "./PageTransition";

// LazyMotion + `m.*` carrega só as funções de animação usadas no site, em vez
// do framer-motion completo, e as baixa depois do JavaScript inicial
const loadMotionFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

/** Estrutura comum a todas as páginas. */
export default function RootLayout() {
  useEffect(() => startSmoothScroll(), []);

  // Com o navegador ocioso, já baixa as outras páginas para a transição não travar
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(preloadPages);
    return () => cancel(id);
  }, []);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      {/* "user": segue o "reduzir movimento" do sistema; movimentos viram trocas instantâneas */}
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <SplashScreen />
          <LanguageScramble />
          <Vignette />
          <CustomCursor />
          <Header />
          <main className="flex-1 flex flex-col relative z-10">
            <PageTransition />
          </main>
          <Analytics />
          <SpeedInsights />
        </LanguageProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
