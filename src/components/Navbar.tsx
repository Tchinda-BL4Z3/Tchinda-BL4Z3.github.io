import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../LanguageContext";

interface NavbarProps {
  onChatOpen: () => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  isViewingCV?: boolean;
  onCloseCV?: () => void;
}

export default function Navbar({ onChatOpen, activeSection, setActiveSection, isViewingCV, onCloseCV }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("portfolio_theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  });
  const isClickingRef = useRef(false);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      document.body.classList.add("dark");
      localStorage.setItem("portfolio_theme", "dark");
    } else {
      root.classList.remove("dark");
      document.body.classList.remove("dark");
      localStorage.setItem("portfolio_theme", "light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    if (isViewingCV) return;

    const sectionIds = [
      "accueil",
      "parcours",
      "projets",
      "competences",
      "certifications",
      "blog",
      "passions",
      "contact"
    ];

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (isClickingRef.current) return;

      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollPosition + windowHeight >= docHeight - 80) {
        setActiveSection("contact");
        return;
      }

      const offset = 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition + offset >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, [isViewingCV, setActiveSection]);

  const navItems = [
    { label: t("navbar.parcours"), id: "parcours" },
    { label: t("navbar.projets"), id: "projets" },
    { label: t("navbar.competences"), id: "competences" },
    { label: t("navbar.blog"), id: "blog" },
    { label: t("navbar.contact"), id: "contact" },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);

    isClickingRef.current = true;
    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      isClickingRef.current = false;
    }, 850);

    if (isViewingCV && onCloseCV) {
      onCloseCV();
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const offset = 88;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const offsetPosition = elementRect - bodyRect - offset;
          window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
      }, 50);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const offset = 88;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled
            ? "bg-white/95 dark:bg-[#111218]/95 backdrop-blur-md border-b border-[#191a23]/15 dark:border-white/10"
            : "bg-white/80 dark:bg-[#111218]/80 backdrop-blur-xs"
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          
          {/* Zone 1: Brand Wordmark with Positivus 4-point star */}
          <button
            type="button"
            onClick={() => handleNavClick("accueil")}
            className="flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0 group focus:outline-none"
          >
            <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0 transition-transform duration-200 group-hover:rotate-45">
              <path
                d="M14 0L17.6 10.4L28 14L17.6 17.6L14 28L10.4 17.6L0 14L10.4 10.4L14 0Z"
                className="fill-[#191a23] dark:fill-[#b9ff66]"
              />
            </svg>
            <span className="font-display font-bold text-2xl tracking-tight text-[#191a23] dark:text-white">
              {t("navbar.logo")}<span className="text-[#191a23] dark:text-[#b9ff66]">.dev</span>
            </span>
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`font-sans text-base font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all px-2 py-1 rounded-md ${
                    isActive
                      ? "bg-[#b9ff66] text-[#191a23] font-semibold"
                      : "text-[#191a23] dark:text-slate-200 hover:underline underline-offset-4 decoration-2 decoration-[#191a23] dark:decoration-[#b9ff66]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA & Language/Theme switches */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="flex items-center border border-[#191a23] dark:border-white/25 rounded-xl p-0.5 bg-[#f3f3f3] dark:bg-[#1c1e29]">
              <button
                onClick={() => setLanguage("FR")}
                className={`px-2.5 py-1 text-xs font-bold rounded-[9px] transition-colors cursor-pointer whitespace-nowrap ${
                  language === "FR"
                    ? "bg-[#191a23] text-white dark:bg-[#b9ff66] dark:text-[#191a23]"
                    : "text-[#191a23] dark:text-slate-300"
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLanguage("EN")}
                className={`px-2.5 py-1 text-xs font-bold rounded-[9px] transition-colors cursor-pointer whitespace-nowrap ${
                  language === "EN"
                    ? "bg-[#191a23] text-white dark:bg-[#b9ff66] dark:text-[#191a23]"
                    : "text-[#191a23] dark:text-slate-300"
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={toggleTheme}
              className="p-2.5 border border-[#191a23] dark:border-white/25 bg-white dark:bg-[#1c1e29] hover:bg-[#b9ff66] dark:hover:bg-[#b9ff66] hover:text-[#191a23] text-[#191a23] dark:text-white rounded-xl transition-colors cursor-pointer flex items-center justify-center"
              title={theme === "light" ? (language === "FR" ? "Mode Sombre" : "Dark Mode") : (language === "FR" ? "Mode Clair" : "Light Mode")}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <button
              onClick={onChatOpen}
              className="flex items-center gap-2 border border-[#191a23] dark:border-[#b9ff66] bg-white dark:bg-transparent hover:bg-[#b9ff66] dark:hover:bg-[#b9ff66] text-[#191a23] dark:text-[#b9ff66] hover:text-[#191a23] dark:hover:text-[#191a23] font-medium text-sm px-5 py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{t("navbar.aiButton")}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <div className="flex md:hidden items-center border border-[#191a23] dark:border-white/25 rounded-lg p-0.5 bg-[#f3f3f3] dark:bg-[#1c1e29]">
              <button
                onClick={() => setLanguage("FR")}
                className={`px-2 py-0.5 text-[11px] font-bold rounded-md cursor-pointer ${
                  language === "FR"
                    ? "bg-[#191a23] text-white dark:bg-[#b9ff66] dark:text-[#191a23]"
                    : "text-[#191a23] dark:text-slate-300"
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLanguage("EN")}
                className={`px-2 py-0.5 text-[11px] font-bold rounded-md cursor-pointer ${
                  language === "EN"
                    ? "bg-[#191a23] text-white dark:bg-[#b9ff66] dark:text-[#191a23]"
                    : "text-[#191a23] dark:text-slate-300"
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={toggleTheme}
              className="md:hidden p-2 border border-[#191a23] dark:border-white/25 bg-white dark:bg-[#1c1e29] text-[#191a23] dark:text-white rounded-lg cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg border border-[#191a23] dark:border-white/25 text-[#191a23] dark:text-white hover:bg-[#b9ff66] hover:text-[#191a23] cursor-pointer transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </header>

    {/* Mobile Right-Side Navigation Drawer */}
    {isOpen && (
      <div className="lg:hidden fixed inset-0 z-[60]">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-[#191a23]/50 backdrop-blur-xs"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />

        {/* Right Drawer Panel */}
        <aside
          aria-label={language === "FR" ? "Menu mobile" : "Mobile navigation"}
          className="fixed top-0 right-0 bottom-0 w-[76vw] max-w-[300px] bg-white dark:bg-[#191a23] border-l-2 border-[#191a23] dark:border-[#b9ff66] shadow-[-8px_0_24px_rgba(25,26,35,0.2)] flex flex-col justify-between p-5 overflow-y-auto no-scrollbar"
        >
          <div>
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#191a23]/15 dark:border-white/15">
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 28 28" className="w-5 h-5 shrink-0">
                  <path
                    d="M14 0L17.6 10.4L28 14L17.6 17.6L14 28L10.4 17.6L0 14L10.4 10.4L14 0Z"
                    className="fill-[#191a23] dark:fill-[#b9ff66]"
                  />
                </svg>
                <span className="font-display font-bold text-lg tracking-tight text-[#191a23] dark:text-white">
                  {t("navbar.logo")}<span className="text-[#191a23] dark:text-[#b9ff66]">.dev</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl border border-[#191a23] dark:border-white/25 text-[#191a23] dark:text-white hover:bg-[#b9ff66] hover:text-[#191a23] cursor-pointer transition-colors"
                aria-label={language === "FR" ? "Fermer le menu" : "Close menu"}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Vertical Nav Links */}
            <nav className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? "bg-[#b9ff66] text-[#191a23] font-bold border border-[#191a23] shadow-[0_2px_0_#191a23]"
                      : "text-[#191a23] dark:text-slate-200 hover:bg-[#f3f3f3] dark:hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Drawer Footer CTA */}
          <div className="pt-5 mt-6 border-t border-[#191a23]/15 dark:border-white/15">
            <button
              onClick={() => {
                setIsOpen(false);
                onChatOpen();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#191a23] dark:bg-[#b9ff66] hover:bg-[#b9ff66] hover:text-[#191a23] text-white dark:text-[#191a23] font-semibold py-3 rounded-xl border border-[#191a23] transition-colors cursor-pointer"
            >
              <span>{t("navbar.aiButton")}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </aside>
      </div>
    )}
    </>
  );
}
