import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: { globals: globals.browser },
    rules: {
      "react-hooks/set-state-in-effect": "off",
    },
  },
  {
    // Arquivos que precisam exportar algo além de componentes (rotas, hook do
    // idioma, utilitários do gráfico). A regra só afeta o recarregamento em dev.
    files: ["src/router.tsx", "src/context/LanguageContext.tsx", "src/components/ui/contribution-skyline.tsx"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
]);
