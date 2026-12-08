import { lazy, Suspense, useEffect, useState } from "react";
import { m } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { contentDelayAfterSplash } from "@/lib/splash";
import { fadeUpItem, staggerContainer } from "@/lib/motion";
import RevealText from "@/components/ui/RevealText";

// Fundo WebGL carregado sob demanda para não bloquear a renderização inicial
const Balatro = lazy(() => import("@/components/canvas/Balatro"));

const itemVariants = fadeUpItem(60, 0.6, [0.76, 0, 0.24, 1]);

export default function Home() {
  const { t } = useLanguage();
  // null = ainda não sabemos se a splash está na tela; o conteúdo espera escondido
  const [splashDelay, setSplashDelay] = useState<number | null>(null);

  useEffect(() => {
    setSplashDelay(contentDelayAfterSplash());
  }, []);

  const containerVariants = staggerContainer(0.12, splashDelay ?? 0);

  return (
    <>
      {/* Fundo azul sólido aparece na hora; o shader entra por cima quando carrega */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-primary">
        <Suspense fallback={null}>
          <Balatro
            isRotate
            mouseInteraction={false}
            spinSpeed={1.5}
            spinRotation={-0.5}
            pixelFilter={0}
            color1="#0057FF"
            color2="#0057FF"
            color3="#1d1d1cff"
          />
        </Suspense>
      </div>
      <div className="flex-1 flex flex-col justify-center items-center pt-20 md:pt-24 pb-6 md:pb-8 px-4 sm:px-6 md:px-12 lg:px-20 pointer-events-none relative z-10 text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
        <m.div
          variants={containerVariants}
          initial="hidden"
          animate={splashDelay === null ? "hidden" : "visible"}
          className="max-w-5xl w-full text-center flex flex-col items-center"
        >
          <div className="flex flex-col gap-1.5 md:gap-2.5 mb-4 md:mb-6 pointer-events-auto items-center">
            <m.p variants={itemVariants} className="text-sm sm:text-base md:text-xl lg:text-2xl font-bold tracking-tight text-white font-lulo">
              {t("home.greeting")}
            </m.p>
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-6xl font-bold tracking-tight text-white font-lulo leading-tight">
              <RevealText text="Kayque Alberto" stagger={0.1} />
            </h1>
            <m.p variants={itemVariants} className="flex flex-wrap justify-center items-baseline gap-x-2.5 gap-y-1.5 text-sm sm:text-base md:text-xl lg:text-2xl font-bold tracking-tight mt-1 md:mt-2 text-white font-lulo leading-snug">
              <span>{t("home.welcome")}</span>
              <Link
                to="/work"
                className="text-2xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-6xl font-bold text-white underline decoration-[3px] md:decoration-4 underline-offset-4 md:underline-offset-8 decoration-[#2787F5] hover:text-white/80 transition-opacity inline-block"
              >
                {t("home.portfolio")}
              </Link>
            </m.p>
          </div>

          <div className="flex flex-col gap-1 mb-5 md:mb-6 pointer-events-auto text-sm sm:text-base md:text-lg font-bold text-white/95 items-center px-2">
            <m.p variants={itemVariants}>
              {t("home.role")}
            </m.p>
            <m.p variants={itemVariants} className="text-xs sm:text-sm md:text-base font-normal text-white/80 max-w-xl leading-snug">
              {t("home.subtitle")}
            </m.p>
          </div>

          <div className="flex flex-col gap-2 md:gap-2.5 pointer-events-auto items-center">
            <m.div variants={itemVariants}>
              <Link to="/work" className="group inline-flex items-center gap-2 text-sm sm:text-base font-medium text-white hover:opacity-80 transition-opacity">
                <span className="group-hover:translate-x-2 transition-transform" aria-hidden>→</span> {t("home.viewProjects")}
              </Link>
            </m.div>
            <m.div variants={itemVariants}>
              <Link to="/about" className="group inline-flex items-center gap-2 text-sm sm:text-base font-medium text-white hover:opacity-80 transition-opacity">
                <span className="group-hover:translate-x-2 transition-transform" aria-hidden>→</span> {t("home.aboutMe")}
              </Link>
            </m.div>
            <m.div variants={itemVariants} className="mt-1.5">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white text-primary text-sm sm:text-base font-semibold shadow-xl shadow-black/20 hover:shadow-2xl hover:bg-white/95 hover:scale-105 active:scale-95 transition-all duration-300 drop-shadow-none"
              >
                <span>{t("home.contactMe")}</span>
                <span className="group-hover:translate-x-1.5 transition-transform duration-300" aria-hidden>→</span>
              </Link>
            </m.div>
          </div>
        </m.div>
      </div>
    </>
  );
}
