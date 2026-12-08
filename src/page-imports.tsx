import { lazy, type ComponentType } from "react";

type PageModule = { default: ComponentType };

/**
 * Página carregada sob demanda que pode ser baixada antes da hora.
 *
 * Depois de `preload()`, ela renderiza direto, sem passar pelo `Suspense`. O
 * `React.lazy` suspende sempre na primeira renderização, mesmo com o arquivo
 * já baixado, e essa suspensão trava a cortina da troca de página.
 */
function preloadablePage(load: () => Promise<PageModule>) {
  let loaded: PageModule | null = null;
  const preload = () => load().then((mod) => (loaded = mod));
  const LazyPage = lazy(preload);

  function Page() {
    const Loaded = loaded?.default;
    return Loaded ? <Loaded /> : <LazyPage />;
  }

  return { Page, preload };
}

// Cada página vira um arquivo JS próprio, baixado só quando a rota é aberta
export const pages = {
  home: preloadablePage(() => import("@/pages/Home")),
  work: preloadablePage(() => import("@/pages/Work")),
  about: preloadablePage(() => import("@/pages/About")),
  contact: preloadablePage(() => import("@/pages/Contact")),
  notFound: preloadablePage(() => import("@/pages/NotFound")),
};

/** Baixa as outras páginas com o navegador ocioso, para a troca de página não esperar o arquivo. */
export function preloadPages() {
  for (const page of Object.values(pages)) page.preload();
}
