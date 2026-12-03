import React, { useState } from "react";
import { Briefcase, GraduationCap, MapPin, Calendar, Plus, Minus } from "lucide-react";
import { EducationExperience } from "../types";
import { useLanguage } from "../LanguageContext";

export default function About() {
  const [filter, setFilter] = useState<"all" | "work" | "education">("all");
  const [expandedId, setExpandedId] = useState<string | null>("edu-1");
  const { t } = useLanguage();
  const isFr = t("language") === "FR";

  const timelineData: EducationExperience[] = t("about.timeline");

  const filteredTimeline = timelineData.filter(
    (item) => filter === "all" || item.type === filter
  );

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="parcours" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Positivus Section Header */}
        <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-10 mb-14">
          <h2 className="pv-lime-highlight text-2xl sm:text-3xl lg:text-4xl tracking-tight self-start max-w-full">
            {t("about.title")}
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#191a23]/80 dark:text-slate-300 max-w-xl leading-relaxed">
            {t("about.subtitle")}
          </p>
        </div>

        {/* Unified Section Style: Crisp White Cards (#FFFFFF / dark #1c1e29) with Lime Badges */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Identity Card (Same White + Lime style as all elements in About) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="pv-card bg-white dark:bg-[#1c1e29] text-[#191a23] dark:text-white p-7 sm:p-8">
              <div className="mb-5">
                <span className="inline-block bg-[#b9ff66] text-[#191a23] border border-[#191a23] font-display font-bold text-lg px-3 py-1 rounded-[8px]">
                  {t("about.identity_title")}
                </span>
              </div>

              <p className="font-sans text-sm sm:text-[15px] text-[#191a23]/85 dark:text-slate-200 leading-relaxed mb-4">
                {t("about.identity_p1")}
              </p>
              <p className="font-sans text-sm sm:text-[15px] text-[#191a23]/85 dark:text-slate-200 leading-relaxed mb-6">
                {t("about.identity_p2")}
              </p>

              <div className="pt-5 border-t border-[#191a23]/20 dark:border-white/15 space-y-3 text-sm">
                <div className="flex justify-between items-start gap-3">
                  <span className="font-mono text-xs text-[#191a23]/65 dark:text-slate-400 shrink-0">{t("about.statut_label")}</span>
                  <span className="font-semibold text-right text-[#191a23] dark:text-[#b9ff66]">{t("about.statut_value")}</span>
                </div>
                <div className="flex justify-between items-center gap-3">
                  <span className="font-mono text-xs text-[#191a23]/65 dark:text-slate-400 shrink-0">{t("about.localisation_label")}</span>
                  <span className="font-medium text-right">{t("about.localisation_value")}</span>
                </div>
                <div className="flex justify-between items-center gap-3">
                  <span className="font-mono text-xs text-[#191a23]/65 dark:text-slate-400 shrink-0">{t("about.dispo_label")}</span>
                  <span className="inline-block bg-[#b9ff66] text-[#191a23] px-2 py-0.5 rounded-[6px] font-bold text-xs text-right">
                    {t("about.dispo_value")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Uniform White + Lime Accordion Timeline */}
          <div className="lg:col-span-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#191a23] dark:text-white">
                {t("about.timeline_title")}
              </h3>
              
              {/* Filter Tabs */}
              <div className="flex items-center gap-1.5 p-1 bg-white dark:bg-[#1c1e29] border border-[#191a23] dark:border-white/25 rounded-xl self-start sm:self-auto">
                {(["all", "work", "education"] as const).map((key) => {
                  const label =
                    key === "all"
                      ? t("about.filter_all")
                      : key === "work"
                      ? t("about.filter_work")
                      : t("about.filter_edu");
                  const isActive = filter === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setFilter(key)}
                      className={`px-3.5 py-1.5 rounded-[9px] text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        isActive
                          ? "bg-[#b9ff66] text-[#191a23] border border-[#191a23]"
                          : "text-[#191a23] dark:text-slate-300 hover:bg-[#f3f3f3] dark:hover:bg-white/10 border border-transparent"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accordion Stack (Every item uses the exact same White + Lime card design) */}
            <div className="space-y-5">
              {filteredTimeline.map((item, index) => {
                const isOpen = expandedId === item.id || (expandedId === null && index === 0);
                const stepNum = String(index + 1).padStart(2, "0");

                return (
                  <div
                    key={item.id}
                    className="pv-card bg-white dark:bg-[#1c1e29] text-[#191a23] dark:text-white p-6 sm:p-8 transition-all duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggle(item.id)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                        <span className="font-display font-bold text-2xl sm:text-3xl tabular-nums shrink-0 leading-none bg-[#b9ff66] text-[#191a23] border border-[#191a23] px-3 py-2 rounded-xl">
                          {stepNum}
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-display font-bold text-lg sm:text-xl leading-snug">
                            {item.title}
                          </h4>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm mt-1 text-[#191a23]/75 dark:text-slate-300">
                            <span className="inline-flex items-center gap-1 font-semibold">
                              {item.type === "work" ? <Briefcase className="w-3.5 h-3.5" /> : <GraduationCap className="w-3.5 h-3.5" />}
                              {item.organization}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                              <Calendar className="w-3.5 h-3.5" />
                              {item.duration}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {item.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#191a23] flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#b9ff66] text-[#191a23]"
                            : "bg-[#f3f3f3] dark:bg-[#2a2d3d] text-[#191a23] dark:text-white"
                        }`}
                        aria-label={isOpen ? (isFr ? "Réduire" : "Collapse") : (isFr ? "Déplier" : "Expand")}
                      >
                        {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-6 pt-6 border-t border-[#191a23]/20 dark:border-white/15">
                        <ul className="space-y-2.5">
                          {item.description.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex gap-3 text-sm sm:text-base text-[#191a23]/85 dark:text-slate-200 leading-relaxed items-start">
                              <span className="mt-2 w-2 h-2 bg-[#b9ff66] border border-[#191a23] rounded-full shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredTimeline.length === 0 && (
                <div className="pv-card bg-white dark:bg-[#1c1e29] text-center py-8 text-sm text-[#191a23]/65 dark:text-slate-300">
                  {t("about.empty_timeline")}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
