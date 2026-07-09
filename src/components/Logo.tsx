import React from "react";
import { IMAGES } from "../types";

interface LogoProps {
  className?: string;
  showText?: boolean;
  lightMode?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = "w-16 h-16",
  showText = true,
  lightMode = false,
}) => {
  return (
    <div className="flex items-center gap-3 select-none" id="company-logo-container">
      {/* Official A.S.D.S Company Logo Image */}
      <img
        src={IMAGES.logo}
        alt="شرکت آریا سازه دلاوران صنعت"
        className={`${className} object-contain rounded-xl shadow-md border ${
          lightMode ? "border-brand-orange-500/40 shadow-brand-orange-500/10" : "border-slate-200 shadow-slate-200/10"
        } transition-transform duration-300 hover:scale-105`}
        referrerPolicy="no-referrer"
        id="logo-img"
      />

      {/* COMPANY TEXT LABEL */}
      {showText && (
        <div className="flex flex-col select-none" id="company-name-text">
          <span
            className={`font-bold text-base sm:text-lg tracking-tight leading-none ${
              lightMode ? "text-white" : "text-brand-blue-500"
            }`}
          >
            آریا سازه دلاوران صنعت
          </span>
          <span
            className={`text-[10px] sm:text-xs mt-1 font-semibold tracking-wider uppercase opacity-80 ${
              lightMode ? "text-brand-orange-400" : "text-brand-blue-600"
            }`}
            style={{ direction: "ltr", textAlign: "right" }}
          >
            Arya Saze Delavaran Sanat
          </span>
        </div>
      )}
    </div>
  );
};
