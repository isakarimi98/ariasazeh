import React from "react";
import { motion } from "motion/react";
import { COMPANY_DATA, IMAGES } from "../types";
import { Wrench, Shield, Users, Award, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

interface HeroProps {
  setActiveTab: (tab: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ setActiveTab }) => {
  return (
    <div className="flex flex-col min-h-screen" id="homepage-root">
      
      {/* SECTION 1: HERO OVERLAY BLOCK */}
      <section className="relative bg-slate-950 text-white overflow-hidden py-16 lg:py-28" id="hero-banner-section">
        {/* Background Refinery Image with Deep Overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.hero}
            alt="Refinery background"
            className="w-full h-full object-cover object-center opacity-35 scale-105"
            referrerPolicy="no-referrer"
            id="hero-bg-img"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/40 to-slate-950/90"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left / Right text based on RTL */}
            <div className="lg:col-span-8 flex flex-col items-start text-right space-y-6" id="hero-text-container">
              
              {/* Badges */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap items-center gap-2"
                id="hero-badges"
              >
                <span className="bg-brand-orange-500/90 text-white font-semibold text-xs px-3.5 py-1.5 rounded-full border border-brand-orange-600 shadow-sm">
                  {COMPANY_DATA.type}
                </span>
                <span className="bg-slate-800/80 backdrop-blur-xs text-brand-gold-500 font-semibold text-xs px-3.5 py-1.5 rounded-full border border-slate-700">
                  شماره ثبت: {COMPANY_DATA.regNumber}
                </span>
                <span className="bg-blue-950/80 backdrop-blur-xs text-blue-300 font-semibold text-xs px-3.5 py-1.5 rounded-full border border-blue-800">
                  فازهای پارس جنوبی
                </span>
              </motion.div>

              {/* Main Bold Display Wording */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight"
                id="hero-main-title"
              >
                {COMPANY_DATA.specialityText}
              </motion.h1>

              {/* Exact Description Text from User */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed font-normal max-w-3xl"
                id="hero-exact-paragraph"
              >
                {COMPANY_DATA.aboutText}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4"
                id="hero-cta-group"
              >
                <button
                  onClick={() => setActiveTab("services")}
                  className="flex items-center justify-center gap-2 bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-lg shadow-brand-orange-500/20 transition-all duration-200 cursor-pointer"
                  id="hero-btn-services"
                >
                  <span>خدمات مهندسی و فنی</span>
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveTab("projects")}
                  className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-base px-8 py-3.5 rounded-xl border border-slate-700 hover:border-slate-600 transition-all duration-200 cursor-pointer"
                  id="hero-btn-projects"
                >
                  <span>پروژه‌های انجام شده</span>
                  <ArrowUpRight className="w-5 h-5 text-slate-400" />
                </button>
              </motion.div>

            </div>

            {/* Industrial Interactive Banner Visual inside Hero */}
            <div className="lg:col-span-4 hidden lg:flex justify-center" id="hero-badge-visual-container">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative bg-slate-900/85 backdrop-blur-md p-8 rounded-3xl border border-slate-800 shadow-2xl flex flex-col items-center text-center space-y-6 w-full max-w-xs"
                id="hero-floating-card"
              >
                <Logo showText={false} className="w-24 h-24" lightMode={true} />
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">کیفیت و دقت صنعتی</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    مجهز به آچارهای ترکمتر پیشرفته هاینورس و کادر فنی باسابقه بالا در صنعت پتروشیمی.
                  </p>
                </div>
                <div className="w-full h-px bg-slate-800"></div>
                <div className="flex justify-around w-full text-center">
                  <div>
                    <span className="block text-2xl font-extrabold text-brand-gold-500 font-mono" style={{ direction: "ltr" }}>10+</span>
                    <span className="text-[10px] text-slate-400">سال سابقه</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-extrabold text-brand-gold-500 font-mono" style={{ direction: "ltr" }}>4514</span>
                    <span className="text-[10px] text-slate-400">شماره ثبت</span>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: CORE HIGHLIGHTS CARD GRID */}
      <section className="py-16 bg-slate-50" id="homepage-highlights-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900" id="highlights-title">
              چرا شرکت آریا سازه دلاوران صنعت؟
            </h2>
            <div className="w-16 h-1 bg-brand-orange-500 mx-auto rounded-full"></div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              با تکیه بر نیروی انسانی متخصص، تجهیزات کامل و ایمنی بالا در قلب صنایع نفت، گاز و پتروشیمی کشور (پارس جنوبی) آماده همکاری هستیم.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="highlights-grid">
            
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col items-start text-right space-y-4" id="highlight-1">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-brand-blue-500">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">کادر مجرب و باسابقه</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                بهره‌گیری از مهندسان و تکنسین‌های مکانیک و هیدرولیک با تجربه کاری بالا در پروژه‌های اورهال فازهای پارس جنوبی.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col items-start text-right space-y-4" id="highlight-2">
              <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-brand-orange-500">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">تجهیزات تخصصی و کامل</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                مجهز به انواع پمپ‌ها، جک‌ها، آچارهای ترکمتر هیدرولیکی پیشرفته و کلیه ابزارآلات کارگاهی صنایع بزرگ.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col items-start text-right space-y-4" id="highlight-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">رعایت استانداردهای HSE</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                رعایت حداکثری قوانین ایمنی، پیشگیری از حوادث و حفظ کیفیت در عملیات نشت‌زدایی و ترکمتر پیچ فلنج‌ها.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col items-start text-right space-y-4" id="highlight-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">ثبت رسمی و معتبر</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                فعالیت به صورت شخصیت حقوقی سهامی خاص با شماره ثبت ۴۵۱۴ و بیش از ۱۰ سال کارنامه درخشان در عسلویه و کنگان.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 3: SPLIT GRID SHOWCASING THE ACTUAL PARS JONOUB REFINERY EXPERIENCE */}
      <section className="py-16 bg-white" id="homepage-refinery-experience-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Refinery Image Panel */}
            <div className="lg:col-span-5 relative" id="experience-visuals">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100">
                <img
                  src={IMAGES.overhaul}
                  alt="Pars Jonoub Overhaul Work"
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                  id="experience-work-img"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 right-4 bg-brand-blue-500/90 text-white backdrop-blur-xs text-xs font-bold px-4 py-2 rounded-lg">
                  پالایشگاه پنجم پارس جنوبی
                </div>
              </div>
              {/* Floating Box */}
              <div className="absolute -top-6 -left-6 bg-brand-orange-500 text-white p-4 rounded-xl shadow-lg hidden sm:block border border-brand-orange-600 text-center">
                <span className="block text-3xl font-black font-mono">10+</span>
                <span className="text-xs font-bold">سال تجربه مستمر</span>
              </div>
            </div>

            {/* Industrial Text Narrative */}
            <div className="lg:col-span-7 text-right space-y-6" id="experience-narrative">
              <span className="text-xs sm:text-sm font-bold text-brand-orange-500 tracking-wider uppercase">
                بومی‌سازی خدمات فنی و تعمیرات تخصصی هیدرولیک
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                پیشرو در امور پیش‌راه‌اندازی، اورهال و تست‌های فشار فلنج‌های مجتمع گازی پارس جنوبی
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                پروژه‌های عظیمی چون فازهای ۱۷، ۱۸، فازهای ۲۰، ۲۱ و پالایشگاه‌های سوم، چهارم و پنجم پارس جنوبی همواره نیازمند ابزارهای دقیق ترکمتر هیدرولیکی و تکنسین‌های ماهر جهت آب‌بندی نهایی هستند. آریا سازه دلاوران صنعت در تمام این سال‌ها با مجهزترین دستگاه‌های هاینورس سهم بسزایی در تضمین ایمنی و کارکرد بدون ریسک فلنج‌ها ایفا کرده است.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 bg-brand-blue-50 text-brand-blue-500 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    ✓
                  </div>
                  <span className="text-xs sm:text-sm text-slate-700 font-medium">پوشش کامل فازهای عسلویه و کنگان</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 bg-brand-blue-50 text-brand-blue-500 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    ✓
                  </div>
                  <span className="text-xs sm:text-sm text-slate-700 font-medium">تامین ابزارهای برند هاینورس (Hytorc)</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 bg-brand-blue-50 text-brand-blue-500 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    ✓
                  </div>
                  <span className="text-xs sm:text-sm text-slate-700 font-medium">تعهد و پشتیبانی شبانه‌روزی</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 bg-brand-blue-50 text-brand-blue-500 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    ✓
                  </div>
                  <span className="text-xs sm:text-sm text-slate-700 font-medium">مهندسی دقیق گشتاور و کشش پیچ</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => setActiveTab("contact")}
                  className="bg-brand-blue-500 hover:bg-brand-blue-600 text-white font-bold text-sm sm:text-base px-6 py-3 rounded-lg shadow-md transition-all duration-200 cursor-pointer"
                  id="experience-cta-btn"
                >
                  درخواست اعزام تیم فنی و تجهیزات
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
