import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "preferred_language";

export type Language = "pt" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  pt: {
    header: {
      home: "Início",
      work: "Trabalhos",
      about: "Sobre",
      contact: "Contato",
      menuOpen: "Abrir menu",
      menuClose: "Fechar menu",
      switchToPt: "Alterar para Português",
      switchToEn: "Alterar para Inglês",
    },
    splash: {
      loading: "Materializando formas...",
    },
    home: {
      greeting: "Olá, sou o",
      welcome: "Seja bem-vindo ao meu",
      portfolio: "portfólio",
      role: "Desenvolvedor Web",
      subtitle:
        "Estudante de Sistemas de Informação e desenvolvedor web. Crio aplicações com JavaScript, TypeScript, Node.js e Next.js.",
      viewProjects: "Ver meus projetos",
      aboutMe: "Mais sobre mim",
      contactMe: "Me contatar",
    },
    about: {
      title: "Sobre mim.",
      pageTitle: "Sobre mim | Kayque Alberto",
      greeting: "Olá, eu sou o",
      nameHighlight: "Kayque Alberto",
      introRest:
        ", tenho 22 anos e atualmente moro em Minas Gerais e sou apaixonado por Tecnologia.",
      p1: "Estudo Sistemas de Informação na UNIVALE no meu dia a dia, escrevo consultas em SQL Server e valido a consistência de dados, além de fazer a ponte entre clientes e o time de desenvolvimento.",
      p2: "Meu projeto mais completo é o Financely, uma plataforma de gestão financeira com autenticação, banco de dados com Prisma, gráficos, cotações de mercado e exportação de relatórios. Também tenho um estudo de CRUD com APIs REST em Node.js, um dashboard Kanban com Pomodoro e este portfólio, onde exploro shaders e modelagem 3D na web.",
      p3: "Meu objetivo é atuar como desenvolvedor júnior, construindo sistemas bem estruturados, testados e documentados, que tornem o dia a dia das pessoas mais simples.",
      p4: "Fora do código, sou músico (violão, guitarra, cajon e cavaquinho) e voluntário há anos na Fraternidade O Caminho e na Comunidade Missionária Católica Ágape (grupo Lolek), experiências que me ensinaram escuta, resiliência e trabalho em equipe.",
      skillsTitle: "Habilidades & Tecnologias",
      skillsCat1: "Back-end",
      skillsCat2: "Front-end",
      skillsCat3: "Ferramentas",
      skillRestApis: "APIs REST",
      ctaQuestion: "Quer ver o resultado prático dessas habilidades?",
      ctaProjects: "Ver projetos",
      ctaContact: "Contato",
    },
    work: {
      title: "Trabalhos",
      pageTitle: "Trabalhos | Kayque Alberto",
      featuredBadge: "Destaque",
      problemLabel: "Problema que resolve:",
      demoLabel: "Acesso para teste (Demo):",
      liveProjectBtn: "Acessar Projeto",
      viewCodeBtn: "Ver Código",
      codeShortBtn: "Código",
      tagsLabel: "Tecnologias",
      ctaQuestion: "Gostou dos projetos ou tem uma ideia em mente?",
      contactBtn: "Me contatar",
      footerCredits: "Projetado & codado por KIQ",
      projects: {
        financely: {
          title: "Financely - Gestão Financeira",
          category: "Full Stack / Finanças",
          problem:
            "Resolve a falta de controle orçamentário centralizando fluxo de caixa, orçamentos mensais e relatórios inteligentes em tempo real.",
          description:
            "Plataforma completa de gestão financeira desenvolvida com arquitetura robusta. Conta com autenticação de usuários, modelagem relacional via Prisma, gráficos analíticos interativos e containerização com Docker.",
        },
        quadro: {
          title: "Quadro - Kanban + Scrum",
          category: "Full Stack / Produtividade",
          problem:
            "Tira o time de planilhas e conversas soltas: tarefas, papéis do Scrum e avisos ficam num só quadro, atualizado para todos em tempo real.",
          description:
            "Quadro de tarefas para equipes, com ambientes por time e papéis de Scrum Master, Product Owner e DEV aplicados no próprio banco com Row Level Security. Tem arrastar e soltar com mouse, toque e teclado, anexos privados, comentários, e-mail a cada ticket novo e um bot do Telegram com o histórico do time.",
        },
        imobgest: {
          title: "ImobGest - Gestão de Imóveis",
          category: "Full Stack / Imobiliário",
          problem:
            "Substitui planilhas soltas e documentos separados ao centralizar imóveis, locações e pagamentos de aluguel para administradores e inquilinos.",
          description:
            "Plataforma de gestão de imóveis e locações com dois perfis de acesso: o administrador tem dashboard e cadastros completos, e o inquilino acompanha seus contratos e vencimentos. As permissões ficam protegidas no próprio banco com Row Level Security do Supabase.",
        },
        voxclamantis: {
          title: "Vox Clamantis - Teologia & Tradição Católica",
          category: "Web & Conteúdo Teológico",
          problem:
            "Centraliza a difusão da doutrina, catequese e história da Igreja em uma plataforma editorial moderna, acessível e sem ruídos visuais.",
          description:
            "Plataforma editorial e blog teológico focado em doutrina, patrística e espiritualidade católica. Desenvolvido com TypeScript e Vite, conta com integração ao Supabase, renderização dinâmica de artigos em Markdown, leitor de progresso e animações com GSAP.",
        },
        kanban: {
          title: "Kanban Dashboard com Pomodoro",
          category: "Produtividade & Web",
          problem:
            "Combina a agilidade do método Kanban com blocos de hiperfoco (Pomodoro) para evitar a sobrecarga diária.",
          description:
            "Quadro kanban com suporte a drag-and-drop nativo no navegador, timer Pomodoro sonoro customizável, modo escuro e persistência de dados local sem dependências externas.",
        },
        skyloft: {
          title: "Skyloft - Locação de Chalés",
          category: "UI/UX & Landing Page",
          problem:
            "Proporciona uma experiência visual de alto padrão para reservas de hospedagens exclusivas em meio à natureza.",
          description:
            "Landing page editorial com visual limpo inspirada no modelo Airbnb de chalés e lofts. Foco em tipografia refinada, arquitetura de informação clara e microinterações desenhadas no Figma.",
        },
        portfolio: {
          title: "Portfólio Pessoal (MyPort)",
          category: "Creative Coding & 3D",
          problem:
            "Une design expressivo e engenharia criativa com renderização WebGL em tempo real sem prejudicar performance.",
          description:
            "Portfólio pessoal construído com React e Vite e um fundo animado com shaders WebGL via OGL. Transições fluidas com Framer Motion, cursor customizado e identidade visual autoral.",
        },
      },
    },
    contact: {
      title: "Vamos conversar.",
      pageTitle: "Contato | Kayque Alberto",
      status: "Disponível para novas oportunidades & freelance",
      description:
        "Interessado em trabalhar juntos, tem uma oportunidade em mente ou quer falar sobre desenvolvimento? Sinta-se à vontade para me enviar um e-mail ou baixar meu currículo.",
      copyEmailBtn: "Copiar E-mail",
      copiedEmailBtn: "✓ E-mail Copiado!",
      downloadCvBtn: "↓ Baixar Currículo (PDF)",
      cvFileName: "Curriculo-Kayque-Alberto.pdf",
      githubActivity: "Atividade no GitHub",
      githubUnavailable: "Não foi possível carregar a atividade do GitHub agora.",
      githubUnavailableLink: "Ver no GitHub",
      skyline: {
        unit: "contribuição",
        unitPlural: "contribuições",
        inLastYear: "no último ano",
        noActivityPrefix: "Sem ",
        onDatePreposition: " em ",
        yearTotal: "Total em 1 ano",
        busiestDay: "Dia mais ativo",
        longestStreak: "Maior sequência",
        currentStreak: "Sequência atual",
        dayUnit: "dia",
        daysUnit: "dias",
        chartViewGroup: "Visualização do gráfico",
        view2d: "Mapa de calor 2D",
        view3d: "Skyline 3D",
        hint2d: "Passe o mouse em um dia · setas para explorar",
        hint3d: "Arraste para girar · clique duplo para resetar",
        less: "Menos",
        more: "Mais",
        level1: "Leve",
        level2: "Moderada",
        level3: "Alta",
        level4: "Máxima",
        highlightLevel: "Destacar dias: {level}",
      },
    },
    notFound: {
      pageTitle: "Página não encontrada | Kayque Alberto",
      title: "Página não encontrada.",
      description: "Este endereço não existe ou mudou de lugar.",
      backHome: "Voltar ao início",
    },
  },
  en: {
    header: {
      home: "Home",
      work: "Work",
      about: "About",
      contact: "Contact",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      switchToPt: "Switch to Portuguese",
      switchToEn: "Switch to English",
    },
    splash: {
      loading: "Materializing shapes...",
    },
    home: {
      greeting: "Hello, I am",
      welcome: "Welcome to my",
      portfolio: "portfolio",
      role: "Web Developer",
      subtitle:
        "Information Systems student and web developer. Building applications with JavaScript, TypeScript, Node.js, and Next.js.",
      viewProjects: "View my projects",
      aboutMe: "More about me",
      contactMe: "Get in touch",
    },
    about: {
      title: "About me.",
      pageTitle: "About me | Kayque Alberto",
      greeting: "Hello, I'm",
      nameHighlight: "Kayque Alberto",
      introRest:
        ", I'm 22 years old, I currently live in Minas Gerais (Brazil), and I'm passionate about technology.",
      p1: "I study Information Systems at UNIVALE. Day to day, I write SQL Server queries and validate data consistency, and I bridge the gap between clients and the development team.",
      p2: "My most comprehensive project is Financely, a financial management platform with user authentication, a Prisma-backed database, interactive charts, market quotes, and report exports. I also have a REST API CRUD study in Node.js, a Kanban dashboard with Pomodoro, and this portfolio, where I explore web shaders and 3D modeling.",
      p3: "My goal is to work as a junior developer, building well-structured, tested, and documented software that simplifies people's everyday lives.",
      p4: "Outside of code, I am a musician (acoustic guitar, electric guitar, cajón, and cavaquinho) and a long-time volunteer at Fraternidade O Caminho and Comunidade Missionária Católica Ágape (Lolek group)—experiences that taught me active listening, resilience, and teamwork.",
      skillsTitle: "Skills & Technologies",
      skillsCat1: "Back-end",
      skillsCat2: "Front-end",
      skillsCat3: "Tools",
      skillRestApis: "REST APIs",
      ctaQuestion: "Want to see these skills in action?",
      ctaProjects: "View projects",
      ctaContact: "Contact",
    },
    work: {
      title: "Work",
      pageTitle: "Work | Kayque Alberto",
      featuredBadge: "Featured",
      problemLabel: "Problem it solves:",
      demoLabel: "Demo test credentials:",
      liveProjectBtn: "Live Project",
      viewCodeBtn: "View Code",
      codeShortBtn: "Code",
      tagsLabel: "Technologies",
      ctaQuestion: "Liked the projects or have an idea in mind?",
      contactBtn: "Get in touch",
      footerCredits: "Designed & coded by KIQ",
      projects: {
        financely: {
          title: "Financely - Financial Management",
          category: "Full Stack / Finance",
          problem:
            "Solves the lack of budget control by centralizing cash flow, monthly budgets, and smart real-time reports.",
          description:
            "Complete financial management platform built with robust architecture. Features user authentication, Prisma relational modeling, interactive charts, and Docker containerization.",
        },
        quadro: {
          title: "Quadro - Kanban + Scrum",
          category: "Full Stack / Productivity",
          problem:
            "Moves teams off scattered spreadsheets and chats: tasks, Scrum roles, and notifications live on one board that updates for everyone in real time.",
          description:
            "Task board for teams, with a workspace per team and Scrum Master, Product Owner, and DEV roles enforced in the database with Row Level Security. Features drag and drop by mouse, touch, and keyboard, private attachments, comments, an email for every new ticket, and a Telegram bot with the team's activity log.",
        },
        imobgest: {
          title: "ImobGest - Property Management",
          category: "Full Stack / Real Estate",
          problem:
            "Replaces scattered spreadsheets and separate documents by centralizing properties, leases, and rent payments for administrators and tenants.",
          description:
            "Property and lease management platform with two access roles: administrators get a dashboard and full record management, while tenants follow their contracts and due dates. Permissions are enforced in the database itself with Supabase Row Level Security.",
        },
        voxclamantis: {
          title: "Vox Clamantis - Theology & Catholic Tradition",
          category: "Web & Theological Content",
          problem:
            "Centralizes the sharing of Catholic doctrine, catechesis, and Church history in a modern, accessible, and distraction-free editorial platform.",
          description:
            "Theological blog and editorial platform focused on Catholic doctrine, patristics, and spirituality. Built with TypeScript and Vite, featuring Supabase database integration, dynamic Markdown article rendering, reading progress tracking, and GSAP animations.",
        },
        kanban: {
          title: "Kanban Dashboard with Pomodoro",
          category: "Productivity & Web",
          problem:
            "Combines Kanban agile methodology with focused Pomodoro time blocks to prevent daily overwhelm.",
          description:
            "Kanban board with native browser drag-and-drop, customizable Pomodoro audio timer, dark mode, and local storage data persistence without external libraries.",
        },
        skyloft: {
          title: "Skyloft - Cabin & Loft Rentals",
          category: "UI/UX & Landing Page",
          problem:
            "Delivers a high-end visual experience for booking exclusive nature retreats and lofts.",
          description:
            "Editorial landing page inspired by Airbnb cabin and loft stays. Focused on refined typography, clear information hierarchy, and micro-interactions designed in Figma.",
        },
        portfolio: {
          title: "Personal Portfolio (MyPort)",
          category: "Creative Coding & 3D",
          problem:
            "Blends expressive design and creative engineering with real-time WebGL rendering without sacrificing performance.",
          description:
            "Personal portfolio built with React and Vite and an animated WebGL shader background via OGL. Features fluid Framer Motion transitions, custom cursor, and signature identity.",
        },
      },
    },
    contact: {
      title: "Let's talk.",
      pageTitle: "Contact | Kayque Alberto",
      status: "Available for new opportunities & freelance",
      description:
        "Interested in working together, have an opportunity in mind, or want to chat about development? Feel free to drop me an email or download my resume.",
      copyEmailBtn: "Copy Email",
      copiedEmailBtn: "✓ Email Copied!",
      downloadCvBtn: "↓ Download Resume (PDF)",
      cvFileName: "Resume-Kayque-Alberto.pdf",
      githubActivity: "GitHub Activity",
      githubUnavailable: "GitHub activity couldn't be loaded right now.",
      githubUnavailableLink: "View on GitHub",
      skyline: {
        unit: "contribution",
        unitPlural: "contributions",
        inLastYear: "in the last year",
        noActivityPrefix: "No ",
        onDatePreposition: " on ",
        yearTotal: "1 year total",
        busiestDay: "Busiest day",
        longestStreak: "Longest streak",
        currentStreak: "Current streak",
        dayUnit: "day",
        daysUnit: "days",
        chartViewGroup: "Chart view",
        view2d: "Flat heat map",
        view3d: "3D skyline",
        hint2d: "Hover a day for details · arrow keys to explore",
        hint3d: "Drag to orbit · double-click to reset",
        less: "Less",
        more: "More",
        level1: "Light",
        level2: "Moderate",
        level3: "Heavy",
        level4: "Heaviest",
        highlightLevel: "Highlight {level} days",
      },
    },
    notFound: {
      pageTitle: "Page not found | Kayque Alberto",
      title: "Page not found.",
      description: "This address doesn't exist or has moved.",
      backHome: "Back to home",
    },
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: "pt",
  setLanguage: () => {},
  t: (key) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Lê o idioma salvo já no primeiro render, para a página não nascer em PT e
  // depois trocar (o que também dispararia a animação de embaralhar)
  const [language, setLanguageState] = useState<Language>(() =>
    localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "pt"
  );

  // Mantém o atributo lang do <html> em dia, inclusive com o idioma restaurado
  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  }, []);

  /** Devolve o texto da chave no idioma atual, ou a própria chave se ela não existir. */
  const t = useCallback(
    (path: string): string => {
      let current: unknown = translations[language];
      for (const key of path.split(".")) {
        if (current && typeof current === "object" && key in current) {
          current = (current as Record<string, unknown>)[key];
        } else {
          return path;
        }
      }
      return typeof current === "string" ? current : path;
    },
    [language]
  );

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
