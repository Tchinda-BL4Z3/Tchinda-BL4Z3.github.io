import React, { useState, useEffect, useCallback } from "react";
import {
  BookOpen,
  Gamepad2,
  Palette,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Grid,
  Layers,
  ArrowUpRight,
  ImageIcon
} from "lucide-react";
import { useLanguage } from "../LanguageContext";

interface TranslatedPassion {
  id: string;
  title: string;
  description: string;
  images?: string[];
}

export default function Passions() {
  const { t } = useLanguage();
  const isFr = t("language") === "FR";

  const [activeCategory, setActiveCategory] = useState<string>("reading");
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [layoutStyle, setLayoutStyle] = useState<"featured" | "grid">("featured");

  const passionsData: TranslatedPassion[] = Array.isArray(t("passions.categories"))
    ? t("passions.categories")
    : [];

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    setCurrentPage(0);
    setLightboxIndex(null);
  };

  const activePassion = passionsData.find((p) => p.id === activeCategory) || passionsData[0];
  const allActiveImages = activePassion?.images || [];

  const handleNextImage = useCallback(() => {
    if (lightboxIndex !== null && allActiveImages.length > 0) {
      setLightboxIndex((prev) => (prev !== null && prev < allActiveImages.length - 1 ? prev + 1 : 0));
    }
  }, [lightboxIndex, allActiveImages]);

  const handlePrevImage = useCallback(() => {
    if (lightboxIndex !== null && allActiveImages.length > 0) {
      setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : allActiveImages.length - 1));
    }
  }, [lightboxIndex, allActiveImages]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNextImage();
      if (e.key === "ArrowLeft") handlePrevImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, handleNextImage, handlePrevImage]);

  const getIconName = (id: string) => {
    if (id === "reading" || id === "lecture" || id === "photo") return "BookOpen";
    if (id === "gaming") return "Gamepad";
    if (id === "anime") return "Palette";
    return id;
  };

  const getPassionIcon = (iconName: string, className?: string) => {
    switch (iconName) {
      case "BookOpen":
        return <BookOpen className={className || "w-5 h-5"} />;
      case "Gamepad":
        return <Gamepad2 className={className || "w-5 h-5"} />;
      case "Palette":
        return <Palette className={className || "w-5 h-5"} />;
      default:
        return <BookOpen className={className || "w-5 h-5"} />;
    }
  };

  const getTabTitle = (id: string, title: string) => {
    if (id === "reading" || id === "lecture" || id === "photo") return isFr ? "Lecture" : "Reading";
    if (id === "gaming") return "Gaming";
    if (id === "anime") return "Anime / Art";
    return title.split(" ")[0];
  };

  const imagesPerPage = layoutStyle === "featured" ? 7 : 8;
  const totalPages = Math.ceil(allActiveImages.length / imagesPerPage) || 1;
  const startIndex = currentPage * imagesPerPage;
  const visibleImages = allActiveImages.slice(startIndex, startIndex + imagesPerPage);

  const prevPage = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const nextPage = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  return (
    <section id="passions" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Positivus Section Header */}
        <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-10 mb-14">
          <h2 className="pv-lime-highlight text-2xl sm:text-3xl lg:text-4xl tracking-tight self-start max-w-full">
            {t("passions.title")}
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#191a23]/80 dark:text-slate-300 max-w-2xl leading-relaxed">
            {t("passions.subtitle")}
          </p>
        </div>

        {/* Overview Selector Cards */}
        <div>
          <div className="md:hidden flex items-center justify-center gap-2 text-[#191a23]/60 dark:text-slate-400 text-xs font-mono mb-4">
            <span>←</span>
            <span>{isFr ? "Glisser les thèmes" : "Swipe themes"}</span>
            <span>→</span>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-6 pb-4 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0 mb-12">
            {passionsData.map((passion) => {
              const iconName = getIconName(passion.id);
              const isTargeted = activeCategory === passion.id;
              const imgCount = passion.images?.length || 0;

              return (
                <div
                  key={passion.id}
                  onClick={() => {
                    handleCategoryChange(passion.id);
                    const showcase = document.getElementById("passions-gallery-showcase");
                    if (showcase) {
                      showcase.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  className={`group pv-card pv-card-interactive p-6 sm:p-7 cursor-pointer flex flex-col justify-between shrink-0 snap-center w-[85vw] max-w-[320px] md:w-auto md:max-w-none transition-colors bg-[#f3f3f3] dark:bg-[#1c1e29] text-[#191a23] dark:text-white ${
                    isTargeted ? "ring-3 ring-[#b9ff66]" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2.5 rounded-xl border border-[#191a23] shrink-0 bg-[#b9ff66] text-[#191a23]">
                          {getPassionIcon(iconName, "w-5 h-5")}
                        </div>
                        <h3 className="font-display font-bold text-lg leading-snug">
                          {passion.title}
                        </h3>
                      </div>

                      <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border border-[#191a23] ${
                        isTargeted ? "bg-[#b9ff66] text-[#191a23]" : "bg-white dark:bg-[#262938] text-[#191a23] dark:text-white"
                      }`}>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <p className="font-sans text-sm leading-relaxed mb-6 text-[#191a23]/80 dark:text-slate-300">
                      {passion.description}
                    </p>
                  </div>

                  {/* Clean unboxed footer */}
                  <div className="pt-4 border-t border-[#191a23]/20 dark:border-white/15 flex items-center justify-between text-xs font-mono text-[#191a23]/75 dark:text-slate-300">
                    <span className="font-semibold tabular-nums">
                      {imgCount} {isFr ? "visuels" : "images"}
                    </span>
                    <span className={`font-bold ${isTargeted ? "bg-[#b9ff66] text-[#191a23] px-2 py-0.5 rounded-[5px]" : ""}`}>
                      {isTargeted ? (isFr ? "Sélectionné" : "Active") : (isFr ? "Explorer" : "Explore")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Showcase Gallery Container */}
        {activePassion && (
          <div
            id="passions-gallery-showcase"
            className="pv-card bg-white dark:bg-[#1c1e29] p-5 sm:p-8"
          >
            {/* Gallery Header Controls */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#191a23]/20 dark:border-white/15">
              
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 sm:p-3 rounded-xl border border-[#191a23] bg-[#b9ff66] text-[#191a23]">
                  {getPassionIcon(getIconName(activeCategory), "w-5 h-5 sm:w-6 sm:h-6")}
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#191a23] dark:text-white">
                      {activePassion.title}
                    </h3>
                    <span aria-hidden="true" className="opacity-50">·</span>
                    <span className="text-xs font-mono font-semibold tabular-nums text-[#191a23]/70 dark:text-slate-300">
                      {allActiveImages.length} {isFr ? "fichiers" : "files"}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-[#191a23]/70 dark:text-slate-400 mt-0.5">
                    {isFr ? "Touchez un visuel pour l'agrandir en plein écran" : "Tap any visual to expand in full-screen lightbox"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
                {/* Category Tabs */}
                <div className="flex bg-[#f3f3f3] dark:bg-[#111218] border border-[#191a23] dark:border-white/25 p-1 rounded-xl gap-1 shrink-0 w-full sm:w-auto overflow-x-auto no-scrollbar">
                  {passionsData.map((passion) => {
                    const iconName = getIconName(passion.id);
                    const isActive = activeCategory === passion.id;
                    return (
                      <button
                        key={passion.id}
                        onClick={() => handleCategoryChange(passion.id)}
                        className={`flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[9px] text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap flex-1 sm:flex-none ${
                          isActive
                            ? "bg-[#b9ff66] text-[#191a23] border border-[#191a23]"
                            : "text-[#191a23] dark:text-slate-300 hover:bg-white dark:hover:bg-white/10 border border-transparent"
                        }`}
                      >
                        {getPassionIcon(iconName, "w-3.5 h-3.5")}
                        <span>{getTabTitle(passion.id, passion.title)}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Layout Switcher */}
                <div className="hidden sm:flex items-center bg-[#f3f3f3] dark:bg-[#111218] border border-[#191a23] dark:border-white/25 p-1 rounded-xl gap-1">
                  <button
                    onClick={() => { setLayoutStyle("featured"); setCurrentPage(0); }}
                    className={`px-3 py-1.5 rounded-[9px] text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                      layoutStyle === "featured"
                        ? "bg-[#191a23] text-[#b9ff66]"
                        : "text-[#191a23] dark:text-slate-300 hover:bg-white dark:hover:bg-white/10"
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>{isFr ? "Vedette" : "Hero"}</span>
                  </button>

                  <button
                    onClick={() => { setLayoutStyle("grid"); setCurrentPage(0); }}
                    className={`px-3 py-1.5 rounded-[9px] text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                      layoutStyle === "grid"
                        ? "bg-[#191a23] text-[#b9ff66]"
                        : "text-[#191a23] dark:text-slate-300 hover:bg-white dark:hover:bg-white/10"
                    }`}
                  >
                    <Grid className="w-3.5 h-3.5" />
                    <span>{isFr ? "Grille" : "Grid"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Photos Container */}
            <div className="relative flex items-center gap-2 sm:gap-4 select-none">
              {totalPages > 1 && (
                <button
                  onClick={prevPage}
                  className="hidden sm:flex w-10 h-10 rounded-full bg-[#f3f3f3] dark:bg-[#262938] border border-[#191a23] dark:border-white/25 hover:bg-[#b9ff66] hover:text-[#191a23] text-[#191a23] dark:text-white transition-colors cursor-pointer items-center justify-center shrink-0"
                  title={isFr ? "Page précédente" : "Previous page"}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <div className="flex-1 w-full overflow-hidden">
                {layoutStyle === "featured" ? (
                  <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 pb-2 pt-1 -mx-2 px-2 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-4 sm:gap-4 auto-rows-[200px]">
                    {visibleImages.map((url, idx) => {
                      const actualIdx = startIndex + idx;
                      const isFirstHero = idx === 0;

                      return (
                        <div
                          key={actualIdx}
                          onClick={() => setLightboxIndex(actualIdx)}
                          className={`group/gallery relative rounded-2xl overflow-hidden border border-[#191a23] dark:border-white/25 bg-[#191a23] cursor-pointer transition-all duration-300 shrink-0 snap-center w-[84vw] max-w-[320px] h-[240px] sm:w-auto sm:max-w-none sm:h-auto ${
                            isFirstHero ? "sm:col-span-2 sm:row-span-2" : "col-span-1 row-span-1"
                          }`}
                        >
                          <img
                            src={url}
                            alt={`${activePassion.title} - ${actualIdx + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/gallery:scale-105"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                          />

                          <div className="hidden sm:flex absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover/gallery:opacity-100 transition-opacity duration-200 flex-col justify-end p-4">
                            <div className="flex items-center justify-between text-white">
                              <div className="flex items-center gap-1.5 text-xs font-mono font-semibold tabular-nums">
                                <ImageIcon className="w-4 h-4 text-[#b9ff66]" />
                                <span>#{String(actualIdx + 1).padStart(2, "0")}</span>
                              </div>
                              <div className="flex items-center gap-1 bg-[#b9ff66] text-[#191a23] px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold">
                                <Maximize2 className="w-3 h-3" />
                                <span>{isFr ? "Agrandir" : "Expand"}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 pb-2 pt-1 -mx-2 px-2 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-4 sm:gap-4">
                    {visibleImages.map((url, idx) => {
                      const actualIdx = startIndex + idx;
                      return (
                        <div
                          key={actualIdx}
                          onClick={() => setLightboxIndex(actualIdx)}
                          className="group/gallery relative rounded-2xl overflow-hidden border border-[#191a23] dark:border-white/25 bg-[#191a23] cursor-pointer transition-all duration-300 shrink-0 snap-center w-[82vw] max-w-[300px] aspect-[4/3] sm:w-auto sm:max-w-none"
                        >
                          <img
                            src={url}
                            alt={`${activePassion.title} - ${actualIdx + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/gallery:scale-105"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                          />

                          <div className="hidden sm:flex absolute inset-0 bg-black/50 opacity-0 group-hover/gallery:opacity-100 transition-opacity duration-200 items-center justify-center">
                            <div className="flex items-center gap-1.5 bg-[#b9ff66] text-[#191a23] border border-[#191a23] px-3 py-1.5 rounded-xl text-xs font-mono font-bold">
                              <Maximize2 className="w-3.5 h-3.5" />
                              <span>{isFr ? "Agrandir" : "Expand"}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {totalPages > 1 && (
                <button
                  onClick={nextPage}
                  className="hidden sm:flex w-10 h-10 rounded-full bg-[#f3f3f3] dark:bg-[#262938] border border-[#191a23] dark:border-white/25 hover:bg-[#b9ff66] hover:text-[#191a23] text-[#191a23] dark:text-white transition-colors cursor-pointer items-center justify-center shrink-0"
                  title={isFr ? "Page suivante" : "Next page"}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Pagination Footer */}
            {totalPages > 1 && (
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#191a23]/20 dark:border-white/15 pt-5 text-xs">
                <div className="font-mono font-semibold tabular-nums text-[#191a23]/75 dark:text-slate-300">
                  {isFr ? `Page ${currentPage + 1} sur ${totalPages}` : `Page ${currentPage + 1} of ${totalPages}`} · {allActiveImages.length} {isFr ? "visuels" : "shots"}
                </div>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }).map((_, pageIdx) => (
                    <button
                      key={pageIdx}
                      onClick={() => setCurrentPage(pageIdx)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer border border-[#191a23] ${
                        currentPage === pageIdx
                          ? "w-8 bg-[#b9ff66]"
                          : "w-2.5 bg-[#f3f3f3] dark:bg-slate-700"
                      }`}
                      aria-label={`Go to page ${pageIdx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2 font-mono font-semibold">
                  <button
                    onClick={prevPage}
                    className="px-3.5 py-1.5 rounded-xl bg-[#f3f3f3] dark:bg-[#262938] border border-[#191a23] dark:border-white/25 hover:bg-[#b9ff66] hover:text-[#191a23] cursor-pointer transition-colors"
                  >
                    ← {isFr ? "Préc." : "Prev"}
                  </button>
                  <button
                    onClick={nextPage}
                    className="px-3.5 py-1.5 rounded-xl bg-[#f3f3f3] dark:bg-[#262938] border border-[#191a23] dark:border-white/25 hover:bg-[#b9ff66] hover:text-[#191a23] cursor-pointer transition-colors"
                  >
                    {isFr ? "Suiv." : "Next"} →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {lightboxIndex !== null && allActiveImages[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-2 sm:p-6 select-none"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full h-full max-h-[92vh] flex flex-col justify-between bg-[#191a23] rounded-[28px] overflow-hidden border-2 border-[#b9ff66] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[#b9ff66] text-[#191a23] border border-[#191a23]">
                  {getPassionIcon(getIconName(activeCategory), "w-4 h-4")}
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm sm:text-base text-white">
                    {activePassion.title}
                  </h4>
                  <span className="text-xs font-mono text-[#b9ff66] tabular-nums">
                    {lightboxIndex + 1} / {allActiveImages.length}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#b9ff66] text-white hover:text-[#191a23] transition-colors cursor-pointer flex items-center justify-center border border-white/20"
                title={isFr ? "Fermer (Échap)" : "Close (Esc)"}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center p-3 sm:p-5 overflow-hidden">
              {allActiveImages.length > 1 && (
                <button
                  onClick={handlePrevImage}
                  className="absolute left-3 sm:left-6 z-20 p-3 rounded-full bg-[#191a23]/80 hover:bg-[#b9ff66] text-white hover:text-[#191a23] border border-white/25 transition-colors cursor-pointer"
                  title={isFr ? "Précédent" : "Previous"}
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              <img
                src={allActiveImages[lightboxIndex]}
                alt={`${activePassion.title} - ${lightboxIndex + 1}`}
                className="max-w-full max-h-[68vh] object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />

              {allActiveImages.length > 1 && (
                <button
                  onClick={handleNextImage}
                  className="absolute right-3 sm:right-6 z-20 p-3 rounded-full bg-[#191a23]/80 hover:bg-[#b9ff66] text-white hover:text-[#191a23] border border-white/25 transition-colors cursor-pointer"
                  title={isFr ? "Suivant" : "Next"}
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            {allActiveImages.length > 1 && (
              <div className="p-3 border-t border-white/15 bg-black/50 flex items-center justify-center gap-2 overflow-x-auto">
                {allActiveImages.map((thumbUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setLightboxIndex(idx)}
                    className={`relative w-14 h-11 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      lightboxIndex === idx
                        ? "border-[#b9ff66] scale-105"
                        : "border-white/20 opacity-50 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={thumbUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
