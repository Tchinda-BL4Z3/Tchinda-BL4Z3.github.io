import React, { useState } from "react";
import Navbar from "./components/Navbar";
import AnimatedSquareBackground from "./components/AnimatedSquareBackground";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Blog from "./components/Blog";
import Passions from "./components/Passions";
import Contact from "./components/Contact";
import ChatAI from "./components/ChatAI";
import CVPage from "./components/CVPage";
import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import aiBotIcon from "./assets/images/chat_bar_icon_transparent.png";

export default function App() {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState("accueil");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isViewingCV, setIsViewingCV] = useState(false);

  const handleOpenChat = () => {
    setIsChatOpen(true);
  };

  const handleScrollToProjects = () => {
    setActiveSection("projets");

    if (isViewingCV) {
      setIsViewingCV(false);
      setTimeout(() => {
        const element = document.getElementById("projets");
        if (element) {
          const offset = 88;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const offsetPosition = elementRect - bodyRect - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      }, 50);
      return;
    }

    const element = document.getElementById("projets");
    if (element) {
      const offset = 88;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const isFr = t("language") === "FR";

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white dark:bg-[#111218] text-[#191a23] dark:text-[#f5f5f7] antialiased flex flex-col justify-between">
      
      {/* Subtle architectural dot background */}
      <AnimatedSquareBackground />

      {/* Main Navigation Header */}
      {!isViewingCV && (
        <Navbar
          onChatOpen={handleOpenChat}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          isViewingCV={isViewingCV}
          onCloseCV={() => setIsViewingCV(false)}
        />
      )}

      {/* Content sections flow */}
      <main className="relative z-10 flex-grow">
        {isViewingCV ? (
          <CVPage onBack={() => { setIsViewingCV(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
        ) : (
          <>
            <Hero
              onChatOpen={handleOpenChat}
              onProjectsClick={handleScrollToProjects}
              onViewCV={() => { setIsViewingCV(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            />
            <About />
            <Projects />
            <Skills />
            <Certifications />
            <Blog />
            <Passions />
            <Contact />
          </>
        )}
      </main>

      {/* Positivus Dark Rounded Footer */}
      {!isViewingCV && (
        <footer className="relative z-10 px-4 sm:px-6 lg:px-8 pt-6">
          <div className="max-w-7xl mx-auto bg-[#191a23] dark:bg-[#090a0f] text-white rounded-t-[36px] border-t border-x border-[#191a23] dark:border-white/15 px-6 sm:px-10 lg:px-14 py-12">
            
            {/* Top row: Brand, Nav Links, Social Icons */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-10 border-b border-white/15">
              <div className="flex items-center gap-2.5">
                <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0">
                  <path
                    d="M14 0L17.6 10.4L28 14L17.6 17.6L14 28L10.4 17.6L0 14L10.4 10.4L14 0Z"
                    fill="#b9ff66"
                  />
                </svg>
                <span className="font-display font-bold text-xl text-white select-none">
                  Pierre<span className="text-[#b9ff66]">.dev</span>
                </span>
              </div>

              <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-white/90">
                <button
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    setActiveSection("accueil");
                  }}
                  className="hover:text-[#b9ff66] underline underline-offset-4 cursor-pointer transition-colors"
                >
                  {t("footer.nav_top")}
                </button>
                <a href="#parcours" className="hover:text-[#b9ff66] underline underline-offset-4 transition-colors">{isFr ? "Parcours" : "Profile"}</a>
                <a href="#projets" className="hover:text-[#b9ff66] underline underline-offset-4 transition-colors">{isFr ? "Projets" : "Projects"}</a>
                <a href="#certifications" className="hover:text-[#b9ff66] underline underline-offset-4 transition-colors">{isFr ? "Certifications" : "Certifications"}</a>
                <a href="#blog" className="hover:text-[#b9ff66] underline underline-offset-4 transition-colors">Blog</a>
                <a href="#contact" className="hover:text-[#b9ff66] underline underline-offset-4 transition-colors">Contact</a>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/Tchinda-BL4Z3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white text-[#191a23] hover:bg-[#b9ff66] flex items-center justify-center transition-colors"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/tchinda-fogang-pierre-legrand-869330350/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white text-[#191a23] hover:bg-[#b9ff66] flex items-center justify-center transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:pierre.tchinda@facsciences-uy1.cm"
                  className="w-9 h-9 rounded-full bg-white text-[#191a23] hover:bg-[#b9ff66] flex items-center justify-center transition-colors"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Middle row: Lime contact badge & info */}
            <div className="py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/15">
              <div className="space-y-2.5 text-sm text-white/85">
                <span className="inline-block bg-[#b9ff66] text-[#191a23] font-display font-bold text-sm px-2.5 py-0.5 rounded-[6px]">
                  {isFr ? "Me contacter :" : "Contact us:"}
                </span>
                <p>Email : pierre.tchinda@facsciences-uy1.cm</p>
                <p>{t("footer.univ")}</p>
              </div>
              <p className="text-sm text-white/75 max-w-md">
                {t("footer.descr")}
              </p>
            </div>

            {/* Bottom copyright row */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
              <p>© {new Date().getFullYear()} Pierre Tchinda. {t("footer.rights")}</p>
              <button
                onClick={handleOpenChat}
                className="text-[#b9ff66] hover:underline font-medium cursor-pointer"
              >
                {isFr ? "Ouvrir l'Assistant Recruteur" : "Open Recruiter AI Assistant"}
              </button>
            </div>

          </div>
        </footer>
      )}

      {/* Floating Positivus AI Assistant Button */}
      {!isChatOpen && !isViewingCV && (
        <button
          onClick={handleOpenChat}
          className="fixed bottom-6 right-6 z-40 px-3.5 py-2.5 bg-[#191a23] hover:bg-[#b9ff66] text-[#b9ff66] hover:text-[#191a23] rounded-2xl border-2 border-[#191a23] dark:border-[#b9ff66] shadow-[0_4px_0_#b9ff66] hover:shadow-[0_4px_0_#191a23] transition-all cursor-pointer group flex items-center gap-2.5 active:translate-y-0.5"
          title={isFr ? "Discuter avec l'IA de Pierre" : "Chat with Pierre's AI"}
        >
          <img
            src={aiBotIcon}
            alt="AI Assistant"
            referrerPolicy="no-referrer"
            className="w-8 h-8 object-contain shrink-0"
          />
          <span className="font-display font-bold text-xs hidden sm:inline-block whitespace-nowrap">
            {isFr ? "Assistant IA" : "AI Assistant"}
          </span>
        </button>
      )}

      {/* Real-time recruitment agent AI bot chat */}
      <ChatAI
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

    </div>
  );
}
