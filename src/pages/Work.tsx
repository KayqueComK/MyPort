import { useRef, useState } from "react";
import { m, AnimatePresence, type Variants } from "framer-motion";
import { Link } from "react-router-dom";
import "./work.css";
import { usePageTitle } from "@/lib/use-page-title";
import { useMediaQuery } from "@/lib/use-media-query";
import { useLanguage } from "@/context/LanguageContext";
import { Flash, ArrowRight2, ArrowUp2, ArrowDown2 } from "iconsax-react";
import { projects, localizeProject } from "@/data/projects";
import { fadeUpItem, staggerContainer } from "@/lib/motion";
import {
  ProjectImage,
  ProblemBox,
  TagList,
  DemoCredentials,
  ActionButtons,
} from "@/components/work/ProjectParts";
import RevealText from "@/components/ui/RevealText";
import CursorPreview from "@/components/work/CursorPreview";

/* ── Variantes do Framer Motion ── */
const containerVariants = staggerContainer(0.05, 0.05);
const itemVariants = fadeUpItem(20, 0.35);

const descriptionVariants: Variants = {
  ...fadeUpItem(10, 0.25),
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.15 },
  },
};

export default function Work() {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [expandedMobileIndex, setExpandedMobileIndex] = useState<number | null>(0);
  // Mesmo ponto de troca do `lg:` usado nas classes e no work.css
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  usePageTitle(t("work.pageTitle"));

  const activeProject = localizeProject(projects[selectedIndex], t);
  const listRef = useRef<HTMLUListElement>(null);

  const toggleMobileExpand = (index: number) => {
    setExpandedMobileIndex((prev) => (prev === index ? null : index));
    setSelectedIndex(index);
  };

  return (
    <div className="work-page">
      {/* ── Painel direito: lista de projetos ── */}
      <m.div
        className="work-right-panel"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <m.div variants={itemVariants} className="work-header">
          <h1 className="work-title">
            <RevealText text={t("work.title")} />
          </h1>
          <span className="work-count">{projects.length}</span>
        </m.div>

        <ul ref={listRef} className="work-list">
          {projects.map((rawProject, i) => {
            const project = localizeProject(rawProject, t);
            const isSelected = selectedIndex === i;
            const isMobileExpanded = expandedMobileIndex === i;
            const panelId = `project-panel-${project.id}`;

            return (
              <m.li
                key={project.id}
                variants={itemVariants}
                className="border-b border-[rgba(27,27,27,0.12)]"
              >
                <h2 className="m-0">
                  <button
                    type="button"
                    className={`work-list-item ${isSelected ? "is-active" : ""}`}
                    // No desktop o botão só escolhe o projeto do card ao lado; no celular ele abre os detalhes abaixo
                    aria-current={isDesktop && isSelected ? "true" : undefined}
                    aria-expanded={isDesktop ? undefined : isMobileExpanded}
                    aria-controls={isDesktop ? undefined : panelId}
                    onMouseEnter={() => setSelectedIndex(i)}
                    onFocus={() => setSelectedIndex(i)}
                    onClick={() => toggleMobileExpand(i)}
                  >
                    <span className="work-list-item-left">
                      <span className="work-list-arrow text-primary" aria-hidden>
                        <ArrowRight2 color="currentColor" size="18" variant="Bold" />
                      </span>
                      <span className="work-list-name flex items-center gap-2">
                        {project.title}
                        {project.featured && (
                          <span className="lg:hidden inline-flex items-center gap-1 text-[9px] px-2 py-0.5 rounded-full bg-primary text-white font-bold uppercase tracking-wider">
                            <Flash color="currentColor" size="10" variant="Bold" className="text-white" aria-hidden />
                            <span>{t("work.featuredBadge")}</span>
                          </span>
                        )}
                      </span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="work-list-category">{project.category}</span>
                      <span
                        className="lg:hidden flex items-center justify-center w-6 h-6 rounded-full bg-neutral-200/50 text-[var(--foreground)] ml-1"
                        aria-hidden
                      >
                        {isMobileExpanded ? (
                          <ArrowUp2 color="currentColor" size="13" variant="Bold" />
                        ) : (
                          <ArrowDown2 color="currentColor" size="13" variant="Bold" />
                        )}
                      </span>
                    </span>
                  </button>
                </h2>

                {/* Detalhes expansíveis (celular) */}
                <AnimatePresence>
                  {isMobileExpanded && (
                    <m.div
                      id={panelId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="lg:hidden pb-5 pt-2 px-3.5 space-y-3.5 overflow-hidden text-sm rounded-2xl bg-white/70 border border-primary/12 my-2"
                    >
                      <ProjectImage project={project} compact />
                      <ProblemBox project={project} compact />
                      <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
                        {project.description}
                      </p>
                      <TagList project={project} compact />
                      <DemoCredentials project={project} compact />
                      <ActionButtons project={project} compact />
                    </m.div>
                  )}
                </AnimatePresence>
              </m.li>
            );
          })}
        </ul>

        {/* Chamada para contato e rodapé */}
        <m.div
          variants={itemVariants}
          className="mt-12 pt-8 border-t border-[rgba(27,27,27,0.1)] flex flex-col items-center gap-4"
        >
          <p className="text-sm font-medium opacity-70 text-center">{t("work.ctaQuestion")}</p>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-primary text-white text-base md:text-lg font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span>{t("work.contactBtn")}</span>
            <span
              className="group-hover:translate-x-1.5 transition-transform duration-300"
              aria-hidden
            >
              →
            </span>
          </Link>
          <p className="work-footer mt-4">
            {t("work.footerCredits")} © {new Date().getFullYear()}
          </p>
        </m.div>
      </m.div>
      {/* ── Painel esquerdo: descrição (desktop) ──
          Vem depois da lista no HTML para o <h1> ser o primeiro título; o CSS o põe na coluna da esquerda */}
      <div className="work-left-panel">
        <AnimatePresence mode="wait">
          <m.div
            key={activeProject.id}
            variants={descriptionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="work-description-card"
          >
            {/* Topo do card: categoria e selo */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-bold tracking-widest uppercase text-primary bg-blue-50/80 px-3 py-1 rounded-full border border-blue-200/50">
                {activeProject.category}
              </span>
              {activeProject.featured && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-blue-600 to-primary text-white rounded-full shadow-sm shadow-blue-500/30">
                  <Flash color="currentColor" size="12" variant="Bold" className="text-white" aria-hidden />
                  <span>{t("work.featuredBadge")}</span>
                </span>
              )}
            </div>

            <ProjectImage project={activeProject} />

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--foreground)]">
              {activeProject.title}
            </h2>

            <ProblemBox project={activeProject} />

            <p className="text-xs sm:text-sm leading-relaxed opacity-80 text-[var(--foreground)]">
              {activeProject.description}
            </p>

            <TagList project={activeProject} />
            <DemoCredentials project={activeProject} />
            <ActionButtons project={activeProject} />
          </m.div>
        </AnimatePresence>
      </div>

      <CursorPreview listRef={listRef} projects={projects} activeId={activeProject.id} />
    </div>
  );
}
