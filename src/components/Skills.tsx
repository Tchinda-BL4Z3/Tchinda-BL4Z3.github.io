import React, { useState } from "react";
import { Code2, Server, Database, Hammer, CheckCircle, RotateCw, ArrowUpRight } from "lucide-react";
import { Skill } from "../types";
import { useLanguage } from "../LanguageContext";

interface SkillCardProps {
  key?: string;
  skill: Skill;
  logoUrl: string;
  isFr: boolean;
}

function SkillFlipCard({ skill, logoUrl, isFr }: SkillCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const description = isFr
    ? (skill.descriptionFr || "Compétence technique maîtrisée dans les projets de développement.")
    : (skill.descriptionEn || "Core technical skill applied in software development projects.");

  const levelLabelsFr: Record<number, string> = {
    5: "Expert",
    4: "Avancé",
    3: "Intermédiaire",
    2: "Bases solides",
    1: "Notions"
  };

  const levelLabelsEn: Record<number, string> = {
    5: "Expert",
    4: "Advanced",
    3: "Intermediate",
    2: "Solid Basics",
    1: "Fundamental"
  };

  const levelLabel = isFr
    ? (levelLabelsFr[skill.level] || "Maîtrisé")
    : (levelLabelsEn[skill.level] || "Mastered");

  const isMonochromeIcon =
    skill.name.toLowerCase().includes("github") ||
    skill.name.toLowerCase().includes("markdown") ||
    skill.name.toLowerCase().includes("ci/cd");

  return (
    <div
      className="perspective-1000 w-full h-[178px] cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsFlipped(!isFlipped);
        }
      }}
    >
      <div
        className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* CARD FRONT: Compact Soft Neutral (#F3F3F3 / dark #1c1e29) */}
        <div className="absolute inset-0 w-full h-full backface-hidden pv-card bg-[#f3f3f3] dark:bg-[#1c1e29] text-[#191a23] dark:text-white p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden">
          
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono font-semibold text-[#191a23]/70 dark:text-slate-300">
            <span className="truncate">{skill.category}</span>
            <span className="tabular-nums font-bold">{skill.level}/5</span>
          </div>

          <div className="flex items-center justify-between gap-2.5 my-auto">
            <div className="min-w-0 flex-1">
              <h4 className="font-display font-bold text-sm sm:text-base leading-snug text-[#191a23] dark:text-white">
                {skill.name}
              </h4>
            </div>

            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-[#191a23] bg-white p-1.5 flex items-center justify-center shrink-0">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={skill.name}
                  className={`w-full h-full object-contain ${isMonochromeIcon ? "brightness-0" : ""}`}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <CheckCircle className="w-8 h-8 text-[#191a23]" />
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] font-medium text-[#191a23]/75 dark:text-slate-300">
              {isFr ? "Détails" : "Details"}
            </span>
            <span className="w-7 h-7 rounded-full bg-[#191a23] text-[#b9ff66] flex items-center justify-center transition-transform group-hover:scale-105">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* CARD BACK: Same Soft Neutral / Dark Theme as Front (No % Mastery Bar) */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 pv-card bg-[#f3f3f3] dark:bg-[#1c1e29] text-[#191a23] dark:text-white p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden">
          
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#191a23]/15 dark:border-white/15">
            <h4 className="font-display font-bold text-xs sm:text-sm truncate text-[#191a23] dark:text-white">
              {skill.name}
            </h4>
            <span className="text-[11px] font-mono font-bold shrink-0 text-[#191a23]/75 dark:text-[#b9ff66]">
              {levelLabel}
            </span>
          </div>

          <p className="font-sans text-xs leading-snug my-auto line-clamp-4 text-[#191a23]/85 dark:text-white/90">
            {description}
          </p>

          <div className="flex items-center justify-end gap-1 pt-1.5 border-t border-[#191a23]/10 dark:border-white/10 text-[10px] font-medium text-[#191a23]/65 dark:text-slate-400">
            <RotateCw className="w-3 h-3" />
            <span>{isFr ? "Retourner" : "Flip"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const { language, t } = useLanguage();
  const isFr = language === "FR";
  const [activeCategory, setActiveCategory] = useState<string>("Frontend");

  const skillsData: Skill[] = [
    {
      name: "React / Vite.js",
      category: "Frontend",
      level: 5,
      descriptionFr: "Développement d'interfaces SPAs réactives, hooks personnalisés et architecture de composants haute performance avec Vite.",
      descriptionEn: "Building reactive SPA user interfaces, custom hooks, and high-performance component architecture with Vite."
    },
    {
      name: "HTML5 / CSS3",
      category: "Frontend",
      level: 5,
      descriptionFr: "Balisage sémantique moderne, standards du Web, animations CSS réactives, Flexbox et layouts Grid sur-mesure.",
      descriptionEn: "Modern semantic markup, Web standards, responsive CSS animations, Flexbox, and custom Grid layouts."
    },
    {
      name: "React Native (Expo CLI)",
      category: "Frontend",
      level: 5,
      descriptionFr: "Conception d'applications mobiles iOS et Android natives multiplateformes, gestion de la navigation et des API matérielles.",
      descriptionEn: "Designing cross-platform iOS & Android native mobile apps with navigation and hardware API integrations."
    },
    {
      name: "TypeScript",
      category: "Frontend",
      level: 5,
      descriptionFr: "Typage strict, interfaces réutilisables, génériques avancés et prévention des erreurs d'exécution en production.",
      descriptionEn: "Strict typing, reusable interfaces, advanced generics, and runtime error prevention in production."
    },
    {
      name: "Tailwind CSS",
      category: "Frontend",
      level: 5,
      descriptionFr: "Stylisme responsive moderne, thèmes personnalisés, mode sombre fluide et composants épurés sans surcharge CSS.",
      descriptionEn: "Modern responsive styling, custom themes, fluid dark mode, and sleek components with zero CSS bloat."
    },
    {
      name: "Redux Toolkit",
      category: "Frontend",
      level: 4,
      descriptionFr: "Gestion centralisée et prédictive de l'état global, avec RTK Query pour le caching synchrone des appels API.",
      descriptionEn: "Predictable central state management with RTK Query for automatic asynchronous API data caching."
    },
    {
      name: "Node.js (Express)",
      category: "Backend",
      level: 5,
      descriptionFr: "Création d'APIs RESTful sécurisées, middlewares d'authentification JWT, et architecture modulaire asynchrone.",
      descriptionEn: "Building secure RESTful APIs, JWT authentication middlewares, and asynchronous modular backend services."
    },
    {
      name: "Python",
      category: "Backend",
      level: 4,
      descriptionFr: "Scripting d'automatisation, algorithmes de traitement de données, scripts d'analyse de sécurité et frameworks web (FastAPI/Django).",
      descriptionEn: "Automation scripting, data processing algorithms, security analysis scripts, and web frameworks (FastAPI/Django)."
    },
    {
      name: "Java",
      category: "Backend",
      level: 4,
      descriptionFr: "Programmation Orientée Objet (POO) avancée, gestion stricte du typage, structures de données complexes et applications d'entreprise.",
      descriptionEn: "Advanced Object-Oriented Programming (OOP), strict typing, complex data structures, and enterprise applications."
    },
    {
      name: "PHP",
      category: "Backend",
      level: 4,
      descriptionFr: "Développement web côté serveur, gestion dynamique des sessions, traitement de formulaires et intégration SQL.",
      descriptionEn: "Server-side web development, dynamic session management, form handling, and SQL integration."
    },
    {
      name: "NestJS / Rest APIs",
      category: "Backend",
      level: 4,
      descriptionFr: "Framework Backend orienté objet et modulaire sous TypeScript avec injection de dépendances robuste.",
      descriptionEn: "Modular object-oriented backend framework in TypeScript with clean dependency injection."
    },
    {
      name: "GraphQL & Apollo",
      category: "Backend",
      level: 3,
      descriptionFr: "Requêtes flexibles optimisées, minimisation de la sur-récupération de données et schémas fortement typés.",
      descriptionEn: "Optimized data fetching schemas preventing over-fetching with strongly typed resolvers."
    },
    {
      name: "C / C++ (Fondations)",
      category: "Backend",
      level: 4,
      descriptionFr: "Gestion manuelle de la mémoire, pointeurs, structures de données fondamentales et algorithmique système.",
      descriptionEn: "Manual memory management, pointers, core data structures, and low-level system algorithmics."
    },
    {
      name: "PostgreSQL & SQL",
      category: "Base de données",
      level: 5,
      descriptionFr: "Modélisation de schémas relationnels, indexation, transactions complexes et requêtes optimisées.",
      descriptionEn: "Relational schema modeling, indexing, complex transactions, and query performance optimization."
    },
    {
      name: "MongoDB & Mongoose",
      category: "Base de données",
      level: 4,
      descriptionFr: "Bases de données NoSQL orientées documents, pipelines d'agrégations et modélisation Mongoose flexible.",
      descriptionEn: "Document-oriented NoSQL database design, complex aggregation pipelines, and Mongoose modeling."
    },
    {
      name: "Firebase (Firestore / Auth)",
      category: "Base de données",
      level: 4,
      descriptionFr: "Synchronisation temps réel, authentification sociale sécurisée et règles de sécurité déclaratives.",
      descriptionEn: "Real-time sync, secure multi-provider authentication, and declarative Firestore security rules."
    },
    {
      name: "Redis (Caching)",
      category: "Base de données",
      level: 3,
      descriptionFr: "Stockage Clé-Valeur en mémoire pour le caching de sessions, la gestion de débit et des performances ultra-rapides.",
      descriptionEn: "In-memory key-value storage for high-speed session caching and API rate limiting."
    },
    {
      name: "Terminal Linux",
      category: "DevOps & Outils",
      level: 5,
      descriptionFr: "Maîtrise avancée de la ligne de commande Unix/Linux : gestion des processus, manipulation de flux et filtres (pipes, grep, sed, awk), droits chmod/chown et navigation système.",
      descriptionEn: "Advanced Unix/Linux command-line mastery: process management, I/O streaming & pipes (grep, sed, awk), chmod/chown permissions, and system navigation."
    },
    {
      name: "GitHub",
      category: "DevOps & Outils",
      level: 5,
      descriptionFr: "Gestion de dépôt officiel, workflows de Pull Requests, revue de code, GitHub Actions CI/CD et sécurité de code.",
      descriptionEn: "Official repository management, pull request workflows, code review, GitHub Actions CI/CD, and security audits."
    },
    {
      name: "Docker & Containers",
      category: "DevOps & Outils",
      level: 4,
      descriptionFr: "Conteneurisation d'applications web et bases de données avec Dockerfile multi-étapes et Docker Compose.",
      descriptionEn: "Containerizing web applications and databases using multi-stage Dockerfiles and Docker Compose."
    },
    {
      name: "PowerShell (Windows)",
      category: "DevOps & Outils",
      level: 4,
      descriptionFr: "Scripting d'administration système Windows, automatisation de tâches et gestion de scripts système sécurisés.",
      descriptionEn: "Windows system administration scripting, task automation, and secure environment configuration."
    },
    {
      name: "VS Code",
      category: "DevOps & Outils",
      level: 5,
      descriptionFr: "Environnement de développement principal optimisé, débogage intégré, extensions TypeScript, Git et refactorisation.",
      descriptionEn: "Optimized primary IDE, integrated debugging, TypeScript extensions, Git tooling, and fast refactoring."
    },
    {
      name: "Postman",
      category: "DevOps & Outils",
      level: 5,
      descriptionFr: "Test et validation d'APIs REST/GraphQL, automatisation de collections de requêtes, scripts de test et documentation.",
      descriptionEn: "Testing and validation of REST/GraphQL APIs, request collections automation, testing scripts, and docs."
    },
    {
      name: "Apache",
      category: "DevOps & Outils",
      level: 4,
      descriptionFr: "Configuration de serveur web HTTP Apache, hôtes virtuels (VirtualHosts), modules de réécriture et sécurisation SSL.",
      descriptionEn: "Apache HTTP web server configuration, VirtualHosts setup, URL rewrite modules, and SSL security hardening."
    },
    {
      name: "Markdown",
      category: "DevOps & Outils",
      level: 5,
      descriptionFr: "Rédaction de documentations techniques claires, fichiers README structurés et rédaction d'articles de blog.",
      descriptionEn: "Authoring clean technical documentation, structured README files, and technical blog posts."
    },
    {
      name: "Linux / Scripting Bash",
      category: "DevOps & Outils",
      level: 4,
      descriptionFr: "Administration système Unix, automatisation de tâches et scripts Shell/Bash interactifs.",
      descriptionEn: "Unix system administration, task automation, and interactive Bash shell scripting."
    },
    {
      name: "CI/CD (GitHub Actions)",
      category: "DevOps & Outils",
      level: 4,
      descriptionFr: "Pipelines automatisés de tests unitaires, vérification du linting et déploiement continu.",
      descriptionEn: "Automated pipelines for continuous integration, unit testing, linting, and continuous deployment."
    },
  ];

  const categories = [
    { id: "Frontend", title: t("skills.categories.Frontend"), icon: Code2 },
    { id: "Backend", title: t("skills.categories.Backend"), icon: Server },
    { id: "Base de données", title: t("skills.categories.Base de données"), icon: Database },
    { id: "DevOps & Outils", title: t("skills.categories.DevOps & Outils"), icon: Hammer },
  ];

  const getTechLogo = (techName: string) => {
    const normalized = techName.toLowerCase();
    if (normalized.includes("github")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg";
    if (normalized.includes("html5") || normalized.includes("html")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg";
    if (normalized.includes("python")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg";
    if (normalized.includes("java") && !normalized.includes("javascript")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg";
    if (normalized.includes("php")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg";
    if (normalized.includes("powershell")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/powershell/powershell-original.svg";
    if (normalized.includes("markdown")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/markdown/markdown-original.svg";
    if (normalized.includes("vscode") || normalized.includes("vs code")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg";
    if (normalized.includes("postman")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg";
    if (normalized.includes("apache")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apache/apache-original.svg";
    if (normalized.includes("react")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg";
    if (normalized.includes("typescript")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg";
    if (normalized.includes("tailwind")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg";
    if (normalized.includes("redux")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg";
    if (normalized.includes("node")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg";
    if (normalized.includes("nest")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg";
    if (normalized.includes("graphql")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg";
    if (normalized.includes("c / c++") || normalized.includes("c++") || normalized.includes("fondations")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg";
    if (normalized.includes("postgres") || normalized.includes("sql")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg";
    if (normalized.includes("mongo")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg";
    if (normalized.includes("firebase")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg";
    if (normalized.includes("redis")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg";
    if (normalized.includes("git")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg";
    if (normalized.includes("docker")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg";
    if (normalized.includes("terminal") || normalized.includes("bash")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg";
    if (normalized.includes("linux")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg";
    if (normalized.includes("ci/cd") || normalized.includes("actions")) return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg";
    return "";
  };

  return (
    <section id="competences" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Positivus Section Header */}
        <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-10 mb-10">
          <h2 className="pv-lime-highlight text-2xl sm:text-3xl lg:text-4xl tracking-tight self-start max-w-full">
            {t("skills.title")}
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#191a23]/80 dark:text-slate-300 max-w-2xl leading-relaxed">
            {isFr
              ? "Survolez ou touchez chaque carte pour découvrir l'expertise détaillée, le niveau de maîtrise et le rôle de chaque technologie dans mes architectures."
              : "Hover or tap any skill card to flip it and explore detailed mastery, experience level, and architectural usage."}
          </p>
        </div>

        {/* Category Navigation Bar */}
        <nav
          aria-label={isFr ? "Catégories de compétences" : "Skill categories"}
          className="mb-10 flex flex-wrap items-center gap-2.5 sm:gap-3"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            const count = skillsData.filter((s) => s.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={isActive}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-[#b9ff66] text-[#191a23] border-[#191a23] shadow-[0_3px_0_#191a23]"
                    : "bg-white dark:bg-[#1c1e29] text-[#191a23] dark:text-white border-[#191a23] dark:border-white/25 hover:bg-[#b9ff66] hover:text-[#191a23]"
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isActive ? "text-[#191a23]" : "text-[#191a23] dark:text-[#b9ff66]"
                  }`}
                />
                <span>{cat.title}</span>
                <span className="font-mono text-[11px] opacity-75 tabular-nums">
                  ({count})
                </span>
              </button>
            );
          })}
        </nav>

        {/* Active Category Content */}
        {(() => {
          const activeCat = categories.find((c) => c.id === activeCategory) || categories[0];
          const ActiveIcon = activeCat.icon;
          const items = skillsData.filter((s) => s.category === activeCat.id);

          return (
            <div key={activeCat.id} className="space-y-6">
              {/* Category Header Bar */}
              <div className="flex items-center gap-3 border-b border-[#191a23] dark:border-white/20 pb-3">
                <div className="p-2.5 rounded-xl border border-[#191a23] bg-[#b9ff66] text-[#191a23]">
                  <ActiveIcon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#191a23] dark:text-white">
                  {activeCat.title}
                </h3>
                <div className="flex items-center gap-2 ml-auto">
                  <span className="text-xs font-mono font-bold tabular-nums text-[#191a23]/75 dark:text-slate-300">
                    {items.length} {isFr ? "technologies" : "techs"}
                  </span>
                </div>
              </div>

              {/* Flip Cards Carousel on Mobile, Compact Grid on Desktop */}
              <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 pb-4 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-4 sm:overflow-visible sm:pb-0">
                {items.map((skill) => {
                  const logoUrl = getTechLogo(skill.name);
                  return (
                    <div key={skill.name} className="w-[68vw] max-w-[235px] shrink-0 snap-center sm:w-auto sm:max-w-none">
                      <SkillFlipCard
                        skill={skill}
                        logoUrl={logoUrl}
                        isFr={isFr}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

      </div>
    </section>
  );
}
