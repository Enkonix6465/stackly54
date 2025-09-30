import React, { useState, useEffect } from "react";

const ImpactMetrics = ({ t, isRTL }) => {
  // Language states
  const [currentLangCode, setCurrentLangCode] = useState("en");
  const [currentIsRTL, setCurrentIsRTL] = useState(false);

  // Default translations if not provided via props
  const defaultTranslations = {
    en: {
      impactTitle: "POWERING ONLINE SHOPPING",
      impactSubtitle: "WITH TRUSTED IMPACT",
      knowMoreAboutUs: "Know More About us",
      impactDescription: "From seamless orders to fast delivery and top-rated support, our e-commerce platform is dedicated to delivering the best shopping experience for customers worldwide.",
      ordersDelivered: "ORDERS DELIVERED",
      happyCustomers: "HAPPY CUSTOMERS",
      customerSupport: "CUSTOMER SUPPORT",
      satisfactionRate: "SATISFACTION RATE"
    },
    ar: {
      impactTitle: "تشغيل التسوق عبر الإنترنت",
      impactSubtitle: "بتأثير موثوق",
      knowMoreAboutUs: "اعرف المزيد عنا",
      impactDescription: "من الطلبات السلسة إلى التسليم السريع والدعم المتميز، منصة التجارة الإلكترونية الخاصة بنا مكرسة لتقديم أفضل تجربة تسوق للعملاء في جميع أنحاء العالم.",
      ordersDelivered: "طلبات تم تسليمها",
      happyCustomers: "عملاء سعداء",
      customerSupport: "دعم العملاء",
      satisfactionRate: "معدل الرضا"
    },
    he: {
      impactTitle: "הפעלת קניות אונליין",
      impactSubtitle: "עם השפעה מהימנה",
      knowMoreAboutUs: "למד עוד עלינו",
      impactDescription: "מהזמנות חלקות למשלוח מהיר ותמיכה מובילה, פלטפורמת המסחר האלקטרוני שלנו מוקדשת למתן חווית הקנייה הטובה ביותר ללקוחות ברחבי העולם.",
      ordersDelivered: "הזמנות נמסרו",
      happyCustomers: "לקוחות מרוצים",
      customerSupport: "תמיכת לקוחות",
      satisfactionRate: "שיעור שביעות רצון"
    }
  };

  // Use provided translation function or create default one
  const translate = t || ((key) => defaultTranslations[currentLangCode]?.[key] || defaultTranslations.en[key]);
  const rtlDirection = isRTL !== undefined ? isRTL : currentIsRTL;

  // Load language settings and listen for changes
  useEffect(() => {
    if (!t) { // Only manage language state if not provided via props
      const savedLangCode = localStorage.getItem('selectedLanguage') || 'en';
      setCurrentLangCode(savedLangCode);
      setCurrentIsRTL(savedLangCode === 'ar' || savedLangCode === 'he');

      const handleLanguageChange = (event) => {
        const { code, isRTL: rtl } = event.detail;
        setCurrentLangCode(code);
        setCurrentIsRTL(rtl);
      };
      
      window.addEventListener('languageChanged', handleLanguageChange);
      
      return () => {
        window.removeEventListener('languageChanged', handleLanguageChange);
      };
    }
  }, [t]);

  return (
    <section 
      className="relative w-full h-[350px] md:h-[400px] flex items-center justify-center overflow-hidden bg-black/80"
      style={{ direction: rtlDirection ? 'rtl' : 'ltr' }}
    >
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/src/assets/impact.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className={`relative z-20 w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-10 gap-8 ${rtlDirection ? 'md:flex-row-reverse' : ''}`}>
        {/* Left: Headline and Button */}
        <div className={`flex-1 flex flex-col gap-6 min-w-[250px] ${rtlDirection ? 'items-end text-right' : 'items-start text-left'}`}>
          <h2 className="text-2xl md:text-3xl font-bold leading-tight text-black dark:text-white">
            {translate('impactTitle')}<br />{translate('impactSubtitle')}
          </h2>
          <button className="bg-[#B16B6B] text-white px-6 py-2 rounded hover:bg-[#a05c5c] transition text-sm font-medium shadow">
            {translate('knowMoreAboutUs')}
          </button>
        </div>
        {/* Right: Description and Metrics */}
        <div className="flex-1 flex flex-col gap-6 min-w-[250px]">
          <p className={`text-xs md:text-sm text-gray-700 dark:text-gray-200 max-w-xs mb-4 ${rtlDirection ? 'text-right' : 'text-left'}`}>
            {translate('impactDescription')}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-black dark:text-white">10K+</div>
              <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 mt-1">{translate('ordersDelivered')}</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-black dark:text-white">5K+</div>
              <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 mt-1">{translate('happyCustomers')}</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-black dark:text-white">24/7</div>
              <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 mt-1">{translate('customerSupport')}</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-black dark:text-white">98%</div>
              <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 mt-1">{translate('satisfactionRate')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
