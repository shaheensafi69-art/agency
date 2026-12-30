"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  ShieldCheck, Lock, Building2, Globe, Users, 
  ExternalLink, CheckCircle2, FileKey, Network
} from "lucide-react";

// دیکشنری هوشمند ترجمه‌ها (شامل انگلیسی، فارسی و پشتو)
const translations: Record<string, any> = {
  en: {
    title: "About Safi Agency",
    subtitle: "The Official Verification & Digital Services Arm of Safi International Capital LTD.",
    legalTitle: "Legally Registered in the UK",
    legalDesc: "Safi Agency operates under Safi International Capital LTD, a registered private limited company in the United Kingdom (Company No: 17063286). We adhere to strict European and UK business standards.",
    privacyTitle: "Strict Privacy & Data Protection",
    privacyDesc: "Your identity documents, passports, and proof of address are encrypted and handled with 100% confidentiality. We never share your data with unauthorized third parties.",
    whatWeDoTitle: "What We Do",
    whatWeDoDesc: "We provide zero-to-100 account setup services for migrants and citizens in the UK and Europe. From Deliveroo rider accounts to international banking setups, we navigate the legal requirements so you don't have to.",
    ecoTitle: "Safi Digital Ecosystem",
    ecoDesc: "Explore our global network of financial, educational, and digital platforms.",
    teamTitle: "Our Leadership Team",
    dir: "ltr",
    companyNum: "UK Company Number: 17063286",
    networkBadge: "Global Network",
    teamSubtitle: "Led by industry experts in fintech, development, and international relations."
  },
  fa: {
    title: "درباره صافی اگنسی",
    subtitle: "بازوی رسمی تأییدات و خدمات دیجیتال مجموعه Safi International Capital LTD.",
    legalTitle: "ثبت‌شده قانونی در بریتانیا",
    legalDesc: "صافی اگنسی تحت لیسانس Safi International Capital LTD، شرکت ثبت‌شده رسمی در بریتانیا (شماره ثبتی: 17063286) فعالیت می‌کند و کاملاً تابع استانداردهای تجاری بریتانیا و اروپاست.",
    privacyTitle: "حریم خصوصی و امنیت مطلق",
    privacyDesc: "مدارک هویتی، پاسپورت و آدرس شما با بالاترین سطح رمزنگاری محافظت می‌شود. ما به هیچ عنوان اطلاعات شما را با اشخاص ثالث به اشتراک نمی‌گذاریم.",
    whatWeDoTitle: "کار ما چیست؟",
    whatWeDoDesc: "ما خدمات صفر تا صد ساخت اکانت (مثل رایدر دیلیورو و حساب‌های بانکی) را برای مهاجران و شهروندان در اروپا و بریتانیا انجام می‌دهیم و تمام موانع قانونی و اداری را برای شما حل می‌کنیم.",
    ecoTitle: "اکوسیستم دیجیتال صافی",
    ecoDesc: "شبکه جهانی پلتفرم‌های مالی، آموزشی و خدماتی ما را کاوش کنید.",
    teamTitle: "تیم رهبری و مدیریت",
    dir: "rtl",
    companyNum: "شماره ثبت بریتانیا: 17063286",
    networkBadge: "شبکه جهانی",
    teamSubtitle: "به رهبری متخصصان صنعت در حوزه فین‌تک، توسعه نرم‌افزار و روابط بین‌الملل."
  },
  ps: {
    title: "د صافی ایجنسۍ په اړه",
    subtitle: "د Safi International Capital LTD رسمي تصدیق او ډیجیټل خدماتو څانګه.",
    legalTitle: "په انګلستان کې په قانوني توګه ثبت شوی",
    legalDesc: "صافی ایجنسي د Safi International Capital LTD تر څار لاندې کار کوي، کوم چې په انګلستان کې یو ثبت شوی خصوصي محدود شرکت دی (د شرکت شمېره: 17063286). موږ د اروپا او انګلستان سختو سوداګریزو معیارونو ته ژمن یو.",
    privacyTitle: "سخت محرمیت او د معلوماتو ساتنه",
    privacyDesc: "ستاسو د هویت اسناد، پاسپورتونه او د پته ثبوت په بشپړ محرمیت سره کوډ شوي او ساتل کیږي. موږ هغسې غیر مجاز دریمو لورو ته ستاسو معلومات نه شریکوو.",
    whatWeDoTitle: "زموږ دندې",
    whatWeDoDesc: "موږ په انګلستان او اروپا کې مهاجرینو او اتباعو ته د صفر څخه تر سل پورې د اکاونټ جوړولو خدمتونه وړاندې کوو. د ډیلیورو رایډر اکاونټونو څخه تر نړیوالو بانکي ترتیباتو پورې، موږ قانوني اړتیاوې پوره کوو.",
    ecoTitle: "د صافی ډیجیټل اکوسیستم",
    ecoDesc: "زموږ د مالي، تعلیمي او ډیجیټل پلیټ فارمونو نړیواله شبکه وګورئ.",
    teamTitle: "زموږ د رهبرۍ ټیم",
    dir: "rtl",
    companyNum: "د انګلستان د شرکت شمېره: 17063286",
    networkBadge: "نړیواله شبکه",
    teamSubtitle: "په فین ټیک، پرمختیا او نړیوالو اړیکو کې د صنعت د متخصصینو لخوا رهبري کیږي."
  }
};

// لیست اکوسیستم شرکت‌ها با پشتیبانی از انگلیسی، فارسی و پشتو
const getEcosystem = (lang: string) => [
  {
    name: "Safi International Capital",
    url: "https://safiinternationalcapitalltd.site/",
    logo: "https://img.logo.dev/safiinternationalcapitalltd.site?token=pk_KFxIPBNeQa6ZPc2CP18vhQ&format=webp&retina=true",
    desc: lang === 'fa' ? "شرکت مادر و بازوی سرمایه‌گذاری بین‌المللی (ثبت بریتانیا)." : lang === 'ps' ? "مورنی شرکت او د نړیوالې پانګونې څانګه (انګلستان ثبت: 17063286)." : "Parent company & international investment arm (UK Reg: 17063286)."
  },
  {
    name: "SafiPay",
    url: "https://safipay.net/",
    logo: "https://img.logo.dev/safipay.net?token=pk_KFxIPBNeQa6ZPc2CP18vhQ&format=webp&retina=true",
    desc: lang === 'fa' ? "خدمات بانکداری بین‌المللی چندارزی و صدور کارت مجازی." : lang === 'ps' ? "څو اسعارو نړیوال بانکداري او د مجازی کارټونو صادرول." : "Multi-currency international banking & virtual card issuance."
  },
  {
    name: "Safi TopUp",
    url: "https://safitopup.site",
    logo: "/company/safi-topup.jpg",
    desc: lang === 'fa' ? "شارژ موبایل جهانی، بسته‌های اینترنت و گیفت کارت." : lang === 'ps' ? "نړیوال ګرځنده چارجونه، د انټرنیټ بنډلونه او ډیجیټل کارتونه." : "Global mobile recharges, data bundles, and gift cards."
  },
  {
    name: "SafiPro",
    url: "https://safipro.site",
    logo: "/company/SafiPro.jpg",
    desc: lang === 'fa' ? "برند تجارت الکترونیک پریمیوم برای پوشاک مدرن و سفارشی." : lang === 'ps' ? "د عصري او ځانګړو جامو لپاره پریمیم ای کامرس برنډ." : "Premium e-commerce brand for modern and custom apparel."
  },
  {
    name: "Safi Academy",
    url: "https://safiacademy.org/",
    logo: "/company/academy.jpg",
    desc: lang === 'fa' ? "پلتفرم جهانی گواهینامه‌های IT و مالی دیجیتال." : lang === 'ps' ? "د نړیوالو آی ټي او ډیجیټل مالي تصدیقونو پلیټ فارم." : "Global IT & digital financial certification platform."
  },
  {
    name: "Safi AI",
    url: "https://www.safiai.site/",
    logo: "/company/ailogo.png",
    desc: lang === 'fa' ? "تولید پیشرفته متن، تصویر و ویدیوی هوش مصنوعی." : lang === 'ps' ? "پرمختللی څو ماډله د مصنوعي ځیرکتیا متن، انځور او ویډیو تولید." : "Advanced multi-modal AI text, image, and video generation."
  },
  {
    name: "Shaheen Safi Blog",
    url: "https://shaheensafi.blog",
    logo: "https://img.logo.dev/shaheensafi.blog?token=pk_KFxIPBNeQa6ZPc2CP18vhQ&format=webp&retina=true",
    desc: lang === 'fa' ? "بینش‌ها و به‌روزرسانی‌ها از بنیان‌گذار و مدیرعامل." : lang === 'ps' ? "زموږ د بنسټ ایښودونکي او اجراییوي رییس لیدونه او تازه معلومات." : "Insights and updates from our Founder & CEO."
  }
];

// لیست تیم مدیریتی به همراه نقش‌ها برای هر زبان
const getTeam = (lang: string) => [
  { 
    name: lang === 'en' ? "Shaheen Safi" : "شاهین صافی", 
    role: lang === 'fa' ? "بنیان‌گذار، مدیرعامل و معمار ارشد" : lang === 'ps' ? "بنسټ ایښودونکی، اجراییوي رییس او مشر معمار" : "Founder, CEO & Chief Architect", 
    image: "/team/shaheen.jpeg" 
  },
  { 
    name: lang === 'en' ? "Mujtaba Rahmani" : "مجتبی رحمانی", 
    role: lang === 'fa' ? "مدیر ارشد عملیات (COO)" : lang === 'ps' ? "د عملیاتو مشر (COO)" : "Chief Operating Officer (COO)", 
    image: "/team/mujtaba.jpeg" 
  },
  { 
    name: lang === 'en' ? "Sahel Salem" : "ساحل سالم", 
    role: lang === 'fa' ? "مدیر روابط اروپا" : lang === 'ps' ? "د اروپا د اړیکو رییس" : "European Relations Director", 
    image: "/team/sahel.jpeg" 
  },
  { 
    name: lang === 'en' ? "Shirin Gol Ahmadi" : "شیرین گل احمدی", 
    role: lang === 'fa' ? "مدیر شرکت و متخصص هوش مصنوعی" : lang === 'ps' ? "د شرکت مدیره او د مصنوعي ځیرکتیا متخصصه" : "Company Manager & AI Lead", 
    image: "/team/shirin.jpeg" 
  },
  { 
    name: lang === 'en' ? "Faisal Salem" : "فیصل سالم", 
    role: lang === 'fa' ? "رئیس امور حقوقی و مشاور حقوقی" : lang === 'ps' ? "د حقوقي چارو رئیس او حقوقي سلاکار" : "Head of Legal Affairs & Legal Counsel", 
    image: "/team/faisal-salem.webp" 
  }
];

export default function AboutPage() {
  const pathname = usePathname();
  const currentLangCode = pathname.split('/')[1] || 'en';
  const t = translations[currentLangCode] || translations['en'];
  
  const ecosystem = getEcosystem(currentLangCode);
  const team = getTeam(currentLangCode);

  return (
    <div dir={t.dir} className="min-h-screen bg-black text-white relative overflow-hidden pt-36 pb-20">
      
      {/* --- افکت‌های نوری پس‌زمینه --- */}
      <div className="absolute top-0 left-[20%] rtl:left-auto rtl:right-[20%] w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-10%] rtl:right-auto rtl:left-[-10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-28">
        
        {/* ================= 1. HERO SECTION ================= */}
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-emerald-500/10 border border-emerald-500/30 px-5 py-2 rounded-full text-emerald-400 text-sm font-semibold shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <Building2 className="w-4 h-4" />
            <span>{t.companyNum}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-lg">
            {t.title}
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed font-medium mt-4">
            {t.subtitle}
          </p>
        </section>

        {/* ================= 2. LEGAL, PRIVACY & WHAT WE DO ================= */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 hover:border-emerald-500/50 p-8 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 shadow-lg group">
            <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-7 h-7 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">{t.legalTitle}</h3>
            <p className="text-zinc-400 leading-relaxed">{t.legalDesc}</p>
          </div>

          <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 hover:border-cyan-500/50 p-8 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 shadow-lg group">
            <div className="w-14 h-14 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FileKey className="w-7 h-7 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">{t.privacyTitle}</h3>
            <p className="text-zinc-400 leading-relaxed">{t.privacyDesc}</p>
          </div>

          <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 hover:border-emerald-500/50 p-8 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 shadow-lg group">
            <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-7 h-7 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">{t.whatWeDoTitle}</h3>
            <p className="text-zinc-400 leading-relaxed">{t.whatWeDoDesc}</p>
          </div>

        </section>

        {/* ================= 3. OUR TEAM ================= */}
        <section className="bg-zinc-950/50 border border-zinc-800/50 rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 rtl:right-auto rtl:left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px]"></div>
          
          <div className="text-center mb-12 space-y-3 relative z-10">
            <h2 className="text-3xl font-bold text-white">{t.teamTitle}</h2>
            <p className="text-zinc-400">{t.teamSubtitle}</p>
          </div>

          {/* چیدمان ۴ ستونه برای ۴ نفر */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-center relative z-10">
            {team.map((member, idx) => (
              <div key={idx} className="space-y-4 group cursor-default">
                {/* باکس تصویر با افکت سه‌بعدی و حاشیه نئونی در حالت هاور */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto relative rounded-full border-2 border-zinc-700 group-hover:border-emerald-500 p-1 transition-all duration-300 shadow-lg group-hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] group-hover:scale-105">
                  <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-bold text-base group-hover:text-emerald-400 transition-colors">{member.name}</h4>
                  <p className="text-zinc-400 text-xs mt-1 leading-relaxed">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 4. THE SAFI ECOSYSTEM ================= */}
        <section className="space-y-12">
          
          <div className="text-center space-y-4">
            <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-cyan-500/10 border border-cyan-500/30 px-5 py-2 rounded-full text-cyan-400 text-sm font-semibold">
              <Network className="w-4 h-4" />
              <span>{t.networkBadge}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">
              {t.ecoTitle}
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              {t.ecoDesc}
            </p>
          </div>

          {/* Ecosystem Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecosystem.map((site, index) => (
              <a 
                key={index}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-zinc-900/40 backdrop-blur-xl border border-zinc-800 hover:border-emerald-500/50 p-6 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(16,185,129,0.15)] flex flex-col items-center text-center h-full"
              >
                <div className="absolute top-4 right-4 rtl:left-4 rtl:right-auto opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-5 h-5 text-emerald-400" />
                </div>

                <div className="w-24 h-24 mb-6 relative flex items-center justify-center bg-black/50 border border-zinc-700/50 rounded-2xl group-hover:scale-105 transition-transform p-3 shadow-inner">
                  <img 
                    src={site.logo} 
                    alt={site.name} 
                    className="w-full h-full object-contain drop-shadow-md"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/br-logo.png";
                    }}
                  />
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                  {site.name}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {site.desc}
                </p>
                
                <div className="absolute bottom-0 left-[10%] rtl:left-auto rtl:right-[10%] w-[80%] h-[2px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </a>
            ))}
          </div>

        </section>

      </div>
    </div>
  );
}