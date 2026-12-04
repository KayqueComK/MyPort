import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { usePageTitle } from "@/lib/use-page-title";

export default function NotFound() {
  const { t } = useLanguage();
  usePageTitle(t("notFound.pageTitle"));

  return (
    <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 md:px-20 lg:px-40 pt-24 pb-12">
      <div className="max-w-4xl w-full mx-auto">
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter mb-6">
          {t("notFound.title")}
        </h1>
        <p className="text-lg sm:text-xl font-light opacity-85 mb-10">{t("notFound.description")}</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--primary)] text-white text-sm font-semibold shadow-md hover:bg-[#0047d4] transition-colors"
        >
          {t("notFound.backHome")}
        </Link>
      </div>
    </div>
  );
}
