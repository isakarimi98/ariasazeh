import React, { useState } from "react";
import { Logo } from "./Logo";
import { Menu, X, Phone, Home, Wrench, Briefcase, Mail } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "صفحه اصلی", icon: Home },
    { id: "services", label: "خدمات شرکت", icon: Wrench },
    { id: "projects", label: "پروژه‌های انجام شده", icon: Briefcase },
    { id: "contact", label: "تماس با ما", icon: Mail },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-xs" id="site-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Brand Section */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => handleNavClick("home")} id="header-logo-brand">
            <Logo className="w-12 h-12" showText={true} />
          </div>

          {/* Desktop Navigation links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" id="desktop-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-brand-blue-500 text-white shadow-sm"
                      : "text-slate-600 hover:text-brand-blue-500 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden md:block" id="header-cta-container">
            <button
              onClick={() => handleNavClick("contact")}
              className="flex items-center gap-2 bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-semibold px-4.5 py-2.5 rounded-lg text-sm shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              id="header-cta-button"
            >
              <Phone className="w-4 h-4 animate-pulse" />
              <span>تماس فوری</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden" id="mobile-menu-trigger-container">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-brand-blue-500 hover:bg-slate-50 focus:outline-hidden cursor-pointer"
              aria-expanded="false"
              id="mobile-menu-toggle"
            >
              <span className="sr-only">باز کردن منو</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 animate-fadeIn" id="mobile-nav-panel">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-brand-blue-500 text-white"
                      : "text-slate-600 hover:text-brand-blue-500 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <div className="pt-3 px-4">
              <button
                onClick={() => handleNavClick("contact")}
                className="flex items-center justify-center gap-2 w-full bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md transition-all duration-200"
                id="mobile-nav-cta"
              >
                <Phone className="w-5 h-5" />
                <span>برقراری تماس مستقیم</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
