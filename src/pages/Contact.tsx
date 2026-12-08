import type React from "react";
import { lazy, Suspense, useEffect } from "react";
import { m } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { useLanguage } from "@/context/LanguageContext";
import { fadeUpItem, staggerContainer } from "@/lib/motion";
import { CONTACT_EMAIL, GITHUB_USERNAME, SOCIAL_LINKS } from "@/lib/site";
import { usePageTitle } from "@/lib/use-page-title";
import { useGitHubContributions } from "@/lib/github-contributions";
import type { ContributionSkylineLabels } from "@/components/ui/contribution-skyline";

// O gráfico é o maior componente do site: só é baixado quando esta página abre
const ContributionSkyline = lazy(() => import("@/components/ui/contribution-skyline"));

const SKYLINE_LABEL_KEYS = [
  "inLastYear",
  "noActivityPrefix",
  "onDatePreposition",
  "yearTotal",
  "busiestDay",
  "longestStreak",
  "currentStreak",
  "dayUnit",
  "daysUnit",
  "chartViewGroup",
  "view2d",
  "view3d",
  "hint2d",
  "hint3d",
  "less",
  "more",
  "highlightLevel",
] as const;

/** Textos do gráfico no idioma atual, vindos de `contact.skyline` na LanguageContext. */
function skylineLabels(t: (key: string) => string): ContributionSkylineLabels {
  const text = (key: string) => t(`contact.skyline.${key}`);
  const labels = Object.fromEntries(SKYLINE_LABEL_KEYS.map((key) => [key, text(key)])) as Omit<
    ContributionSkylineLabels,
    "levels"
  >;
  return { ...labels, levels: [text("level1"), text("level2"), text("level3"), text("level4")] };
}

const containerVariants = staggerContainer(0.08);
const itemVariants = fadeUpItem();
const COPIED_FEEDBACK_MS = 2500;
const CONTACT_SOCIALS = [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github, SOCIAL_LINKS.instagram];

export default function Contact() {
  const { t, language } = useLanguage();
  const { data: contributions, isPending: contributionsLoading } =
    useGitHubContributions(GITHUB_USERNAME);

  usePageTitle(t("contact.pageTitle"));

  // Se a cópia falhar (sem permissão ou contexto inseguro), o botão não mostra "copiado"
  const copyEmail = useMutation({
    mutationFn: () => navigator.clipboard.writeText(CONTACT_EMAIL),
  });
  const { isSuccess: copied, reset: resetCopy } = copyEmail;

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(resetCopy, COPIED_FEEDBACK_MS);
    return () => clearTimeout(timer);
  }, [copied, resetCopy]);

  return (
    <div className="flex-1 flex flex-col justify-center items-center px-4 sm:px-6 md:px-12 lg:px-20 pt-28 md:pt-20 pb-4 md:pb-6 text-center">
      <m.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-[780px] w-full mx-auto flex flex-col items-center transform-gpu"
      >
        {/* Status de Disponibilidade */}
        <m.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold mb-2 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{t("contact.status")}</span>
        </m.div>

        <m.h1
          variants={itemVariants}
          className="text-3xl sm:text-4xl md:text-5xl font-black mb-1.5 tracking-tighter text-[var(--foreground)]"
        >
          {t("contact.title")}
        </m.h1>

        <m.p
          variants={itemVariants}
          className="text-xs sm:text-sm md:text-[15px] font-light mb-3 opacity-80 max-w-xl px-2 leading-snug"
        >
          {t("contact.description")}
        </m.p>

        {/* E-mail de Destaque + Ações de Copiar e Currículo */}
        <m.div
          variants={itemVariants}
          className="w-full flex flex-col items-center gap-2 mb-3.5"
        >
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-lg sm:text-2xl md:text-3xl font-bold border-b-2 border-[var(--primary)] pb-0.5 hover:text-[var(--primary)] hover:border-transparent transition-all break-all max-w-full px-2"
          >
            {CONTACT_EMAIL}
          </a>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => copyEmail.mutate()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[rgba(27,27,27,0.15)] text-xs font-semibold hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all cursor-pointer bg-white/60 shadow-sm"
            >
              <span>{copied ? t("contact.copiedEmailBtn") : t("contact.copyEmailBtn")}</span>
            </button>
            <a
              href="/curriculo-kayque-alberto.pdf"
              download={t("contact.cvFileName")}
              className="group inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[var(--primary)] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#0057FF]/25 hover:shadow-lg hover:shadow-[#0057FF]/40 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <span>{t("contact.downloadCvBtn")}</span>
            </a>
          </div>
        </m.div>

        {/* Redes Profissionais Limpas */}
        <m.div
          variants={itemVariants}
          className="flex flex-wrap justify-center items-center gap-6 md:gap-8 text-xs font-bold tracking-widest uppercase border-t border-[rgba(27,27,27,0.12)] pt-3 w-full max-w-md"
        >
          {CONTACT_SOCIALS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--primary)] transition-colors"
            >
              {label}
            </a>
          ))}
        </m.div>

        {/* Atividade no GitHub (Contribution Skyline) */}
        <m.div
          variants={itemVariants}
          className="w-full mt-3.5 md:mt-4 text-left"
          style={
            {
              "--color-background": "#ffffff",
              "--color-foreground": "#1b1b1b",
              "--color-border": "rgba(27, 27, 27, 0.12)",
              "--color-muted-foreground": "#6b6b6b",
            } as React.CSSProperties
          }
        >
          <div className="mb-1.5 flex items-center justify-between gap-4 px-1">
            <span className="text-[11px] font-bold tracking-widest uppercase text-[var(--foreground)]/60">
              {t("contact.githubActivity")}
            </span>
            <a
              href={SOCIAL_LINKS.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-semibold text-[var(--foreground)]/65 hover:text-[var(--primary)] transition-colors"
            >
              @{GITHUB_USERNAME} ↗
            </a>
          </div>
          {/* Reserva a altura do gráfico enquanto ele e os dados carregam, para a página não pular */}
          <div className="min-h-[406px] sm:min-h-[303px]">
            {/* Sem dados reais o gráfico não aparece: ele inventaria um ano de exemplo */}
            {contributions ? (
              <Suspense fallback={null}>
                <ContributionSkyline
                  data={contributions}
                  defaultView="3d"
                  palette="github"
                  compact
                  maxHeight={185}
                  locale={language === "pt" ? "pt-BR" : "en-US"}
                  unit={t("contact.skyline.unit")}
                  unitPlural={t("contact.skyline.unitPlural")}
                  labels={skylineLabels(t)}
                  className="shadow-sm"
                />
              </Suspense>
            ) : (
              !contributionsLoading && (
                <p className="flex min-h-[inherit] flex-col items-center justify-center gap-2 rounded-xl border border-[rgba(27,27,27,0.12)] bg-white px-4 text-center text-sm text-[#6b6b6b] shadow-sm">
                  <span>{t("contact.githubUnavailable")}</span>
                  <a
                    href={SOCIAL_LINKS.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--primary)] underline underline-offset-4"
                  >
                    {t("contact.githubUnavailableLink")}
                  </a>
                </p>
              )
            )}
          </div>
        </m.div>
      </m.div>
    </div>
  );
}
