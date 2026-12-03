import React, { useState } from "react";
import { Github, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Project } from "../types";
import { useLanguage } from "../LanguageContext";

export default function Projects() {
  const { language, t } = useLanguage();
  const isFr = language === "FR";
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const projectsData: (Project & { image: string })[] = t("projects.list");

  const filteredProjects = selectedCategory === "Tous"
    ? projectsData
    : projectsData.filter((item) => {
        if (selectedCategory === "Fullstack") {
          return item.category === "Fullstack" || item.techStack.includes("Node.js") || item.techStack.includes("Express") || item.techStack.includes("Firebase");
        }
        const mappedCat = t(`projects.categories.${item.category}`);
        return item.category === selectedCategory || mappedCat === selectedCategory;
      });

  const categories = [
    t("projects.categories.Tous"),
    t("projects.categories.Web"),
    t("projects.categories.Mobile"),
    t("projects.categories.Impact Social"),
    t("projects.categories.Fullstack")
  ];

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const safestPage = Math.min(currentPage, totalPages || 1);
  const startIndex = (safestPage - 1) * itemsPerPage;
  const paginatedProjects = filteredProjects.slice(startIndex, startIndex + itemsPerPage);

  const handleCategoryChange = (cat: string) => {
    if (cat === t("projects.categories.Tous")) {
      setSelectedCategory("Tous");
    } else if (cat === t("projects.categories.Web")) {
      setSelectedCategory("Web");
    } else if (cat === t("projects.categories.Mobile")) {
      setSelectedCategory("Mobile");
    } else if (cat === t("projects.categories.Impact Social")) {
      setSelectedCategory("Impact Social");
    } else if (cat === t("projects.categories.Fullstack")) {
      setSelectedCategory("Fullstack");
    } else {
      setSelectedCategory(cat);
    }
    setCurrentPage(1);
  };

  return (
    <section id="projets" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Positivus Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-14">
          <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-10 min-w-0">
            <h2 className="pv-lime-highlight text-2xl sm:text-3xl lg:text-4xl tracking-tight self-start max-w-full">
              {t("projects.title")}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#191a23]/80 dark:text-slate-300 max-w-xl leading-relaxed">
              {t("projects.subtitle")}
            </p>
          </div>

          <div className="font-mono text-xs font-semibold tabular-nums text-[#191a23]/75 dark:text-slate-300 shrink-0" id="projects-total-badge">
            <span>{projectsData.length} {isFr ? "projets" : "projects"}</span>
            {filteredProjects.length !== projectsData.length && (
              <>
                <span className="mx-1.5">·</span>
                <span>{filteredProjects.length} {isFr ? "filtrés" : "filtered"}</span>
              </>
            )}
          </div>
        </div>

        {/* Top Bar: Category Filter + Slide Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat: string) => {
              const mappedSelected = selectedCategory === "Tous" ? t("projects.categories.Tous") : selectedCategory;
              const isSelected = mappedSelected === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition-all border whitespace-nowrap ${
                    isSelected
                      ? "bg-[#b9ff66] text-[#191a23] border-[#191a23] shadow-[0_3px_0_#191a23]"
                      : "bg-white dark:bg-[#1c1e29] text-[#191a23] dark:text-white border-[#191a23] dark:border-white/25 hover:bg-[#b9ff66] hover:text-[#191a23]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center gap-2 shrink-0" id="projects-pagination">
              <button
                type="button"
                onClick={() => setCurrentPage((prev) => (prev > 1 ? prev - 1 : totalPages))}
                className="w-8 h-8 inline-flex items-center justify-center rounded-xl border border-[#191a23] dark:border-white/25 bg-white dark:bg-[#1c1e29] text-[#191a23] dark:text-white hover:bg-[#b9ff66] hover:text-[#191a23] cursor-pointer transition-colors"
                aria-label={isFr ? "Slide précédent" : "Previous slide"}
                title={isFr ? "Précédent" : "Previous"}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, idx) => {
                  const pNum = idx + 1;
                  const isCurrent = pNum === safestPage;
                  return (
                    <button
                      key={pNum}
                      type="button"
                      onClick={() => setCurrentPage(pNum)}
                      aria-label={`${isFr ? "Page" : "Slide"} ${pNum}`}
                      className={`w-8 h-8 rounded-xl text-xs font-bold font-mono tabular-nums transition-all border cursor-pointer flex items-center justify-center ${
                        isCurrent
                          ? "bg-[#b9ff66] border-[#191a23] text-[#191a23] shadow-[0_2px_0_#191a23]"
                          : "bg-white dark:bg-[#1c1e29] border-[#191a23] dark:border-white/25 text-[#191a23] dark:text-white hover:bg-[#b9ff66] hover:text-[#191a23]"
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCurrentPage((prev) => (prev < totalPages ? prev + 1 : 1))}
                className="w-8 h-8 inline-flex items-center justify-center rounded-xl border border-[#191a23] dark:border-white/25 bg-white dark:bg-[#1c1e29] text-[#191a23] dark:text-white hover:bg-[#b9ff66] hover:text-[#191a23] cursor-pointer transition-colors"
                aria-label={isFr ? "Slide suivant" : "Next slide"}
                title={isFr ? "Suivant" : "Next"}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Swipe Tip */}
        {filteredProjects.length > 0 && (
          <div className="md:hidden flex items-center justify-center gap-2 text-[#191a23]/60 dark:text-slate-400 text-xs font-mono mb-4" id="projects-swipe-indicator">
            <span>←</span>
            <span>{isFr ? "Glisser pour défiler" : "Swipe to navigate"}</span>
            <span>→</span>
          </div>
        )}

        {/* Unified Section Style: White in Light Theme, Deep Charcoal/Black in Dark Theme */}
        <div className="flex md:grid overflow-x-auto md:overflow-visible pb-6 md:pb-0 snap-x snap-mandatory scrollbar-none gap-5 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
          {paginatedProjects.map((project) => (
            <div
              key={project.id}
              className="group pv-card pv-card-interactive bg-white dark:bg-[#1c1e29] text-[#191a23] dark:text-white flex flex-col justify-between p-4 sm:p-5 w-[250px] sm:w-[295px] md:w-auto snap-center shrink-0"
            >
              <div>
                {/* Category text kicker */}
                <div className="text-[11px] font-mono font-semibold mb-1.5 text-[#191a23]/70 dark:text-[#b9ff66]">
                  {t(`projects.categories.${project.category}`)}
                </div>

                {/* Clean Unboxed Title */}
                <h3 className="font-display font-bold text-lg leading-snug mb-3 text-[#191a23] dark:text-white">
                  {project.title}
                </h3>

                {/* Larger Framed Thumbnail */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#191a23]/20 dark:border-white/20 bg-[#f3f3f3] dark:bg-[#111218] mb-3.5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Description */}
                <p className="font-sans text-xs sm:text-[13px] leading-relaxed mb-4 line-clamp-3 text-[#191a23]/80 dark:text-white/85">
                  {project.description}
                </p>
              </div>

              {/* Footer: Unboxed Tech Stack + Circular Arrow Actions */}
              <div className="pt-3 border-t border-[#191a23]/15 dark:border-white/15 flex items-end justify-between gap-3">
                <div className="text-[11px] font-mono leading-relaxed text-[#191a23]/75 dark:text-[#b9ff66]">
                  {project.techStack.join(" · ")}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full flex items-center justify-center border border-[#191a23] dark:border-white/25 bg-[#f3f3f3] dark:bg-white/10 text-[#191a23] dark:text-white hover:bg-[#b9ff66] hover:text-[#191a23] transition-colors"
                      title="GitHub"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full flex items-center justify-center border border-[#191a23] bg-[#191a23] dark:bg-[#b9ff66] text-[#b9ff66] dark:text-[#191a23] hover:bg-[#b9ff66] hover:text-[#191a23] dark:hover:bg-white transition-colors"
                      title={isFr ? "Voir la démo" : "View Demo"}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredProjects.length === 0 && (
            <div className="col-span-full text-center py-12 text-sm text-[#191a23]/60 dark:text-slate-400">
              {t("projects.empty")}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
