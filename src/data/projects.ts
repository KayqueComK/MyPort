import { SITE_URL } from "@/lib/site";

/**
 * Dados de cada projeto que não dependem de idioma. Título, categoria, problema
 * e descrição ficam em `translations.<idioma>.work.projects.<id>`
 * (src/context/LanguageContext.tsx).
 */
export interface ProjectData {
  id: string;
  featured: boolean;
  tags: string[];
  link: string;
  github?: string;
  demoCredentials?: string;
  /** Caminho em /public, ex.: "/projects/financely.webp" (16:9). Opcional. */
  image?: string;
}

export interface Project extends ProjectData {
  title: string;
  category: string;
  problem: string;
  description: string;
}

export const projects: ProjectData[] = [
  {
    id: "financely",
    featured: true,
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "Docker"],
    link: "https://financely-gules.vercel.app/login",
    github: "https://github.com/KayqueComK/financely",
    demoCredentials: "demo@financely.com / demo123",
    image: "/projects/financely.webp",
  },
  {
    id: "quadro",
    featured: false,
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "dnd-kit"],
    link: "https://www.noquadro.com/",
    // Repositório privado: sem botão de código
    image: "/projects/quadro.webp",
  },
  {
    id: "imobgest",
    featured: false,
    tags: ["React", "Vite", "JavaScript", "Tailwind CSS", "Supabase", "PostgreSQL", "React Query"],
    link: "https://imob-gest.vercel.app/",
    github: "https://github.com/KayqueComK/ImobGest",
    image: "/projects/imobgest.webp",
  },
  {
    id: "voxclamantis",
    featured: false,
    tags: ["TypeScript", "Vite", "Supabase", "GSAP", "HTML5 & CSS", "Markdown"],
    link: "https://voxclamantis.vercel.app/",
    github: "https://github.com/KayqueComK/BlogCatolico",
    image: "/projects/voxclamantis.webp",
  },
  {
    id: "kanban",
    featured: false,
    tags: ["JavaScript (ES6+)", "HTML5", "CSS Moderno", "Drag & Drop", "LocalStorage"],
    link: "https://projeto-kanban-com-pomodoro.vercel.app/",
    github: "https://github.com/KayqueComK/Projeto-Kanban-com-pomodoro",
    image: "/projects/kanban.webp",
  },
  {
    id: "skyloft",
    featured: false,
    tags: ["React", "Tailwind CSS", "UI/UX Design", "Figma", "Design Responsivo"],
    link: "https://skylofts.vercel.app/",
    github: "https://github.com/KayqueComK/skylofts",
    image: "/projects/skyloft.webp",
  },
  {
    id: "portfolio",
    featured: false,
    tags: ["React", "Vite", "OGL", "WebGL", "Framer Motion", "Tailwind CSS", "TypeScript"],
    link: `${SITE_URL}/`,
    github: "https://github.com/KayqueComK/MyPort",
  },
];

/** Junta os dados do projeto com os textos dele no idioma atual. */
export function localizeProject(
  project: ProjectData,
  t: (key: string) => string
): Project {
  const text = (field: "title" | "category" | "problem" | "description") =>
    t(`work.projects.${project.id}.${field}`);

  return {
    ...project,
    title: text("title"),
    category: text("category"),
    problem: text("problem"),
    description: text("description"),
  };
}
