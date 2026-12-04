import { useEffect } from "react";

/** Define o título da aba no idioma atual. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
