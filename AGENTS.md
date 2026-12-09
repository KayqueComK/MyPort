# Stack (não troque sem perguntar)

- **Frontend:** React + Vite, em TypeScript, com Tailwind v4 via `@tailwindcss/vite`.
- **Rotas:** `react-router-dom` (`src/router.tsx`; cada página em `src/pages/` é carregada sob demanda).
- **Dados:** `@tanstack/react-query` (`useQuery` para ler, `useMutation` para gravar).
- **Entrega:** Git, GitHub e Vercel (`vercel.json` redireciona todas as rotas para o `index.html`).
- **Não usar:** Redux, bibliotecas de componentes prontos, axios ou backend próprio.

# Convenções

- Animações com framer-motion usam `m.*` (o site roda dentro de `LazyMotion` com `domAnimation`); `motion.*` quebra no modo `strict`.
- Textos visíveis ficam em `src/context/LanguageContext.tsx`, sempre em PT e EN.
- Imagens novas em `public/` vão em WebP, já no tamanho em que aparecem, com `width` e `height` no `<img>`.
- Metadados de compartilhamento (Open Graph, JSON-LD) ficam no `index.html`; `sitemap.xml` e `robots.txt` em `public/`.
