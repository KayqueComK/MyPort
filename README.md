# 🚀 MyPort — Meu Portfólio Pessoal

Portfólio web de **Kayque Alberto**, desenvolvedor web. Apresenta minha trajetória, habilidades, projetos em destaque e um canal direto de contato.

🌐 **Site ao vivo:** [https://meuportifolio-flax-three.vercel.app/](https://meuportifolio-flax-three.vercel.app/)

---

## 📌 Sobre o Projeto

Design moderno, responsivo e interativo, com foco em performance, acessibilidade e animações suaves.

### ✨ Destaques

- 🌍 **Bilíngue (PT/EN)** com troca de idioma em tempo real.
- 🎨 **Fundo animado com shaders WebGL** (OGL), que respeita `prefers-reduced-motion` e pausa quando a aba fica oculta.
- ♿ **Acessível:** lista de projetos navegável por teclado, com `aria-expanded` e foco visível.
- ⚡ **Leve em qualquer aparelho:** cada página é baixada só quando aberta, imagens em WebP no tamanho de exibição e fontes servidas pelo próprio site.
- 🔎 **SEO:** metadados Open Graph/Twitter, `sitemap.xml`, `robots.txt` e dados estruturados (JSON-LD).
- 📊 **Vercel Analytics e Speed Insights.**

---

## 🛠️ Tecnologias Utilizadas

- **Base:** [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Rotas:** [React Router](https://reactrouter.com/)
- **Dados:** [TanStack Query](https://tanstack.com/query)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Animações:** [Framer Motion](https://www.framer.com/motion/)
- **Gráficos (WebGL):** [OGL](https://github.com/oframe/ogl)
- **Hospedagem & Analytics:** [Vercel](https://vercel.com/)

---

## 🗂️ Estrutura

```
index.html            # Metadados de SEO e compartilhamento
public/               # Imagens, fontes, currículo, sitemap e robots
src/
├── main.tsx          # Entrada: React Query + roteador
├── router.tsx        # Rotas (home, work, about, contact, 404)
├── pages/            # Uma página por rota
├── components/
│   ├── canvas/       # Fundo WebGL (Balatro)
│   ├── layout/       # Estrutura comum, header, cursor, splash etc.
│   ├── ui/           # Gráfico de contribuições do GitHub
│   └── work/         # Partes da página de projetos
├── context/          # Idioma (PT/EN) e traduções
├── data/             # Dados dos projetos
└── lib/              # Constantes do site, animações e consultas de dados
```

---

## 💻 Como Rodar Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/KayqueComK/MyPort.git
   cd MyPort
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. Abra [http://localhost:5173](http://localhost:5173) no navegador.

### Scripts

| Comando           | Descrição                                  |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Servidor de desenvolvimento                |
| `npm run build`   | Checa os tipos e gera o build em `dist/`   |
| `npm run preview` | Serve o build de produção localmente       |
| `npm run lint`    | Verifica o código com ESLint               |

---

## 📬 Meios de Contato

Vamos conversar ou trabalhar juntos? Entre em contato comigo através dos canais abaixo:

- ✉️ **E-mail:** [Kayquealberto@hotmail.com](mailto:Kayquealberto@hotmail.com)
- 💼 **LinkedIn:** [Kayque Alberto](https://www.linkedin.com/in/kayque-alberto-937a08230/)
- 🐙 **GitHub:** [@KayqueComK](https://github.com/KayqueComK)
- 📸 **Instagram:** [@k.ayqueal](https://www.instagram.com/k.ayqueal/)
