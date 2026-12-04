import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import { LazyMotion } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { LanguageProvider } from "@/context/LanguageContext";
import Header from "./Header";
import NoiseOverlay from "./NoiseOverlay";
import CustomCursor from "./CustomCursor";
import SplashScreen from "./SplashScreen";
import LanguageScramble from "./LanguageScramble";

// LazyMotion + `m.*` carrega só as funções de animação usadas no site, em vez
// do framer-motion completo, e as baixa depois do JavaScript inicial
const loadMotionFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

/** Estrutura comum a todas as páginas. */
export default function RootLayout() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <LanguageProvider>
        <SplashScreen />
        <LanguageScramble />
        <NoiseOverlay />
        <CustomCursor />
        <Header />
        <main className="flex-1 flex flex-col relative z-10">
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </main>
        <ScrollRestoration />
        <Analytics />
        <SpeedInsights />
      </LanguageProvider>
    </LazyMotion>
  );
}
