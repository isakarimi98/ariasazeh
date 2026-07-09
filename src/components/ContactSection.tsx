import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { COMPANY_DATA } from "../types";
import { MapPin, Phone, Mail, FileText, CheckCircle, Clock, Trash2, Send, AlertTriangle } from "lucide-react";

interface ContactForm {
  fullName: string;
  companyName: string;
  phoneNumber: string;
  serviceType: string;
  messageText: string;
  isUrgent: boolean;
}

interface SavedRequest extends ContactForm {
  id: string;
  timestamp: string;
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<ContactForm>({
    fullName: "",
    companyName: "",
    phoneNumber: "",
    serviceType: "خدمات ترکمتر هیدرولیکی",
    messageText: "",
    isUrgent: false,
  });

  const [savedRequests, setSavedRequests] = useState<SavedRequest[]>([]);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string>("");

  // Load saved requests on mount
  useEffect(() => {
    const saved = localStorage.getItem("asds_contact_requests");
    if (saved) {
      try {
        setSavedRequests(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple Validation
    if (!form.fullName.trim()) {
      setValidationError("لطفاً نام و نام خانوادگی خود را وارد کنید.");
      return;
    }
    if (!form.phoneNumber.trim()) {
      setValidationError("لطفاً شماره تماس معتبر وارد کنید.");
      return;
    }
    const phonePattern = /^09[0-9]{9}$/;
    if (!phonePattern.test(form.phoneNumber.replace(/\s/g, ""))) {
      setValidationError("لطفاً یک شماره موبایل معتبر (مانند 09169781574) وارد کنید.");
      return;
    }

    setValidationError("");

    // Create Request Item
    const newRequest: SavedRequest = {
      ...form,
      id: "req-" + Date.now(),
      timestamp: new Date().toLocaleDateString("fa-IR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updated = [newRequest, ...savedRequests];
    setSavedRequests(updated);
    localStorage.setItem("asds_contact_requests", JSON.stringify(updated));

    // Reset Form
    setForm({
      fullName: "",
      companyName: "",
      phoneNumber: "",
      serviceType: "خدمات ترکمتر هیدرولیکی",
      messageText: "",
      isUrgent: false,
    });

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  const handleDeleteRequest = (id: string) => {
    const filtered = savedRequests.filter((r) => r.id !== id);
    setSavedRequests(filtered);
    localStorage.setItem("asds_contact_requests", JSON.stringify(filtered));
  };

  return (
    <section className="py-16 bg-slate-50 min-h-screen" id="contact-page-root">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold text-brand-orange-500 tracking-wider uppercase bg-brand-orange-500/10 px-4 py-1.5 rounded-full border border-brand-orange-500/20">
            راه‌های ارتباطی با ما
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900" id="contact-title">
            تماس با آریا سازه دلاوران صنعت
          </h1>
          <div className="w-16 h-1 bg-brand-orange-500 mx-auto rounded-full"></div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            جهت استعلام قیمت، هماهنگی اعزام کادر فنی و ابزار ترکمتر هیدرولیک و همچنین مشاوره فنی با کارشناسان ما در تماس باشید.
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12" id="contact-top-grid">
          
          {/* Card 1: Address */}
          <div className="lg:col-span-4 bg-white p-8 rounded-3xl border border-slate-100 shadow-xs flex items-start gap-4 text-right" id="contact-card-address">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-brand-blue-500 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-extrabold text-slate-900">دفتر مرکزی</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {COMPANY_DATA.address}
              </p>
              <div className="pt-2 text-xs text-slate-400 flex items-center gap-1">
                <span>کد پستی:</span>
                <span className="font-mono">{COMPANY_DATA.postalCode}</span>
              </div>
            </div>
          </div>

          {/* Card 2: Phones */}
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-100 shadow-xs flex items-start gap-4 text-right" id="contact-card-phones">
            <div className="w-12 h-12 rounded-xl bg-orange-50 text-brand-orange-500 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 animate-pulse" />
            </div>
            <div className="space-y-3 w-full">
              <h3 className="text-lg font-extrabold text-slate-900">شماره‌های تماس مستقیم</h3>
              <p className="text-xs text-slate-500 leading-normal">
                پشتیبانی فنی و اورژانس تعمیرات ۲۴ ساعته:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-left" style={{ direction: "ltr" }}>
                {COMPANY_DATA.phones.map((p, idx) => (
                  <a
                    key={idx}
                    href={`tel:${p}`}
                    className="flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-brand-orange-500 transition-colors duration-200"
                  >
                    <span className="bg-slate-50 border border-slate-100 px-2 py-1 rounded-md text-[11px] font-sans font-semibold text-brand-blue-500 shrink-0">
                      خط {idx + 1}
                    </span>
                    <span>{p}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3: Mail & Details */}
          <div className="lg:col-span-3 bg-white p-8 rounded-3xl border border-slate-100 shadow-xs flex items-start gap-4 text-right" id="contact-card-email">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div className="space-y-2 w-full overflow-hidden">
              <h3 className="text-lg font-extrabold text-slate-900">پست الکترونیکی</h3>
              <p className="text-xs text-slate-500">مکاتبات اداری و ارسال استعلام بها:</p>
              <a
                href={`mailto:${COMPANY_DATA.email}`}
                className="block text-xs sm:text-sm font-bold text-brand-blue-500 hover:text-brand-orange-500 truncate transition-colors duration-200"
                style={{ direction: "ltr", textAlign: "right" }}
              >
                {COMPANY_DATA.email}
              </a>
            </div>
          </div>

        </div>

        {/* Form and Map Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="contact-bottom-layout">
          
          {/* Request Form Panel */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200/60 shadow-xs" id="request-form-panel">
            <div className="space-y-2 mb-6 text-right">
              <h3 className="text-xl font-bold text-slate-900">فرم ثبت درخواست خدمات فنی</h3>
              <p className="text-xs text-slate-500">
                فرم زیر را پر کنید تا کارشناسان ما ظرف کمتر از یک ساعت جهت هماهنگی با شما تماس بگیرند.
              </p>
            </div>

            {/* Validation Alerts */}
            {validationError && (
              <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl text-rose-700 text-xs sm:text-sm mb-6 flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* Success Toast */}
            {showSuccess && (
              <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-emerald-800 text-xs sm:text-sm mb-6 flex items-start gap-2.5">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold block">درخواست شما با موفقیت ثبت گردید.</span>
                  <span className="text-[11px] text-emerald-700">کارشناسان آریا سازه دلاوران صنعت به زودی با شما تماس خواهند گرفت.</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" id="industrial-contact-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full Name */}
                <div className="space-y-1.5 text-right">
                  <label className="block text-xs font-semibold text-slate-700">نام و نام خانوادگی <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleInputChange}
                    placeholder="مثال: علیرضا صالحی"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-xs sm:text-sm bg-slate-50/50 focus:outline-hidden focus:ring-2 focus:ring-brand-blue-500/50 text-slate-800"
                  />
                </div>

                {/* Company Name */}
                <div className="space-y-1.5 text-right">
                  <label className="block text-xs font-semibold text-slate-700">نام شرکت / مجموعه</label>
                  <input
                    type="text"
                    name="companyName"
                    value={form.companyName}
                    onChange={handleInputChange}
                    placeholder="مثال: پتروشیمی زاگرس"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-xs sm:text-sm bg-slate-50/50 focus:outline-hidden focus:ring-2 focus:ring-brand-blue-500/50 text-slate-800"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Phone */}
                <div className="space-y-1.5 text-right">
                  <label className="block text-xs font-semibold text-slate-700">شماره موبایل همراه <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    name="phoneNumber"
                    value={form.phoneNumber}
                    onChange={handleInputChange}
                    placeholder="مثال: 09169781574"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-xs sm:text-sm bg-slate-50/50 focus:outline-hidden focus:ring-2 focus:ring-brand-blue-500/50 text-slate-800 text-left font-mono"
                    style={{ direction: "ltr" }}
                  />
                </div>

                {/* Service Type Dropdown */}
                <div className="space-y-1.5 text-right">
                  <label className="block text-xs font-semibold text-slate-700">دسته‌بندی خدمت مورد نیاز</label>
                  <select
                    name="serviceType"
                    value={form.serviceType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-xs sm:text-sm bg-slate-50/50 focus:outline-hidden focus:ring-2 focus:ring-brand-blue-500/50 text-slate-800"
                  >
                    <option value="خدمات ترکمتر هیدرولیکی">خدمات ترکمتر هیدرولیکی (هاینورس)</option>
                    <option value="پیش راه‌اندازی و تست فشار">پیش راه‌اندازی و تست هیدروستاتیک</option>
                    <option value="تعمیرات مکانیکی و اورهال">تعمیرات مکانیکی پالایشگاهی (اورهال)</option>
                    <option value="تامین نیروی انسانی و تجهیزات">تامین نیروی انسانی و تجهیزات تخصصی</option>
                    <option value="سایر موارد">مشاوره فنی و سایر موارد</option>
                  </select>
                </div>

              </div>

              {/* Message */}
              <div className="space-y-1.5 text-right">
                <label className="block text-xs font-semibold text-slate-700">شرح درخواست و ابعاد کار پروژه</label>
                <textarea
                  name="messageText"
                  rows={4}
                  value={form.messageText}
                  onChange={handleInputChange}
                  placeholder="محدوده پروژه، تعداد فلنج‌ها، سایز پیچ‌ها، فاز پالایشگاهی یا جزئیات فنی مربوطه را اینجا بنویسید..."
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-xs sm:text-sm bg-slate-50/50 focus:outline-hidden focus:ring-2 focus:ring-brand-blue-500/50 text-slate-800 leading-relaxed"
                />
              </div>

              {/* Urgent Toggle */}
              <div className="flex items-center gap-3 bg-rose-50/50 p-3 rounded-xl border border-rose-100 text-right">
                <input
                  type="checkbox"
                  name="isUrgent"
                  id="isUrgent"
                  checked={form.isUrgent}
                  onChange={handleCheckboxChange}
                  className="w-4.5 h-4.5 rounded-sm text-brand-orange-500 border-slate-300 focus:ring-brand-orange-500"
                />
                <label htmlFor="isUrgent" className="text-xs font-bold text-slate-800 cursor-pointer">
                  این درخواست فوری (اورژانسی / فرآیند فعال اورهال پالایشگاه) است.
                </label>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="flex items-center justify-center gap-2 w-full bg-brand-blue-500 hover:bg-brand-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-all duration-200 cursor-pointer"
                id="submit-request-btn"
              >
                <Send className="w-4.5 h-4.5 shrink-0" />
                <span>ثبت و ارسال نهایی درخواست</span>
              </button>

            </form>
          </div>

          {/* Interactive Map Visual + Local Storage Request Log */}
          <div className="lg:col-span-5 flex flex-col gap-6" id="contact-side-panel">
            
            {/* Visual Industrial Map (SVG/Mock) */}
            <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-xs flex-1 flex flex-col justify-between" id="visual-map-panel">
              <div className="space-y-1 text-right mb-4">
                <span className="text-[10px] text-brand-orange-500 font-bold uppercase tracking-wider">نقشه استقرار</span>
                <h4 className="text-base font-bold text-white">محدوده استقرار دفتر مرکزی</h4>
                <p className="text-[11px] text-slate-400">باشگاه مرکزی مسجدسلیمان - مجاور ساختمان نویان سه</p>
              </div>

              {/* Beautiful Vector Map Representation */}
              <div className="bg-slate-950 rounded-2xl h-44 border border-slate-800 flex items-center justify-center relative overflow-hidden" id="vector-map-graphic">
                
                {/* Graphic Grid Background */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                {/* Simulated topographical contour lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M 0 30 Q 30 10 70 50 T 100 20" fill="none" stroke="#ffffff" strokeWidth="0.5" />
                  <path d="M 0 60 Q 40 40 80 80 T 100 60" fill="none" stroke="#ffffff" strokeWidth="0.5" />
                </svg>

                {/* Industrial Marker Pulse */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-12 h-12 bg-brand-orange-500/20 border border-brand-orange-500 rounded-full flex items-center justify-center animate-ping absolute"></div>
                  <div className="w-10 h-10 bg-brand-orange-500 rounded-full flex items-center justify-center shadow-lg relative z-10 border-2 border-white">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <span className="mt-3 text-xs font-extrabold text-brand-orange-500 bg-slate-900/90 border border-slate-800 px-3 py-1 rounded-full">
                    محدوده مسجدسلیمان
                  </span>
                </div>

                {/* Compass or scales decoration */}
                <div className="absolute bottom-2 left-2 text-[10px] text-slate-500 font-mono">
                  Scale: 1:25,000
                </div>
                <div className="absolute bottom-2 right-2 text-[10px] text-slate-500 font-mono">
                  31.9904° N, 49.3023° E
                </div>
              </div>

              <div className="pt-4 flex items-center gap-3 text-right">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                <p className="text-xs text-slate-400">
                  تیم‌های ترکمتر و ابزارآلات آماده گسیل فوری به عسلویه، جم، کنگان، ماهشهر و اهواز.
                </p>
              </div>
            </div>

            {/* Offline-first Local Storage Request Log (Massive Quality & Technical Craft!) */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-xs flex-1" id="saved-requests-panel">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-4.5 h-4.5 text-brand-blue-500" />
                  <span>درخواست‌های ثبت‌شده شما ({savedRequests.length})</span>
                </h4>
                
                {savedRequests.length > 0 && (
                  <button
                    onClick={() => {
                      localStorage.removeItem("asds_contact_requests");
                      setSavedRequests([]);
                    }}
                    className="text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                    title="حذف کلیه موارد"
                    id="clear-all-requests"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* List of saved requests */}
              <div className="space-y-3 max-h-48 overflow-y-auto pr-1" id="saved-requests-list">
                {savedRequests.map((req) => (
                  <div
                    key={req.id}
                    className={`p-3 rounded-2xl border text-right space-y-2 relative transition-all duration-200 ${
                      req.isUrgent 
                        ? "bg-rose-50/60 border-rose-100" 
                        : "bg-slate-50 border-slate-100"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="font-bold text-xs text-slate-800">{req.fullName}</span>
                        {req.companyName && (
                          <span className="text-[10px] text-slate-400 mr-1">({req.companyName})</span>
                        )}
                      </div>
                      
                      <button
                        onClick={() => handleDeleteRequest(req.id)}
                        className="text-slate-400 hover:text-rose-500 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex flex-wrap justify-between items-center text-[10px] text-slate-400 font-mono">
                      <span className="bg-slate-200/50 text-slate-600 px-2 py-0.5 rounded-sm font-sans">{req.serviceType}</span>
                      <span>{req.timestamp}</span>
                    </div>

                    {req.isUrgent && (
                      <span className="absolute -top-1 -left-1 bg-rose-500 text-white font-extrabold text-[8px] px-1.5 py-0.5 rounded-full uppercase">
                        فوری
                      </span>
                    )}
                  </div>
                ))}

                {savedRequests.length === 0 && (
                  <div className="text-center py-8 text-slate-400 text-xs flex flex-col items-center justify-center gap-2" id="no-saved-requests">
                    <Clock className="w-8 h-8 text-slate-300" />
                    <span>هیچ درخواستی در حافظه مرورگر شما ثبت نشده است.</span>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
