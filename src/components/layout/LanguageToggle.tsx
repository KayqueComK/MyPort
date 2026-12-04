import { useLanguage, type Language } from "@/context/LanguageContext";

const OPTIONS: { lang: Language; label: string; ariaKey: string }[] = [
  { lang: "pt", label: "PT", ariaKey: "header.switchToPt" },
  { lang: "en", label: "EN", ariaKey: "header.switchToEn" },
];

const STYLES = {
  /** Sobre o fundo escuro do topo da página. */
  dark: {
    wrapper: "bg-black/30 backdrop-blur-md border-white/15 shadow-sm",
    separator: "text-white/30",
    active: "text-white font-extrabold underline underline-offset-4 decoration-[var(--primary)]",
    inactive: "text-white/40 hover:text-white/80",
  },
  /** Dentro do menu aberto, sobre o fundo claro. */
  light: {
    wrapper: "bg-neutral-200/60 border-[rgba(27,27,27,0.1)]",
    separator: "opacity-30",
    active: "text-[var(--primary)] font-extrabold underline underline-offset-4",
    inactive: "text-[var(--foreground)] opacity-50 hover:opacity-100",
  },
};

/** Seletor PT | EN. */
export default function LanguageToggle({ variant }: { variant: keyof typeof STYLES }) {
  const { language, setLanguage, t } = useLanguage();
  const styles = STYLES[variant];

  return (
    <div
      className={`flex items-center text-xs font-bold tracking-widest border rounded-full px-3 py-1.5 gap-2 ${styles.wrapper}`}
    >
      {OPTIONS.map(({ lang, label, ariaKey }, i) => (
        <span key={lang} className="contents">
          {i > 0 && <span className={`text-[10px] ${styles.separator}`}>|</span>}
          <button
            type="button"
            onClick={() => setLanguage(lang)}
            className={`transition-colors cursor-pointer ${
              language === lang ? styles.active : styles.inactive
            }`}
            aria-label={t(ariaKey)}
            aria-pressed={language === lang}
          >
            {label}
          </button>
        </span>
      ))}
    </div>
  );
}
