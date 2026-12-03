import React, { useState, useEffect } from "react";
import { ArrowLeft, Mail, Phone, MapPin, Github, Linkedin, Printer, User, Sun, Moon } from "lucide-react";
import { useLanguage } from "../LanguageContext";
import profilePhoto from "../assets/images/pierre_portrait_photo_1788869950598.jpg";

interface CVPageProps {
  onBack: () => void;
}

export default function CVPage({ onBack }: CVPageProps) {
  const { t } = useLanguage();
  const mainFr = t("language") === "FR";
  const [cvLang, setCvLang] = useState<"FR" | "EN">(mainFr ? "FR" : "EN");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.documentElement.classList.contains("dark") || localStorage.getItem("portfolio_theme") !== "light";
  });

  useEffect(() => {
    const isCurrentlyDark = document.documentElement.classList.contains("dark") || localStorage.getItem("portfolio_theme") !== "light";
    setIsDarkMode(isCurrentlyDark);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    const root = document.documentElement;
    if (nextDark) {
      root.classList.add("dark");
      document.body.classList.add("dark");
      localStorage.setItem("portfolio_theme", "dark");
    } else {
      root.classList.remove("dark");
      document.body.classList.remove("dark");
      localStorage.setItem("portfolio_theme", "light");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const content = {
    FR: {
      title: "Pierre Tchinda",
      subtitle: "Développeur Web & Analyste Sécurité",
      personalInfoTitle: "Informations personnelles",
      skillsTitle: "Compétences",
      qualitiesTitle: "Qualités",
      hobbiesTitle: "Hobbies et centres d'intérêt",
      languagesTitle: "Langues",
      profileTitle: "Profil",
      experienceTitle: "Expérience professionnelle",
      educationTitle: "Formation",
      certificationsTitle: "Certifications",
      referencesTitle: "Références",
      profileDesc: "Étudiant passionné en Licence 2 Informatique à l'Université de Yaoundé I. Je conjugue compétences de développement web modernes (React, Node.js, Express) et analyse rigoureuse des cyber-menaces pour programmer des architectures applicatives performantes, résilientes et hautement protégées par défaut.",
      contacts: [
        { icon: "user", label: "Pierre Tchinda", value: "Pierre Tchinda" },
        { icon: "mail", label: "Email", value: "pierre.tchinda@facsciences-uy1.cm", href: "mailto:pierre.tchinda@facsciences-uy1.cm" },
        { icon: "phone", label: "Téléphone", value: "+237 681 079 026", href: "tel:+237681079026" },
        { icon: "pin", label: "Adresse", value: "Yaoundé, Cameroun" },
        { icon: "github", label: "GitHub", value: "github.com/Tchinda-BL4Z3", href: "https://github.com/Tchinda-BL4Z3" },
        { icon: "linkedin", label: "LinkedIn", value: "linkedin.com/in/tchinda-fogang-pierre-legrand", href: "https://www.linkedin.com/in/tchinda-fogang-pierre-legrand-869330350/" }
      ],
      skillsItems: [
        { name: "TypeScript / JavaScript", rating: 5 },
        { name: "React.js / Node.js", rating: 5 },
        { name: "C / C++ (Système)", rating: 4 },
        { name: "OWASP / Sécurité Web", rating: 4 },
        { name: "Python / Scripting Bash", rating: 4 },
        { name: "Docker & SQL / NoSQL", rating: 4 }
      ],
      qualities: [
        "Rigueur & Esprit critique",
        "Résolution méthodique de problèmes",
        "Curiosité & Veille continue",
        "Esprit d'équipe & Collaboration"
      ],
      hobbies: [
        "Lecture & Veille Intellectuelle",
        "Échecs & Jeux de Stratégie",
        "Sport & Fitness",
        "Musique & Rythme"
      ],
      languages: [
        { name: "Français", level: "Langue maternelle", rating: 5 },
        { name: "Anglais", level: "Professionnel (C1)", rating: 4 }
      ],
      expItems: [
        {
          role: "Développeur Freelance Full-Stack & Sécurité",
          company: "Indépendant",
          location: "Yaoundé",
          date: "de 2025 à ce jour",
          summary: "Conception et déploiement d'interfaces web réactives et d'architectures applicatives sécurisées par défaut pour des clients indépendants et projets universitaires.",
          categories: [
            {
              title: "Ingénierie Web & Conception :",
              points: [
                "Création de dashboards et d'interfaces applicatives complexes en React et TypeScript",
                "Intégration de composants modulaires et optimisation des temps de réponse",
                "Gestion de conteneurs de développement et de déploiement avec Docker"
              ]
            },
            {
              title: "Sécurité applicative & OWASP :",
              points: [
                "Application stricte des directives OWASP Top 10 (anti-XSS, CSRF, assainissement)",
                "Mise en place de mécanismes d'authentification robuste et contrôle d'accès",
                "Surveillance proactive de la conformité et audit du code source"
              ]
            }
          ]
        },
        {
          role: "Technicien Informatique & Sécurité",
          company: "Service Technique UY1",
          location: "Faculté des Sciences, Yaoundé",
          date: "de juin 2025 à août 2025",
          summary: "Support technique, maintenance du parc réseau et renforcement de l'infrastructure web de la Faculté.",
          categories: [
            {
              title: "Support infrastructure & systèmes :",
              points: [
                "Maintenance corrective et préventive de parcs machines et commutateurs réseau",
                "Développement de landing pages promotionnelles étanches contre le vol de sessions",
                "Surveillance active et exploitation des journaux de pare-feux réseaux"
              ]
            }
          ]
        }
      ],
      eduItems: [
        {
          degree: "Licence 2 en Informatique",
          school: "Université de Yaoundé I, Faculté des Sciences",
          date: "2025 - Présent",
          points: [
            "Approfondissement en algorithmique avancée, structures de données complexes et programmation système C/C++",
            "Bases de la cryptographie théorique, protocoles de chiffrement et sécurité réseau",
            "Automatisation de maintenance, analyse de logs avec Python et scripts shell Bash"
          ]
        },
        {
          degree: "Licence 1 en Informatique",
          school: "Université de Yaoundé I, Faculté des Sciences",
          date: "2024 - 2025",
          points: [
            "Algorithmique fondamentale et implémentations appliquées en langage C",
            "Bases solides du web standard (HTML5, CSS3, ES6 JavaScript) et design réactif",
            "Modélisation de schémas physiques de données et écriture de requêtes SQL relationnelles complexes"
          ]
        }
      ],
      certItems: [
        { name: "HTML and CSS in depth", org: "Meta (Coursera)", year: "ID YSFMHPJLFWQ8" },
        { name: "AI Fundamentals", org: "Google (Coursera)", year: "ID YY5XVWYEGXM0" },
        { name: "Programming with Java", org: "Amazon (Coursera)", year: "ID 7YD2H6OK7U2O" },
        { name: "Automation and Scripting with Python", org: "Microsoft (Coursera)", year: "ID W3A9DBZ8IJHQ" }
      ],
      references: [
        { name: "Références professionnelles", role: "Disponibles sur demande", phone: "Sur demande" }
      ],
      backBtn: "Retour au Portfolio",
      printBtn: "Imprimer / Enregistrer PDF",
      footerCopyright: "© Pierre Tchinda - CV"
    },
    EN: {
      title: "Pierre Tchinda",
      subtitle: "Web Developer & Security Analyst",
      personalInfoTitle: "Personal Information",
      skillsTitle: "Skills",
      qualitiesTitle: "Qualities",
      hobbiesTitle: "Hobbies and Interests",
      languagesTitle: "Languages",
      profileTitle: "Profile",
      experienceTitle: "Professional Experience",
      educationTitle: "Education",
      certificationsTitle: "Certifications",
      referencesTitle: "References",
      profileDesc: "Dedicated undergraduate in CS (Licence 2) at the University of Yaoundé I. Merging modern responsive web architecture engineering (React, Node.js) with meticulous security threat assessment to build high-performance, resilient, and inherently shielded digital solutions.",
      contacts: [
        { icon: "user", label: "Pierre Tchinda", value: "Pierre Tchinda" },
        { icon: "mail", label: "Email", value: "pierre.tchinda@facsciences-uy1.cm", href: "mailto:pierre.tchinda@facsciences-uy1.cm" },
        { icon: "phone", label: "Phone", value: "+237 681 079 026", href: "tel:+237681079026" },
        { icon: "pin", label: "Address", value: "Yaoundé, Cameroon" },
        { icon: "github", label: "GitHub", value: "github.com/Tchinda-BL4Z3", href: "https://github.com/Tchinda-BL4Z3" },
        { icon: "linkedin", label: "LinkedIn", value: "linkedin.com/in/tchinda-fogang-pierre-legrand", href: "https://www.linkedin.com/in/tchinda-fogang-pierre-legrand-869330350/" }
      ],
      skillsItems: [
        { name: "TypeScript / JavaScript", rating: 5 },
        { name: "React.js / Node.js", rating: 5 },
        { name: "C / C++ (System)", rating: 4 },
        { name: "OWASP / Web Protection", rating: 4 },
        { name: "Python / Bash Scripting", rating: 4 },
        { name: "Docker & SQL / NoSQL", rating: 4 }
      ],
      qualities: [
        "Rigor & Critical Thinking",
        "Methodical Problem Solving",
        "Curiosity & Continuous Learning",
        "Team Collaboration & Communication"
      ],
      hobbies: [
        "Reading & Intellectual Tech Watch",
        "Chess & Strategy Games",
        "Fitness & Running",
        "Music & Sound Rhythm"
      ],
      languages: [
        { name: "French", level: "Native Tongue", rating: 5 },
        { name: "English", level: "Professional (C1)", rating: 4 }
      ],
      expItems: [
        {
          role: "Freelance Full-Stack & Security Developer",
          company: "Independent Services",
          location: "Yaoundé",
          date: "from 2025 to Present",
          summary: "Designing and shipping responsive reactive web solutions and secure-by-default software architectures for clients and academic projects.",
          categories: [
            {
              title: "Web Engineering & Design :",
              points: [
                "Building complex administrative reactive dashboards in React and TypeScript",
                "Crafting scalable modular UI components with optimized rendering",
                "Deploying reproducible development and production containers using Docker"
              ]
            },
            {
              title: "Application Security & OWASP :",
              points: [
                "Strict adherence to OWASP Top 10 guidelines (anti-XSS, CSRF, input sanitization)",
                "Robust session management and role-based access control implementations",
                "Continuous security compliance audits and code review routines"
              ]
            }
          ]
        },
        {
          role: "IT Support & Security Intern",
          company: "UY1 Technical Group",
          location: "Faculty of Sciences, Yaoundé",
          date: "from June 2025 to Aug 2025",
          summary: "IT infrastructure upkeep, network switch maintenance and web system shielding.",
          categories: [
            {
              title: "Infrastructure & Network support :",
              points: [
                "Preventive and corrective maintenance of computer labs and network switches",
                "Coding secure landing pages shielded against session hijacking",
                "Active monitoring and analysis of firewall security logs"
              ]
            }
          ]
        }
      ],
      eduItems: [
        {
          degree: "B.Sc. in Computer Science - Year 2",
          school: "University of Yaoundé I, Faculty of Sciences",
          date: "2025 - Present",
          points: [
            "Advanced studies in algorithms, complex data structures, and system level languages (C/C++)",
            "Theoretical cryptographic foundations, encryption protocols, and network routing security",
            "System administration automation and log analysis using Python and Bash shell scripts"
          ]
        },
        {
          degree: "B.Sc. in Computer Science - Year 1",
          school: "University of Yaoundé I, Faculty of Sciences",
          date: "2024 - 2025",
          points: [
            "Foundations of algorithms design and applied program implementation in C",
            "Solid grounding in standard web practices (HTML5, CSS3, ES6 JavaScript) and responsive layout",
            "Relational physical database schemas and complex SQL querying"
          ]
        }
      ],
      certItems: [
        { name: "HTML and CSS in depth", org: "Meta (Coursera)", year: "ID YSFMHPJLFWQ8" },
        { name: "AI Fundamentals", org: "Google (Coursera)", year: "ID YY5XVWYEGXM0" },
        { name: "Programming with Java", org: "Amazon (Coursera)", year: "ID 7YD2H6OK7U2O" },
        { name: "Automation and Scripting with Python", org: "Microsoft (Coursera)", year: "ID W3A9DBZ8IJHQ" }
      ],
      references: [
        { name: "Professional references", role: "Available upon request", phone: "Upon request" }
      ],
      backBtn: "Back to Portfolio",
      printBtn: "Print / Save PDF",
      footerCopyright: "© Pierre Tchinda - CV"
    }
  };

  const curr = content[cvLang];

  const getContactIcon = (type: string) => {
    switch (type) {
      case "user":
        return <User className="w-3.5 h-3.5 text-[#1e293b] shrink-0" />;
      case "mail":
        return <Mail className="w-3.5 h-3.5 text-[#1e293b] shrink-0" />;
      case "phone":
        return <Phone className="w-3.5 h-3.5 text-[#1e293b] shrink-0" />;
      case "pin":
        return <MapPin className="w-3.5 h-3.5 text-[#1e293b] shrink-0" />;
      case "github":
        return <Github className="w-3.5 h-3.5 text-[#1e293b] shrink-0" />;
      case "linkedin":
        return <Linkedin className="w-3.5 h-3.5 text-[#1e293b] shrink-0" />;
      default:
        return <User className="w-3.5 h-3.5 text-[#1e293b] shrink-0" />;
    }
  };

  const renderRatingDots = (rating: number) => {
    return (
      <div className="flex items-center gap-1 shrink-0">
        {[1, 2, 3, 4, 5].map((dot) => (
          <span
            key={dot}
            className={`w-2 h-2 rounded-full transition-colors ${
              dot <= rating
                ? "bg-[#1e293b]"
                : "bg-slate-300"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 print:bg-white print:text-black print:p-0 transition-colors duration-300 ${
      isDarkMode ? "bg-[#111218] text-white" : "bg-slate-200/80 text-slate-900"
    }`}>
      
      {/* Top Controls Bar (Hidden during printing) */}
      <div className="max-w-[860px] mx-auto mb-6 flex items-center justify-between gap-4 print:hidden">
        <button
          onClick={onBack}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer transition-all border shadow-xs ${
            isDarkMode
              ? "text-white hover:bg-white/10 bg-[#1c1e29] border-white/20"
              : "text-slate-700 hover:bg-slate-50 bg-white border-slate-300"
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{curr.backBtn}</span>
        </button>

        <div className="flex items-center gap-3">
          {/* Desk Dark / Light Mode Switch */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg border transition-all cursor-pointer flex items-center justify-center shadow-xs ${
              isDarkMode
                ? "bg-[#1c1e29] border-white/20 text-slate-200 hover:bg-white/10"
                : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
            title={isDarkMode ? "Mode Clair" : "Mode Sombre"}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Language Switch */}
          <div className={`flex p-0.5 rounded-lg border transition-colors duration-300 shadow-xs ${
            isDarkMode ? "bg-[#1c1e29] border-white/20" : "bg-white border-slate-300"
          }`}>
            <button
              onClick={() => setCvLang("FR")}
              className={`px-3 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                cvLang === "FR"
                  ? "bg-[#1e293b] text-white"
                  : isDarkMode ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setCvLang("EN")}
              className={`px-3 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                cvLang === "EN"
                  ? "bg-[#1e293b] text-white"
                  : isDarkMode ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* Main A4 Paper Resume Sheet */}
      <article className="max-w-[860px] mx-auto bg-white text-slate-900 rounded-none sm:rounded-[3px] overflow-hidden relative grid grid-cols-1 md:grid-cols-12 min-h-[1120px] border border-slate-300/90 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.28)] print:shadow-none print:border-none print:rounded-none print:max-w-full">
        
        {/* LEFT COLUMN (Classic Paper Sidebar) */}
        <aside className="col-span-12 md:col-span-4 shrink-0 flex flex-col justify-between bg-[#f8fafc] text-slate-800 border-r border-slate-200 print:col-span-4 print:bg-[#f8fafc]">
          
          <div>
            {/* TOP HEADER BLOCK */}
            <div className="relative bg-[#1e293b] text-white pt-8 pb-24 sm:pb-28 px-4 text-center print:bg-[#1e293b]">
              <div className="space-y-1.5">
                <h1 className="font-display font-bold text-xl sm:text-2xl tracking-wide text-white">
                  {curr.title}
                </h1>
                <p className="text-[11px] font-sans font-medium text-slate-300 tracking-wider uppercase">
                  {curr.subtitle}
                </p>
              </div>

              {/* Downward curved wave */}
              <div className="absolute -bottom-1 left-0 right-0 overflow-hidden leading-none z-0 pointer-events-none">
                <svg viewBox="0 0 500 70" preserveAspectRatio="none" className="w-full h-8 sm:h-10 fill-current text-[#f8fafc] print:text-[#f8fafc]">
                  <path d="M0,0 C160,65 340,65 500,0 L500,70 L0,70 Z" />
                </svg>
              </div>

              {/* Circular Avatar */}
              <div className="absolute -bottom-14 sm:-bottom-16 left-1/2 -translate-x-1/2 z-10">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white shadow-md bg-slate-100">
                  <img
                    src={profilePhoto}
                    alt="Pierre Tchinda"
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* SIDEBAR CONTENT */}
            <div className="pt-20 sm:pt-22 px-6 sm:px-7 space-y-6">
              
              {/* SECTION 1: Informations personnelles */}
              <section className="space-y-2.5">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#1e293b] pb-1.5 border-b border-slate-300">
                  {curr.personalInfoTitle}
                </h3>
                
                <div className="space-y-2.5 pt-1 text-xs">
                  {curr.contacts.map((c, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <div className="mt-0.5">{getContactIcon(c.icon)}</div>
                      {c.href ? (
                        <a 
                          href={c.href} 
                          target={c.href.startsWith("http") ? "_blank" : undefined}
                          rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="font-medium text-slate-700 hover:text-[#1e293b] hover:underline break-all transition-colors"
                        >
                          {c.value}
                        </a>
                      ) : (
                        <span className="font-semibold text-slate-900">
                          {c.value}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 2: Compétences */}
              <section className="space-y-2.5">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#1e293b] pb-1.5 border-b border-slate-300">
                  {curr.skillsTitle}
                </h3>

                <div className="space-y-2 pt-1">
                  {curr.skillsItems.map((skill, index) => (
                    <div key={index} className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-slate-800 truncate">
                        {skill.name}
                      </span>
                      {renderRatingDots(skill.rating)}
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 3: Langues */}
              <section className="space-y-2.5">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#1e293b] pb-1.5 border-b border-slate-300">
                  {curr.languagesTitle}
                </h3>

                <div className="space-y-2 pt-1">
                  {curr.languages.map((lang, index) => (
                    <div key={index} className="flex items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-semibold text-slate-900 block">
                          {lang.name}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {lang.level}
                        </span>
                      </div>
                      {renderRatingDots(lang.rating)}
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 4: Qualités */}
              <section className="space-y-2.5">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#1e293b] pb-1.5 border-b border-slate-300">
                  {curr.qualitiesTitle}
                </h3>

                <div className="space-y-1.5 pt-1 text-xs">
                  {curr.qualities.map((quality, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#1e293b] shrink-0 rounded-xs" />
                      <span className="font-medium text-slate-700">
                        {quality}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 5: Hobbies et centres d'intérêt */}
              <section className="space-y-2.5">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#1e293b] pb-1.5 border-b border-slate-300">
                  {curr.hobbiesTitle}
                </h3>

                <div className="space-y-1.5 pt-1 text-xs">
                  {curr.hobbies.map((hobby, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#1e293b] shrink-0 rounded-xs" />
                      <span className="font-medium text-slate-700">
                        {hobby}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

            </div>
          </div>

          {/* BOTTOM CURVED FLOURISH */}
          <div className="relative mt-8 overflow-hidden leading-none z-0">
            <svg viewBox="0 0 500 80" preserveAspectRatio="none" className="w-full h-10 text-[#1e293b] fill-current print:text-[#1e293b]">
              <path d="M0,80 C160,15 340,15 500,80 L500,80 L0,80 Z" />
            </svg>
          </div>

        </aside>

        {/* RIGHT COLUMN (Crisp White Paper Body) */}
        <main className="col-span-12 md:col-span-8 p-7 sm:p-9 lg:p-10 flex flex-col justify-between bg-white text-slate-900 print:col-span-8">
          
          <div className="space-y-7">
            
            {/* SECTION: Profil */}
            <section className="space-y-2">
              <h2 className="font-display font-bold text-lg sm:text-xl uppercase tracking-wider text-[#1e293b] pb-1.5 border-b-2 border-[#1e293b]/20">
                {curr.profileTitle}
              </h2>
              <p className="font-sans text-[13px] sm:text-[13.5px] text-slate-700 font-normal leading-relaxed pt-1 text-justify">
                {curr.profileDesc}
              </p>
            </section>

            {/* SECTION: Expérience professionnelle */}
            <section className="space-y-4">
              <h2 className="font-display font-bold text-lg sm:text-xl uppercase tracking-wider text-[#1e293b] pb-1.5 border-b-2 border-[#1e293b]/20">
                {curr.experienceTitle}
              </h2>

              <div className="space-y-5 pt-1">
                {curr.expItems.map((exp, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                      <h3 className="font-sans font-bold text-slate-900 text-[14px] sm:text-[15px]">
                        {exp.role}
                      </h3>
                      <span className="font-mono text-xs text-slate-600 font-semibold whitespace-nowrap tabular-nums">
                        {exp.date}
                      </span>
                    </div>

                    <p className="font-sans text-xs font-semibold text-[#1e293b]">
                      {exp.company}, {exp.location}
                    </p>

                    <p className="font-sans text-xs sm:text-[12.5px] text-slate-700 leading-relaxed">
                      {exp.summary}
                    </p>

                    <div className="space-y-2 pt-1">
                      {exp.categories.map((cat, ci) => (
                        <div key={ci} className="space-y-1">
                          <p className="font-sans text-xs sm:text-[13px] font-semibold text-slate-800">
                            {cat.title}
                          </p>
                          <ul className="space-y-1 pl-1">
                            {cat.points.map((pt, pi) => (
                              <li key={pi} className="flex items-start gap-2 text-xs sm:text-[12.5px] text-slate-700 leading-normal">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#1e293b] mt-1.5 shrink-0" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                  </div>
                ))}
              </div>
            </section>

            {/* SECTION: Formation */}
            <section className="space-y-3.5">
              <h2 className="font-display font-bold text-lg sm:text-xl uppercase tracking-wider text-[#1e293b] pb-1.5 border-b-2 border-[#1e293b]/20">
                {curr.educationTitle}
              </h2>

              <div className="space-y-4 pt-1">
                {curr.eduItems.map((edu, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                      <h3 className="font-sans font-bold text-slate-900 text-[14px] sm:text-[15px]">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-xs text-slate-600 font-semibold whitespace-nowrap tabular-nums">
                        {edu.date}
                      </span>
                    </div>

                    <p className="font-sans text-xs font-semibold text-[#1e293b]">
                      {edu.school}
                    </p>

                    <ul className="space-y-1 pl-1 pt-0.5">
                      {edu.points.map((pt, pi) => (
                        <li key={pi} className="flex items-start gap-2 text-xs sm:text-[12.5px] text-slate-700 leading-normal">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1e293b] mt-1.5 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION: Certifications & Références */}
            <section className="space-y-3.5 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-slate-200">
                
                {/* Certifications */}
                <div className="space-y-2.5">
                  <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#1e293b] pb-1 border-b border-slate-200">
                    {curr.certificationsTitle}
                  </h3>
                  <div className="space-y-2 text-xs text-slate-800">
                    {curr.certItems.map((cert, ci) => (
                      <div key={ci} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-xs bg-[#1e293b] mt-1.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-slate-900 leading-tight">
                            {cert.name}
                          </p>
                          <p className="text-[11px] text-slate-600">
                            {cert.org} · {cert.year}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Références */}
                <div className="space-y-2.5">
                  <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#1e293b] pb-1 border-b border-slate-200">
                    {curr.referencesTitle}
                  </h3>
                  <div className="space-y-2 text-xs text-slate-800">
                    {curr.references.map((ref, ri) => (
                      <div key={ri} className="p-2.5 rounded-md bg-slate-50 border border-slate-200">
                        <p className="font-semibold text-slate-900">
                          {ref.name}
                        </p>
                        <p className="text-[11px] text-slate-600">
                          {ref.role}
                        </p>
                        <p className="text-[11px] font-mono font-semibold text-[#1e293b] mt-0.5 tabular-nums">
                          {ref.phone}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </section>

          </div>

          {/* Minimalist Bottom Copyright */}
          <footer className="mt-8 pt-4 border-t border-slate-200 text-center">
            <span className="text-[11px] font-sans text-slate-500 font-medium">
              {curr.footerCopyright}
            </span>
          </footer>

        </main>

      </article>

      {/* Floating Actions Tray: Print / PDF Button */}
      <div className="max-w-[860px] mx-auto mt-8 flex items-center justify-center gap-4 print:hidden">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2.5 px-7 py-3 bg-[#1e293b] hover:bg-slate-800 text-white border border-slate-900 shadow-md text-xs font-semibold rounded-lg cursor-pointer transition-all"
          title={cvLang === "FR" ? "Imprimer le CV (Optimisé A4 / PDF)" : "Print CV (Optimized A4 / PDF)"}
        >
          <Printer className="w-4 h-4 shrink-0" />
          <span>{curr.printBtn}</span>
        </button>
      </div>

    </div>
  );
}
