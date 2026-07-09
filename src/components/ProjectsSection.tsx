import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS_DATA, ProjectItem } from "../types";
import { Briefcase, Calendar, MapPin, Search, ArrowUpRight } from "lucide-react";

export const ProjectsSection: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string>("همه");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const years = ["همه", "۱۴۰۱", "۱۴۰۰", "۱۳۹۹"];

  // Mapping English/Persian years for proper filtering
  const matchesYear = (projYear: string, selected: string) => {
    if (selected === "همه") return true;
    return projYear.includes(selected) || 
           (selected === "۱۴۰۱" && (projYear === "1401" || projYear === "۱۴۰۱")) ||
           (selected === "۱۴۰۰" && (projYear === "1400" || projYear === "۱۴۰۰")) ||
           (selected === "۱۳۹۹" && (projYear === "1399" || projYear === "۱۳۹۹"));
  };

  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    const yearMatch = matchesYear(proj.year, selectedYear);
    const searchMatch = 
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase());
    return yearMatch && searchMatch;
  });

  return (
    <section className="py-16 bg-slate-100 min-h-screen" id="projects-page-root">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12" id="projects-section-header">
          <div className="mb-6">
            <span className="inline-flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-brand-orange-500 bg-brand-orange-500/10 px-6 py-2.5 rounded-full border border-brand-orange-500/25 shadow-sm hover:bg-brand-orange-500/15 transition-all duration-300 select-none">
              <span className="w-2 h-2 rounded-full bg-brand-orange-500 animate-pulse"></span>
              کارنامه عملیاتی شرکت
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4" id="projects-title">
            پروژه‌های کلان انجام شده
          </h1>
          <div className="w-16 h-1 bg-brand-orange-500 mx-auto rounded-full mb-4"></div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            گوشه‌ای از افتخارات و خدمات مهندسی ارائه‌شده در دوره‌های حساس تعمیرات اساسی (اورهال) و بهره‌برداری فازهای مختلف مجتمع بزرگ گازی پارس جنوبی.
          </p>
        </div>

        {/* Filter and Search Bar Container */}
        <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200/60 mb-10 flex flex-col md:flex-row gap-4 justify-between items-center" id="projects-filter-bar">
          
          {/* Year Buttons */}
          <div className="flex flex-wrap gap-2 items-center" id="year-filters">
            <span className="text-xs sm:text-sm text-slate-500 ml-2 font-medium">فیلتر بر اساس سال:</span>
            {years.map((y) => (
              <button
                key={y}
                onClick={() => setSelectedYear(y)}
                className={`px-4.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  selectedYear === y
                    ? "bg-brand-blue-500 text-white shadow-sm"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-brand-blue-500"
                }`}
              >
                {y}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80" id="project-search-container">
            <input
              type="text"
              placeholder="جستجو در نام پروژه، موقعیت..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-10 py-2 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-blue-500/50 bg-slate-50/50 text-slate-800"
              style={{ direction: "rtl", textAlign: "right" }}
            />
            <Search className="absolute right-3 top-2.5 h-4 w-4 text-slate-400" />
          </div>

        </div>

        {/* Projects Grid with Animations */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="projects-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj: ProjectItem) => (
              <motion.div
                layout
                key={proj.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                id={`project-card-${proj.id}`}
              >
                {/* Visual Area */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    id={`project-card-img-${proj.id}`}
                  />
                  {/* Decorative Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                  
                  {/* Year Tag Floating */}
                  <div className="absolute top-4 right-4 bg-brand-orange-500 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg shadow-md border border-brand-orange-600 font-mono">
                    سال {proj.year}
                  </div>
                </div>

                {/* Info Area */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Badge Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2.5 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Project Title */}
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-brand-blue-500 transition-colors duration-200">
                      {proj.title}
                    </h3>

                    {/* Location Metadata */}
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <MapPin className="w-4 h-4 text-brand-orange-500 shrink-0" />
                      <span className="truncate">{proj.location}</span>
                    </div>

                    {/* Detailed Description */}
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {proj.description}
                    </p>
                  </div>

                  <div className="w-full h-px bg-slate-100 my-6"></div>

                  {/* Footer Stats/Interaction */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>تکمیل شده</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-blue-500 group-hover:text-brand-orange-500 transition-colors duration-200">
                      <span>مشاهده جزئیات فنی</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/60 max-w-xl mx-auto" id="projects-empty-state">
            <Briefcase className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-800">هیچ پروژه‌ای پیدا نشد</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              جستجو یا فیلتر سال را تغییر دهید تا پروژه‌های دیگر نمایش داده شوند.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
