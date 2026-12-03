import React from "react";
import { ArrowUpRight, Github, Linkedin, Mail, FileText, Code2, ShieldCheck, Terminal } from "lucide-react";
import { useLanguage } from "../LanguageContext";
import profilePhoto from "../assets/images/pierre_portrait_photo_1788869950598.jpg";

interface HeroProps {
  onChatOpen: () => void;
  onProjectsClick: () => void;
  onViewCV: () => void;
}

export default function Hero({ onChatOpen, onProjectsClick, onViewCV }: HeroProps) {
  const { t } = useLanguage();
  const fr = t("language") === "FR";

  const stackLogos = [
    "React & Vite",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "Python",
    "OWASP Top 10",
    "Linux / Bash",
  ];

  return (
    <section
      id="accueil"
      className="relative pt-28 pb-12 md:pt-36 md:pb-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left column: Positivus Bold Editorial Hero Copy */}
          <div className="lg:col-span-6 text-left order-2 lg:order-1">
            {/* Clean unboxed availability kicker */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#191a23]/80 dark:text-slate-300 mb-5">
              <span className="inline-block bg-[#b9ff66] text-[#191a23] px-2.5 py-0.5 rounded-[6px] font-semibold">
                {fr ? "Disponible" : "Available"}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t("hero.badge")}</span>
            </div>

            {/* Bold Geometric Headline */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] tracking-tight text-[#191a23] dark:text-white mb-5 leading-[1.1] text-balance">
              {t("hero.greeting")}
              <span className="inline-block bg-[#b9ff66] text-[#191a23] px-3 py-0.5 rounded-[10px] mt-1">
                {t("hero.name")}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="font-display font-semibold text-lg sm:text-xl text-[#191a23] dark:text-[#b9ff66] mb-4 max-w-xl leading-snug">
              {t("hero.subtitle")}
            </p>

            {/* Lead description */}
            <p className="font-sans text-base sm:text-[17px] text-[#191a23]/80 dark:text-slate-300 mb-8 max-w-xl leading-relaxed">
              {t("hero.description")}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 mb-8">
              <button
                onClick={onChatOpen}
                className="flex items-center justify-center gap-2.5 bg-[#191a23] dark:bg-[#b9ff66] text-white dark:text-[#191a23] hover:bg-[#b9ff66] hover:text-[#191a23] dark:hover:bg-white font-semibold px-7 py-4 rounded-[14px] border border-[#191a23] pv-btn-shadow cursor-pointer transition-all text-sm sm:text-base whitespace-nowrap"
              >
                <span>{t("hero.cta_ai")}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={onViewCV}
                className="flex items-center justify-center gap-2 bg-white dark:bg-[#1c1e29] hover:bg-[#f3f3f3] dark:hover:bg-[#262938] text-[#191a23] dark:text-white font-semibold px-6 py-4 rounded-[14px] border border-[#191a23] dark:border-white/30 pv-btn-shadow cursor-pointer transition-all text-sm sm:text-base whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                <span>{fr ? "Consulter mon CV" : "View My CV"}</span>
              </button>

              <button
                onClick={onProjectsClick}
                className="flex items-center justify-center gap-1.5 text-[#191a23] dark:text-slate-200 hover:underline underline-offset-4 decoration-2 decoration-[#b9ff66] font-semibold px-3 py-3 cursor-pointer transition-all text-sm whitespace-nowrap"
              >
                <span>{t("hero.cta_projects")}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Social connections */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Tchinda-BL4Z3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#191a23] dark:border-white/30 bg-[#f3f3f3] dark:bg-[#1c1e29] hover:bg-[#b9ff66] hover:text-[#191a23] text-[#191a23] dark:text-white flex items-center justify-center transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/tchinda-fogang-pierre-legrand-869330350/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#191a23] dark:border-white/30 bg-[#f3f3f3] dark:bg-[#1c1e29] hover:bg-[#b9ff66] hover:text-[#191a23] text-[#191a23] dark:text-white flex items-center justify-center transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:pierre.tchinda@facsciences-uy1.cm"
                className="w-10 h-10 rounded-full border border-[#191a23] dark:border-white/30 bg-[#f3f3f3] dark:bg-[#1c1e29] hover:bg-[#b9ff66] hover:text-[#191a23] text-[#191a23] dark:text-white flex items-center justify-center transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right column: Positivus Geometric Vector Composition + Portrait */}
          <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 lg:w-[400px] lg:h-[400px] flex items-center justify-center select-none">
              
              {/* Orbital ellipse lines matching Positivus hero illustration */}
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 w-full h-full pointer-events-none"
                fill="none"
              >
                <ellipse
                  cx="200"
                  cy="200"
                  rx="185"
                  ry="95"
                  transform="rotate(-22 200 200)"
                  className="stroke-[#191a23] dark:stroke-white/35"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="200"
                  cy="200"
                  rx="185"
                  ry="95"
                  transform="rotate(24 200 200)"
                  className="stroke-[#191a23]/50 dark:stroke-[#b9ff66]/40"
                  strokeWidth="1.2"
                  strokeDasharray="6 6"
                />
                {/* Large Black 4-point Star bottom-left */}
                <path
                  d="M52 308L59 333L84 340L59 347L52 372L45 347L20 340L45 333L52 308Z"
                  className="fill-[#191a23] dark:fill-white"
                />
                {/* Small Lime 4-point Star top-left */}
                <path
                  d="M66 56L70 70L84 74L70 78L66 92L62 78L48 74L62 70L66 56Z"
                  fill="#b9ff66"
                  stroke="#191a23"
                  strokeWidth="1.2"
                />
                {/* Accent solid dots */}
                <circle cx="348" cy="316" r="10" fill="#b9ff66" stroke="#191a23" strokeWidth="1.5" />
                <circle cx="44" cy="148" r="7" className="fill-[#191a23] dark:fill-[#b9ff66]" />
              </svg>

              {/* Floating circular icon badges (matching Positivus social bubbles) */}
              <div className="absolute top-6 right-8 z-20 w-12 h-12 rounded-full bg-[#191a23] text-[#b9ff66] border border-[#191a23] flex items-center justify-center shadow-[0_3px_0_#b9ff66]">
                <Code2 className="w-5 h-5" />
              </div>
              <div className="absolute top-24 -right-1 sm:right-0 z-20 w-11 h-11 rounded-full bg-[#b9ff66] text-[#191a23] border border-[#191a23] flex items-center justify-center shadow-[0_3px_0_#191a23]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="absolute bottom-14 right-4 z-20 w-11 h-11 rounded-full bg-white dark:bg-[#1c1e29] text-[#191a23] dark:text-[#b9ff66] border border-[#191a23] dark:border-[#b9ff66] flex items-center justify-center shadow-[0_3px_0_#191a23]">
                <Terminal className="w-5 h-5" />
              </div>

              {/* Main Framed Portrait Card */}
              <div className="relative z-10 w-56 h-56 sm:w-68 sm:h-68 lg:w-76 lg:h-76 rounded-[32px] overflow-hidden border-2 border-[#191a23] dark:border-[#b9ff66] bg-[#b9ff66] shadow-[8px_8px_0_#191a23] dark:shadow-[8px_8px_0_#b9ff66]">
                <img
                  src={profilePhoto}
                  alt="Pierre Tchinda"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Monochrome Tech Strip (matching the Positivus brand logo row) */}
        <div className="mt-14 pt-8 border-t border-[#191a23]/15 dark:border-white/10">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 items-center text-center">
            {stackLogos.map((item) => (
              <div
                key={item}
                className="font-display font-bold text-sm sm:text-base tracking-tight text-[#191a23]/75 dark:text-slate-300 hover:text-[#191a23] dark:hover:text-[#b9ff66] transition-colors py-1 select-none"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
