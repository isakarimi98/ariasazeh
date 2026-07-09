import React from "react";
import { motion } from "motion/react";
import { SERVICES_DATA, ServiceItem } from "../types";
import { Wrench, Flame, Settings, Cpu, Users, ShieldAlert, ArrowLeft } from "lucide-react";

// Mapping string names to actual Lucide component instances
const iconMap: Record<string, React.ComponentType<any>> = {
  Wrench: Wrench,
  Flame: Flame,
  Settings: Settings,
  Cpu: Cpu,
  Users: Users,
};

interface ServicesSectionProps {
  setActiveTab: (tab: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ setActiveTab }) => {
  return (
    <section className="py-16 bg-slate-50 min-h-screen" id="services-page-root">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold text-brand-orange-500 tracking-wider uppercase bg-brand-orange-500/10 px-4 py-1.5 rounded-full border border-brand-orange-500/20">
            خدمات مهندسی و صنعتی شرکت
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900" id="services-title">
            تخصص ما در هیدرولیک و مکانیک صنعتی
          </h1>
          <div className="w-16 h-1 bg-brand-orange-500 mx-auto rounded-full"></div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            شرکت آریا سازه دلاوران صنعت مجهز به پیشرفته‌ترین ابزارآلات و تکنسین‌های کارآزموده جهت تضمین بالاترین کیفیت سرویس‌دهی به واحدهای گازی و پتروشیمی است.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
          {SERVICES_DATA.map((service: ServiceItem, index: number) => {
            const IconComponent = iconMap[service.iconName] || Wrench;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl border border-slate-100 shadow-xs hover:shadow-xl hover:border-blue-500/20 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                id={`service-card-${service.id}`}
              >
                {/* Visual Header */}
                <div className="p-8">
                  {/* Icon Frame */}
                  <div className="w-14 h-14 rounded-2xl bg-brand-blue-50/80 text-brand-blue-500 flex items-center justify-center mb-6 group-hover:bg-brand-blue-500 group-hover:text-white transition-all duration-300">
                    <IconComponent className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-blue-500 transition-colors duration-200">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="w-full h-px bg-slate-100 mb-6"></div>

                  {/* Bullet Details */}
                  <ul className="space-y-3" id={`service-details-list-${service.id}`}>
                    {service.details.map((detail, dIndex) => (
                      <li key={dIndex} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                        <span className="w-1.5 h-1.5 bg-brand-orange-500 rounded-full mt-2 shrink-0"></span>
                        <span className="leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer Interaction */}
                <div className="p-6 bg-slate-50/50 border-t border-slate-100 group-hover:bg-slate-50 transition-colors duration-200">
                  <button
                    onClick={() => setActiveTab("contact")}
                    className="flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-blue-500 hover:text-brand-orange-500 transition-colors duration-200 cursor-pointer"
                  >
                    <span>مشاوره و درخواست خدمات</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Banner with info */}
        <div className="mt-16 bg-brand-blue-500 rounded-3xl text-white p-8 sm:p-12 relative overflow-hidden shadow-xl" id="services-cta-banner">
          <div className="absolute inset-0 bg-slate-950/20 z-0"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-right md:text-right">
            <div className="space-y-3 max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-black text-brand-orange-500">آیا نیاز به تجهیزات و اکیپ فنی در محل پروژه دارید؟</h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                شرکت آریا سازه دلاوران صنعت در کوتاه‌ترین زمان ممکن، کلیه تجهیزات کالیبره‌شده هیدرولیکی به همراه کادر فنی و مهندسی مجرب را به پروژه‌ها، پالایشگاه‌ها و صنایع نفت و گاز پارس جنوبی در سراسر استان‌های جنوبی اعزام می‌کند.
              </p>
            </div>
            
            <button
              onClick={() => setActiveTab("contact")}
              className="bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-bold text-sm sm:text-base py-3.5 px-8 rounded-xl shadow-md transition-all duration-200 cursor-pointer shrink-0"
              id="services-cta-btn"
            >
              تماس فوری با کارشناسان ما
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
