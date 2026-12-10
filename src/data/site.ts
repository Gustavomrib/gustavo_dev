// ============================================
// DADOS CENTRAIS DO PORTFÓLIO
// Edite este arquivo para personalizar todo o site
// ============================================

export type Locale = "pt" | "en";

export const siteData = {
  // --- Informações Pessoais ---
  name: "Gustavo Marques Lopes Ribeiro",
  firstName: "Gustavo",
  fullName: "Gustavo Marques Lopes Ribeiro",
  role: {
    pt: "Estagiário de Desenvolvimento em IA · Python + React",
    en: "AI Development Intern · Python + React",
  },
  headline: {
    pt: "Estudante de Engenharia de Software, estagiário no time de IA da Tecnored e bolsista de iniciação científica na UFF. Construo ferramentas internas de ponta a ponta, da API à tela e ao deploy.",
    en: "Software Engineering student, intern on Tecnored's AI team and undergraduate research scholar at UFF. I build internal tools end to end, from the API to the screen to the deploy.",
  },
  description: {
    pt: "No dia a dia: Python, FastAPI, React, TypeScript, Docker e GitHub Actions. Antes da tecnologia, 2+ anos em logística com liderança de equipes.",
    en: "Day to day: Python, FastAPI, React, TypeScript, Docker and GitHub Actions. Before tech, 2+ years in logistics leading teams.",
  },
  cta: {
    pt: "Aberto a vagas júnior remotas em backend ou full stack, inclusive em times de fora",
    en: "Open to remote junior backend or full-stack roles, including international teams",
  },
  avatarUrl: "/avatar.jpg",
  resumeUrl: "/Gustavo_Marques_CV.pdf?v=2026-12",
  location: "Barra Mansa, Rio de Janeiro",

  // --- Links Sociais ---
  socials: {
    github: "https://github.com/Gustavomrib",
    linkedin: "https://www.linkedin.com/in/gustavomrib/",
    whatsapp: "https://wa.me/5524988582885",
    email: "gustavomarques.dev@gmail.com",
  },

  // --- Sobre Mim ---
  about: {
    title: { pt: "Sobre Mim", en: "About Me" },
    paragraphs: {
      pt: [
        "Sou estagiário no time de desenvolvimento de IA da Tecnored desde abril de 2026. Entreguei o CRM interno e hoje cuido da evolução e do versionamento dele, estou construindo sozinho o Portal de Tarefas do Jurídico (cerca de 70% pronto) e automatizei os relatórios mensais de indicadores, que viram apresentações padronizadas.",
        "Trabalho com Python e FastAPI no backend, React e TypeScript no frontend, testes com pytest e Vitest, Docker Compose e GitHub Actions. Uso ferramentas de IA como o Claude Code todos os dias, e só publico código que consigo explicar, testar e melhorar.",
        "Curso Engenharia de Software na UBM (formatura no fim de 2027) e, de outubro de 2026 a abril de 2027, sou bolsista de iniciação científica na UFF, no Aterrado, em um projeto de desenvolvimento full stack. Antes da tecnologia, passei mais de dois anos em logística liderando equipes. Meu objetivo é uma vaga júnior remota em backend ou full stack, inclusive em times de fora.",
      ],
      en: [
        "I've been an intern on Tecnored's AI development team since April 2026. I delivered the internal CRM and now own its evolution and versioning, I'm building the legal team's task portal on my own (about 70% done), and I automated the monthly KPI reports into standardized slide decks.",
        "I work with Python and FastAPI on the backend, React and TypeScript on the frontend, testing with pytest and Vitest, Docker Compose and GitHub Actions. I use AI tools like Claude Code every day, and I only ship code I can explain, test and improve.",
        "I study Software Engineering at UBM (graduating in late 2027) and, from October 2026 to April 2027, I'm an undergraduate research scholar at UFF on a full-stack development project. Before tech, I spent over two years in logistics leading teams. I'm looking for a remote junior backend or full-stack role, including international teams.",
      ],
    },
    interests: {
      pt: [
        "Desenvolvimento Full Stack",
        "Inteligência Artificial",
        "Automação",
        "Liderança de Equipes",
        "Resolução de Problemas",
      ],
      en: [
        "Full Stack Development",
        "Artificial Intelligence",
        "Automation",
        "Team Leadership",
        "Problem-Solving",
      ],
    },
  },

  // --- Skills / Estudos ---
  skills: {
    title: { pt: "Stack do dia a dia", en: "Day-to-day stack" },
    description: {
      pt: "As tecnologias que uso no estágio, do backend ao deploy.",
      en: "The tools I use at work, from the backend to the deploy.",
    },
    focus: {
      pt: ["Python", "FastAPI", "React", "TypeScript", "pytest", "Docker", "GitHub Actions", "Node.js", "Claude Code"],
      en: ["Python", "FastAPI", "React", "TypeScript", "pytest", "Docker", "GitHub Actions", "Node.js", "Claude Code"],
    },
    previousLabel: { pt: "Estudando e já usei", en: "Studying & past experience" },
    previous: {
      pt: ["Java + Spring Boot (estudando)", "C#", ".NET", "Cibersegurança (fundamentos)"],
      en: ["Java + Spring Boot (studying)", "C#", ".NET", "Cybersecurity (fundamentals)"],
    },
    soft: [
      { pt: "Liderança", en: "Leadership" },
      { pt: "Comunicação assertiva", en: "Assertive communication" },
      { pt: "Resolução de problemas", en: "Problem-solving" },
      { pt: "Proatividade", en: "Proactivity" },
    ],
  },

  // --- Certificados ---
  certificates: [] as Certificate[],

  // --- Projetos ---
  projects: [
    {
      id: "1",
      title: "Auth App",
      description: {
        pt: "Aplicação de estudo com Next.js, TypeScript e Firebase, com autenticação via Google e formulário de cadastro com exportação em JSON.",
        en: "Study project built with Next.js, TypeScript and Firebase, featuring Google authentication and a registration form with JSON export.",
      },
      image: "",
      tags: ["Next.js", "TypeScript", "Firebase", "Tailwind CSS"],
      category: "frontend",
      github: "https://github.com/Gustavomrib/LoginGoogle",
      demo: "https://login-google-sooty.vercel.app",
      featured: true,
    },
  ],

  // --- Experiência / Formação ---
  journey: [
    {
      year: { pt: "04/2026 — Atual", en: "04/2026 — Current" },
      title: {
        pt: "Estagiário — Time de Desenvolvimento de IA",
        en: "Intern — AI Development Team",
      },
      company: { pt: "Tecnored", en: "Tecnored" },
      description: {
        pt: "Entreguei o CRM interno e cuido da evolução e do versionamento (GitHub, Conventional Commits, semantic-release e 3 workflows de CI/CD). Construo sozinho o Portal de Tarefas do Jurídico (FastAPI, React, login Azure AD, pytest com cobertura mínima de 85%). Automatizei os relatórios mensais de indicadores a partir de 5 fontes de dados.",
        en: "Delivered the internal CRM and own its evolution and versioning (GitHub, Conventional Commits, semantic-release and 3 CI/CD workflows). Building the legal team's task portal on my own (FastAPI, React, Azure AD login, pytest with 85% minimum coverage). Automated the monthly KPI reports from 5 data sources.",
      },
      type: "work" as const,
    },
    {
      year: { pt: "10/2026 — 04/2027", en: "10/2026 — 04/2027" },
      title: {
        pt: "Bolsista de Iniciação Científica",
        en: "Undergraduate Research Scholar",
      },
      company: {
        pt: "Universidade Federal Fluminense (UFF) — Aterrado",
        en: "Universidade Federal Fluminense (UFF) — Aterrado",
      },
      description: {
        pt: "Participação em projeto voltado ao desenvolvimento full stack. Atualmente na fase inicial de estudos de conceitos e preparação técnica para as atividades do projeto.",
        en: "Research project focused on full-stack development. Currently in the study and technical preparation phase.",
      },
      type: "education" as const,
    },
    {
      year: { pt: "2024 — Atual", en: "2024 — Current" },
      title: {
        pt: "Estudante de Engenharia de Software",
        en: "Software Engineering Student",
      },
      company: { pt: "UBM — Universidade de Barra Mansa", en: "UBM — Barra Mansa University" },
      description: {
        pt: "Graduação em andamento (6º período), com formatura prevista para o fim de 2027.",
        en: "Bachelor's degree in progress (6th semester), graduating in late 2027.",
      },
      type: "education" as const,
    },
    {
      year: "2022 — 05/2026",
      title: {
        pt: "Auxiliar de Logística Pleno",
        en: "Logistics Assistant (Full)",
      },
      company: { pt: "Teixeira & Souza Resende Ltda", en: "Teixeira & Souza Resende Ltda" },
      description: {
        pt: "Gestão de fluxo operacional e liderança de equipes. Automação de controles via Excel intermediário. Tomada de decisão rápida e gestão de conflitos.",
        en: "Operational flow management and team leadership. Control automation via intermediate Excel. Quick decision-making and conflict management.",
      },
      type: "work" as const,
    },
    {
      year: "2022",
      title: {
        pt: "Auxiliar de Logística",
        en: "Logistics Assistant",
      },
      company: { pt: "Pneuscar Recauchutagem Ltda", en: "Pneuscar Retreading Ltda" },
      description: {
        pt: "Suporte operacional e controle de estoque. Apoio em processos logísticos do dia a dia.",
        en: "Operational support and inventory control. Assistance in daily logistics processes.",
      },
      type: "work" as const,
    },
    {
      year: "2023",
      title: {
        pt: "Início na Programação",
        en: "Started Programming",
      },
      company: { pt: "Autodidata & Cursos Online", en: "Self-taught & Online Courses" },
      description: {
        pt: "Primeiros passos com C#, .NET, HTML, CSS e JavaScript. Construção de projetos práticos e estudo intensivo de fundamentos de programação.",
        en: "First steps with C#, .NET, HTML, CSS and JavaScript. Building practical projects and intensive study of programming fundamentals.",
      },
      type: "education" as const,
    },
  ],

  // --- Navegação ---
  navigation: [
    { label: { pt: "Sobre", en: "About" }, href: "#about" },
    { label: { pt: "Experiência e formação", en: "Experience & education" }, href: "#journey" },
    { label: { pt: "Stack", en: "Stack" }, href: "#skills" },
    { label: { pt: "Contato", en: "Contact" }, href: "#contact" },
  ],
};

// --- Helpers ---
export type SiteData = typeof siteData;

export type Certificate = {
  id: string;
  title: string;
  institution: string;
  description: string;
  url: string;
  date: string;
};

/** Resolve a localized string or plain string */
export function t(value: string | { pt: string; en: string }, locale: Locale = "pt"): string {
  if (typeof value === "string") return value;
  return value[locale];
}
