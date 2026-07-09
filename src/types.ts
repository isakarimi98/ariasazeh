export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to render Lucide Icons dynamically
  details: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  year: string;
  location: string;
  image: string;
  tags: string[];
}

export interface CompanyInfo {
  name: string;
  type: string;
  regNumber: string;
  establishedYear: string;
  aboutText: string;
  specialityText: string;
  address: string;
  phones: string[];
  postalCode: string;
  email: string;
}

// Map of imported images using Vite's BASE_URL to support GitHub Pages and custom domains
const BASE_PATH = (import.meta as any).env?.BASE_URL || "/";

export const IMAGES = {
  logo: `${BASE_PATH}images/asds_logo_1783360285932.jpg`,
  hero: `${BASE_PATH}images/refinery_hero_1783357720446.jpg`,
  hydraulicWrench: `${BASE_PATH}images/asds_real_project_1.jpg`, // Real operational worker using a hydraulic torque wrench
  overhaul: `${BASE_PATH}images/asds_real_project_2.jpg`,        // Real shell-and-tube internal grids
  placeholder1: `${BASE_PATH}images/asds_real_project_3.jpg`,    // Real workers on pipeline with white gate valve
  placeholder2: `${BASE_PATH}images/asds_real_project_4.jpg`,    // Real cylindrical condenser column with internal baffles
  placeholder3: `${BASE_PATH}images/refinery_gas_lines_1783360853750.jpg`      // Real gas/refinery pipelines
};

export const COMPANY_DATA: CompanyInfo = {
  name: "شرکت آریا سازه دلاوران صنعت",
  type: "سهامی خاص",
  regNumber: "4514",
  establishedYear: "ده سال سابقه",
  aboutText: "شرکت آریا سازه دلاوران صنعت با بیش از ده سال سابقه در زمینه خدمات پیش راه اندازی و تعمیرات هیدرولیک پتروشیمی و پالایشگاههای پارس جنوبی و با بهره گیری از کادری مجرب و با سابقه و با تجربه بالا آماده ارایه خدمات حرفه ای در این زمینه می باشد. این شرکت مجهز به کلیه تجهیزات و ابزار آلات مورد نیاز و نیروی انسانی لازم جهت انجام پروژه های محوله می باشد.",
  specialityText: "ارائه دهنده خدمات هیدرولیک و ماشین آلات صنایع نفت و گاز و پتروشیمی",
  address: "خوزستان، مسجدسلیمان - باشگاه مرکزی جنب مدرسه توحید ساختمان نویان سه",
  phones: ["09169781574", "09160979318", "09034461903"],
  postalCode: "6496195538",
  email: "e.salhi3875@gmail.com"
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "hydraulic-torque",
    title: "خدمات ترکمتر هیدرولیکی و بولت تنشنینگ",
    description: "سفت کردن و باز کردن فلنج‌های سنگین و اتصالات پیچ و مهره با گشتاور بسیار دقیق با استفاده از دستگاه‌های هاینورس و تجهیزات کالیبره شده.",
    iconName: "Wrench",
    details: [
      "عملیات ترکمتر هیدرولیکی تا گشتاورهای فوق سنگین",
      "فلنج منجمنت و محاسبات کشش و گشتاور پیچ",
      "استفاده از آچار هیدرولیکی هگز با رنج‌های مختلف دهانه",
      "باز و بست فلنج‌های بحرانی با دستگاه‌های پیشرفته"
    ]
  },
  {
    id: "pre-commissioning",
    title: "خدمات پیش راه‌اندازی پالایشگاهی",
    description: "شستشو، تست و آماده‌سازی مسیرها و لوله‌کشی‌ها قبل از ورود خوراک به فازهای پالایشگاه و پتروشیمی.",
    iconName: "Flame",
    details: [
      "فلاشینگ هیدرولیک و شستشوی شیمیایی سیستم‌ها",
      "تست هیدروستاتیک و نیوماتیک خطوط لوله و سیستم‌های تحت فشار",
      "لیک تست (تست نشت‌یابی) با استفاده از گاز هلیوم و نیتروژن",
      "خشک‌سازی خطوط لوله با پمپ‌های خلاء بزرگ"
    ]
  },
  {
    id: "hydraulic-maintenance",
    title: "تعمیر و نگهداری تخصصی سیستم‌های هیدرولیک",
    description: "عیب‌یابی، اورهال و تست تجهیزات هیدرولیک سنگین، جک‌ها، پمپ‌ها و شیرهای کنترل و پاورپک‌های هیدرولیک.",
    iconName: "Settings",
    details: [
      "تعمیرات تخصصی و اورهال کامل پاورپک‌های هیدرولیکی",
      "بازسازی جک‌های هیدرولیکی سنگین و آب‌بندی آنها",
      "تست هیدرولیک شیرآلات کنترلی بر روی بنچ تست",
      "آنالیز روغن سیستم‌های هیدرولیک و تصفیه ذرات معلق (فیلتراسیون)"
    ]
  },
  {
    id: "mechanical-overhaul",
    title: "تعمیرات مکانیکی پالایشگاهی و اورهال فازها",
    description: "ارائه خدمات اورهال (تعمیرات اساسی) مکانیکی برای برج‌های تقطیر، مبدل‌های حرارتی، شیرآلات و فیتینگ‌های بزرگ در صنایع پتروشیمی.",
    iconName: "Cpu",
    details: [
      "تعمیرات اساسی فیلترها، درام‌ها و ظروف تحت فشار پالایشگاهی",
      "باز و بست و تست مبدل‌های حرارتی شل اند تیوب",
      "همراستاسازی لیزری پمپ‌ها و تجهیزات دوار",
      "تعویض واشرها و آماده‌سازی سطوح فلنج‌ها"
    ]
  },
  {
    id: "manpower-equipment",
    title: "تامین تجهیزات تخصصی و نیروی مجرب",
    description: "مجهز به کلیه ابزارآلات و تجهیزات هیدرولیکی پیشرفته مورد نیاز به همراه پرسنل متخصص و کارآزموده جهت پروژه‌های تعمیراتی فوری.",
    iconName: "Users",
    details: [
      "اکیپ‌های فنی متخصص هیدرولیک و مکانیک کارگاهی",
      "ابزارآلات کامل پنوماتیکی، هیدرولیکی و سنگین کارگاهی",
      "سوپروایزری فنی پروژه‌های فلنج منجمنت پالایشگاهی",
      "پشتیبانی ۲۴ ساعته در دوره‌های تعمیرات اساسی (Overhaul)"
    ]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj-1",
    title: "تکمیل قرارداد عملیات ترکمتر هیدرولیکی دوره تعمیرات اساسی پالایشگاه هشتم پارس جنوبی",
    description: "اجرای موفقیت‌آمیز عملیات ترکمتر هیدرولیکی و سفت کردن دقیق پیچ و مهره‌های فلنج مبدل‌ها و ظروف تحت فشار در دوره تعمیرات اساسی سال ۱۳۹۹ پالایشگاه هشتم با بالاترین کیفیت استاندارد ایمنی.",
    year: "۱۳۹۹",
    location: "پالایشگاه هشتم پارس جنوبی (فاز ۲۰ و ۲۱)",
    image: IMAGES.hydraulicWrench,
    tags: ["ترکمتر هیدرولیک", "تعمیرات اساسی", "فلنج منجمنت"]
  },
  {
    id: "proj-2",
    title: "پروژه باز و بسته کردن پیچ و مهره های فلنج در تعمیرات اساسی پالایشگاه سوم مجتمع گازی پارس جنوبی",
    description: "باز و بستن اصولی، کالیبره‌شده و همزمان پیچ و مهره‌های فلنج‌های بحرانی و اورهال مسیرهای اصلی انتقال گاز با بهره‌گیری از تکنیک‌های نوین فلنج منجمنت در سال ۱۴۰۱.",
    year: "۱۴۰۱",
    location: "پالایشگاه سوم مجتمع گازی پارس جنوبی",
    image: IMAGES.placeholder1,
    tags: ["فلنج منجمنت", "مجتمع گازی", "پالایشگاه سوم"]
  },
  {
    id: "proj-3",
    title: "باز و بسته کردن فلنج های تعمیرات اساسی پالایشگاه پنجم پارس جنوبی با استفاده از دستگاههای هاینورس",
    description: "انجام عملیات پیچیده و حساس هیدرولیکی و مکانیکی اتصالات لوله‌کشی و فلنج‌های خطوط اصلی با بکارگیری تجهیزات هیدرولیکی برند هاینورس (Hytorc/Heyners) در بالاترین استانداردهای فنی.",
    year: "۱۴۰۱",
    location: "پالایشگاه پنجم پارس جنوبی (فاز ۹ و ۱۰)",
    image: IMAGES.overhaul,
    tags: ["دستگاه های هاینورس", "تعمیرات اساسی", "پالایشگاه پنجم"]
  },
  {
    id: "proj-4",
    title: "پروژه تعمیرات مکانیک پالایشگاه چهارم پارس جنوبی",
    description: "تعمیرات مکانیکی روتاری و ثابت، اورهال تجهیزات، بازسازی پمپ‌های هیدرولیکی، و اصلاح سیستم‌های فشار در تعمیرات دوره‌ای سال ۱۴۰۱ پالایشگاه چهارم مجتمع گاز پارس جنوبی.",
    year: "۱۴۰۱",
    location: "پالایشگاه چهارم پارس جنوبی (فاز ۶، ۷ و ۸)",
    image: IMAGES.placeholder2,
    tags: ["تعمیرات مکانیک", "پالایشگاه چهارم", "اورهال هیدرولیک"]
  },
  {
    id: "proj-5",
    title: "پروژه شرکت بهره برداری و تعمیراتی پالایشگاه هفتم پارس جنوبی فاز 17 و 18",
    description: "همکاری مستمر و ارائه خدمات نگهداری، پیش‌راه‌اندازی، عیب‌یابی و تعمیرات سیستم‌های هیدرولیک و مکانیک ابزارآلات تحت نظارت مستقیم شرکت بهره‌برداری پالایشگاه هفتم در سال ۱۴۰۰.",
    year: "۱۴۰۰",
    location: "پالایشگاه هفتم پارس جنوبی فاز ۱۷ و ۱۸",
    image: IMAGES.placeholder3,
    tags: ["بهره برداری و تعمیرات", "پالایشگاه هفتم", "فاز ۱۷ و ۱۸"]
  }
];
