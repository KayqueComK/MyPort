import { usePageTitle } from "@/lib/use-page-title";
import { Link } from "react-router-dom";
import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { EASE_OUT_EXPO, fadeUpItem, revealOnScroll, staggerContainer } from "@/lib/motion";
import RevealText from "@/components/ui/RevealText";

const containerVariants = staggerContainer(0.08);
const itemVariants = fadeUpItem();
// Blocos abaixo da dobra: sobem um pouco mais e assentam devagar, conforme a rolagem
const scrollItemVariants = fadeUpItem(32, 0.9, EASE_OUT_EXPO);
// Grupo de habilidades: as etiquetas entram em sequência rápida
const chipGroupVariants = staggerContainer(0.035, 0.1);
const chipVariants = fadeUpItem(12, 0.5, EASE_OUT_EXPO);

export default function About() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  usePageTitle(t("about.pageTitle"));

  // Parallax da moldura: ao rolar, ela desce mais devagar que o título e dá profundidade
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const frameY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);

  const skillGroups = [
    {
      title: t("about.skillsCat1"),
      skills: ["Node.js", t("about.skillRestApis"), "SQL Server", "MySQL"],
    },
    { title: t("about.skillsCat2"), skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "WebGL"] },
    { title: t("about.skillsCat3"), skills: ["Git", "GitHub", "Figma"] },
  ];

  return (
    <div className="flex-1 flex flex-col pt-24 md:pt-32 px-4 sm:px-6 md:px-20 lg:px-40 pb-12 md:pb-20">
      <m.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl w-full mx-auto transform-gpu"
      >
        <m.div
          ref={heroRef}
          variants={itemVariants}
          className="flex flex-row items-center justify-between gap-3 sm:gap-8 mb-12 md:mb-20"
        >
          <h1 className="text-3xl sm:text-6xl md:text-8xl font-black tracking-tighter">
            <RevealText text={t("about.title")} />
          </h1>
          {/* Moldura do MS Paint com a foto dentro da tela */}
          <m.div
            style={{ y: frameY }}
            className="relative w-32 sm:w-56 md:w-72 aspect-[415/601] flex-shrink-0 filter drop-shadow-2xl"
          >
            {/* Foto de Perfil (camada inferior - z-10) */}
            <div
              className="absolute overflow-hidden z-10 bg-neutral-900"
              style={{
                left: "29.2%",
                top: "14.5%",
                width: "59.5%",
                height: "56.8%",
              }}
            >
              <img
                src="/profile.webp"
                alt="Kayque Alberto"
                width={560}
                height={747}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Moldura do MS Paint (camada superior - z-30) sobreposta */}
            <img
              src="/moldura-paint.webp"
              alt=""
              width={415}
              height={601}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 z-30 h-full w-full object-contain pointer-events-none"
            />
          </m.div>
        </m.div>

        <m.p variants={itemVariants} className="text-lg sm:text-xl md:text-2xl leading-relaxed font-light mb-6 md:mb-8 text-[var(--foreground)]">
          {t("about.greeting")} <strong className="font-semibold text-primary">{t("about.nameHighlight")}</strong>{t("about.introRest")}
        </m.p>

        <div className="text-base sm:text-lg md:text-xl leading-relaxed font-light mb-8 md:mb-12 opacity-85 space-y-4">
          {/* Cada parágrafo aparece quando chega na tela */}
          {(["p1", "p2", "p3"] as const).map((key) => (
            <m.p key={key} {...revealOnScroll} variants={scrollItemVariants}>
              {t(`about.${key}`)}
            </m.p>
          ))}
          <m.p
            {...revealOnScroll}
            variants={scrollItemVariants}
            className="opacity-90 pt-3 border-t border-[rgba(27,27,27,0.1)]"
          >
            {t("about.p4")}
          </m.p>
        </div>

        {/* ── Habilidades Agrupadas ── */}
        <m.div {...revealOnScroll} variants={scrollItemVariants} className="flex flex-col gap-6 mb-12 md:mb-16">
          <h2 className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[var(--foreground)] opacity-60">
            {t("about.skillsTitle")}
          </h2>

          <div className="space-y-6">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                  {group.title}
                </h3>
                <m.ul {...revealOnScroll} variants={chipGroupVariants} className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <m.li
                      key={skill}
                      variants={chipVariants}
                      className="px-4 py-2 border border-[rgba(27,27,27,0.15)] bg-white/60 rounded-full text-xs sm:text-sm font-medium tracking-wide hover:border-primary hover:text-primary transition-colors cursor-default"
                    >
                      {skill}
                    </m.li>
                  ))}
                </m.ul>
              </div>
            ))}
          </div>
        </m.div>

        {/* ── CTA Final ── */}
        <m.div {...revealOnScroll} variants={scrollItemVariants} className="pt-8 border-t border-[rgba(27,27,27,0.1)] flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-medium opacity-70">
            {t("about.ctaQuestion")}
          </p>
          <div className="flex items-center gap-3">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-white text-sm font-semibold shadow-md hover:bg-primary-hover transition-colors"
            >
              <span>{t("about.ctaProjects")}</span>
              <span aria-hidden>→</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[rgba(27,27,27,0.2)] text-[var(--foreground)] text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
            >
              <span>{t("about.ctaContact")}</span>
            </Link>
          </div>
        </m.div>
      </m.div>
    </div>
  );
}
