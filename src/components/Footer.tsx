import React from "react";
import { Logo } from "./Logo";
import { COMPANY_DATA } from "../types";
import { Phone, Mail, MapPin, Briefcase, Calendar, ShieldCheck } from "lucide-react";

interface FooterProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ activeTab, setActiveTab }) => {
  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900" id="site-footer">
      
      {/* Top Graphic divider with brand color bars */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-blue-500 via-brand-orange-500 to-brand-gold-500"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10" id="footer-top-grid">
          
          {/* Column 1: Brand & Logo */}
          <div className="lg:col-span-5 space-y-6 text-right" id="footer-col-brand">
            <Logo className="w-14 h-14" showText={true} lightMode={true} />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              ارائه خدمات فوق تخصصی هیدرولیک، فلنج منجمنت، کالیبراسیون و تعمیرات دوره‌ای ماشین‌آلات صنایع نفت، گاز و پتروشیمی در حوزه پارس جنوبی با تضمین بالاترین سطح دقت مهندسی و ایمنی فرآیندی.
            </p>
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-3.5 rounded-2xl w-fit">
              <ShieldCheck className="w-5 h-5 text-brand-orange-500 shrink-0" />
              <div className="text-xs">
                <span className="font-extrabold text-white">شرکت ثبت شده حقوقی: </span>
                <span className="text-brand-gold-500 font-mono font-bold">سهامی خاص (ثبت ۴۵۱۴)</span>
              </div>
            </div>
          </div>

          {/* Column 2: Fast Navigation Links */}
          <div className="lg:col-span-3 space-y-4 text-right" id="footer-col-links">
            <h4 className="text-sm sm:text-base font-bold text-white relative w-fit">
              دسترسی سریع
              <span className="absolute -bottom-1.5 right-0 w-8 h-0.5 bg-brand-orange-500 rounded-full"></span>
            </h4>
            <ul className="space-y-2.5 pt-2" id="footer-nav-list">
              {[
                { id: "home", label: "صفحه اصلی" },
                { id: "services", label: "خدمات شرکت" },
                { id: "projects", label: "پروژه‌های انجام شده" },
                { id: "contact", label: "تماس با ما" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className={`text-xs sm:text-sm hover:text-brand-orange-500 transition-colors duration-200 cursor-pointer flex items-center gap-1.5 ${
                      activeTab === link.id ? "text-brand-orange-500 font-bold" : "text-slate-400"
                    }`}
                  >
                    <span className="text-[10px]">◀</span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contacts */}
          <div className="lg:col-span-4 space-y-4 text-right" id="footer-col-contact">
            <h4 className="text-sm sm:text-base font-bold text-white relative w-fit">
              ارتباط مستقیم با دفتر مرکزی
              <span className="absolute -bottom-1.5 right-0 w-8 h-0.5 bg-brand-orange-500 rounded-full"></span>
            </h4>
            <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-400" id="footer-contact-list">
              
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-brand-orange-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-300">
                  {COMPANY_DATA.address}
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone className="w-4.5 h-4.5 text-brand-orange-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block text-slate-300 font-bold">تلفن‌های تماس مستقیم:</span>
                  <div className="font-mono text-left" style={{ direction: "ltr" }}>
                    {COMPANY_DATA.phones.map((phone, i) => (
                      <a
                        key={i}
                        href={`tel:${phone}`}
                        className="block text-slate-400 hover:text-brand-orange-500 transition-colors"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="w-4.5 h-4.5 text-brand-orange-500 shrink-0" />
                <a
                  href={`mailto:${COMPANY_DATA.email}`}
                  className="text-slate-300 hover:text-brand-orange-500 transition-colors font-mono"
                  style={{ direction: "ltr" }}
                >
                  {COMPANY_DATA.email}
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* Lower Banner Border */}
        <div className="w-full h-px bg-slate-900 my-10"></div>

        {/* Bottom copyright/legal */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-right text-xs text-slate-500" id="footer-bottom-bar">
          <p>© {new Date().getFullYear()} شرکت آریا سازه دلاوران صنعت (سهامی خاص - شماره ثبت ۴۵۱۴). تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-4 font-mono text-[11px]" style={{ direction: "ltr" }}>
            <span>Reg No: 4514</span>
            <span className="text-slate-700">|</span>
            <span>Est: over 10 years</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
