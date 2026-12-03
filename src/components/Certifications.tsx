import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Award, ArrowUpRight, ShieldCheck, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { Certification } from "../types";
import { useLanguage } from "../LanguageContext";

export default function Certifications() {
  const { language, t } = useLanguage();
  const isFr = language === "FR";
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const certificationsData: Certification[] = t("certifications.list");

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCert(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert]);

  const itemsPerPage = 6;
  const totalPages = Math.ceil(certificationsData.length / itemsPerPage);
  const safestPage = Math.min(currentPage, totalPages || 1);
  const startIndex = (safestPage - 1) * itemsPerPage;
  const paginatedCertifications = certificationsData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section id="certifications" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Positivus Section Header */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-8">
          <div className="flex flex-col xl:flex-row xl:items-center gap-5 xl:gap-8 min-w-0">
            <h2 className="pv-lime-highlight text-[clamp(0.74rem,3.2vw,1.875rem)] xl:text-[1.95rem] px-3 sm:px-4 tracking-tight self-start whitespace-nowrap shrink-0">
              {t("certifications.title")}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#191a23]/80 dark:text-slate-300 max-w-xl leading-relaxed">
              {t("certifications.subtitle")}
            </p>
          </div>

          <div className="font-mono text-xs font-semibold tabular-nums text-[#191a23]/75 dark:text-slate-300 shrink-0" id="certifications-total-badge">
            {certificationsData.length} {isFr ? "certifications" : "certifications"}
          </div>
        </div>

        {/* Top Slide Navigation Bar */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8" id="certifications-pagination">
            <span className="font-mono text-xs font-semibold tabular-nums text-[#191a23]/70 dark:text-slate-300">
              {safestPage} / {totalPages}
            </span>

            <div className="flex flex-wrap items-center gap-2">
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
          </div>
        )}

        {/* Mobile Swipe Indicator */}
        {paginatedCertifications.length > 0 && (
          <div className="md:hidden flex items-center justify-center gap-2 text-[#191a23]/60 dark:text-slate-400 text-xs font-mono mb-4" id="certifications-swipe-indicator">
            <span>←</span>
            <span>{isFr ? "Glisser pour défiler" : "Swipe to navigate"}</span>
            <span>→</span>
          </div>
        )}

        {/* Unified Section Style: White in Light Theme, Black/Dark in Dark Theme — Larger Image on Top, Compact Info Below */}
        <div className="flex md:grid overflow-x-auto md:overflow-visible pb-6 md:pb-0 snap-x snap-mandatory scrollbar-none gap-5 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
          {paginatedCertifications.map((cert) => (
            <div
              key={cert.id}
              className="group pv-card pv-card-interactive bg-white dark:bg-[#1c1e29] text-[#191a23] dark:text-white p-4 sm:p-5 flex flex-col justify-between w-[250px] sm:w-[295px] md:w-auto snap-center shrink-0"
            >
              <div>
                {/* Full Prominent Certificate Image on Top (click to enlarge) */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl border border-[#191a23]/20 dark:border-white/20 bg-white mb-3.5 block cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#b9ff66]"
                  title={isFr ? "Agrandir l'image" : "Enlarge image"}
                  aria-label={isFr ? `Agrandir ${cert.title}` : `Enlarge ${cert.title}`}
                >
                  <img
                    src={cert.image || "/images/diploma.png"}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#191a23]/85 text-[#b9ff66] border border-[#b9ff66]/50 flex items-center justify-center pointer-events-none">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </button>

                {/* Issuer Row */}
                <div className="flex items-center justify-between gap-2.5 mb-1.5">
                  <p className="font-mono text-[11px] text-[#191a23]/70 dark:text-[#b9ff66] font-bold truncate">
                    {cert.issuer}
                  </p>

                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-[#191a23] dark:bg-[#b9ff66] text-[#b9ff66] dark:text-[#191a23] hover:bg-[#b9ff66] hover:text-[#191a23] dark:hover:bg-white border border-[#191a23] flex items-center justify-center shrink-0 transition-colors"
                      title={t("certifications.verify_button") || (isFr ? "Vérifier" : "Verify")}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="w-8 h-8 rounded-full bg-[#f3f3f3] dark:bg-white/10 text-[#191a23] dark:text-white border border-[#191a23] dark:border-white/25 flex items-center justify-center shrink-0">
                      <Award className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                {/* Clean Unboxed Certification Title */}
                <h3 className="font-display font-bold text-base sm:text-lg text-[#191a23] dark:text-white leading-snug mb-2.5">
                  {cert.title}
                </h3>

                {/* Body metadata (clean unboxed text) */}
                <div className="space-y-1 text-xs text-[#191a23]/80 dark:text-slate-300">
                  <div className="flex items-center gap-1.5 font-semibold text-[#191a23] dark:text-white">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#191a23] dark:text-[#b9ff66] shrink-0" />
                    <span>{t("certifications.verified") || (isFr ? "Vérifié" : "Verified")}</span>
                    {cert.date ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[11px] tabular-nums">{cert.date}</span>
                      </>
                    ) : null}
                  </div>
                  {cert.credentialId && (
                    <div className="text-[11px] font-mono text-[#191a23]/70 dark:text-slate-400 break-all">
                      ID: <span className="select-all font-bold text-[#191a23] dark:text-slate-200">{cert.credentialId}</span>
                    </div>
                  )}
                </div>
              </div>

              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-[#191a23] bg-[#191a23] dark:bg-[#b9ff66] hover:bg-[#b9ff66] dark:hover:bg-white text-[#b9ff66] dark:text-[#191a23] hover:text-[#191a23] font-semibold text-xs transition-colors cursor-pointer"
                >
                  <span>{t("certifications.verify_button") || (isFr ? "Vérifier la certification" : "Verify Certification")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>

      </div>

      {/* Enlarged Certificate Image Lightbox (Image Only, Portal above Navbar) */}
      {selectedCert &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] w-full h-full bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCert(null);
              }}
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[10000] w-10 h-10 rounded-full bg-black/75 hover:bg-[#b9ff66] text-white hover:text-[#191a23] border border-white/30 flex items-center justify-center cursor-pointer transition-colors shadow-lg"
              aria-label={isFr ? "Fermer" : "Close"}
              title={isFr ? "Fermer" : "Close"}
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={selectedCert.image || "/images/diploma.png"}
              alt={selectedCert.title}
              onClick={(e) => e.stopPropagation()}
              className="block max-h-[85vh] max-w-[90vw] w-auto h-auto object-contain m-auto rounded-xl shadow-2xl cursor-default select-none"
              referrerPolicy="no-referrer"
            />
          </div>,
          document.body
        )}
    </section>
  );
}
