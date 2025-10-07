import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube, FaWhatsapp, FaSpa, FaAppleAlt, FaBrain, FaDumbbell, FaBed, FaUserTie } from "react-icons/fa";

// Translation objects for footer
const translations = {
  en: {
    // Brand & Tagline
    brandName: "ShopEase",
    brandTagline: "Your one-stop online shop for electronics, fashion, home essentials, and more. Discover top deals, fast delivery, and a seamless shopping experience!",
    
    // Navigation
    navigation: {
      title: "Quick Links",
      home: "Home",
      about: "About Us",
      blog: "Blog",
      contact: "Contact Us",
      services: "Services"
    },
    
    // Services
    services: {
      title: "Explore Services",
      electronics: "Electronics & Gadgets",
      fashion: "Fashion & Apparel",
      homeKitchen: "Home & Kitchen",
      beauty: "Beauty & Personal Care",
      sports: "Sports & Fitness",
      books: "Books & Stationery"
    },
    
    // Contact Info
    contactInfo: "Contact Us",
    address: "Address:",
    addressValue: "456 ShopEase Plaza, E-Commerce City",
    phone: "Phone:",
    phoneValue: "(555) 123-4567",
    email: "Email:",
    emailValue: "stackly.com",
    hours: "Hours:",
    hoursValue: "24/7 Online Support",
    followUs: "Follow Us",
    
    // Newsletter
    newsletter: "Newsletter",
    newsletterDesc: "Get exclusive offers, new arrivals, and shopping tips delivered to your inbox.",
    emailPlaceholder: "Your email",
    subscribe: "Subscribe",
    subscriptionSuccess: "Thanks for subscribing!",
    
    // Legal Links
    privacyPolicy: "Privacy Policy",
    termsConditions: "Terms & Conditions",
    disclaimer: "Disclaimer",
    copyright: "© 2025 ShopEase. All rights reserved."
  },
  
  ar: {
    // Brand & Tagline
    brandName: "شوب إيز",
    brandTagline: "متجرك الشامل عبر الإنترنت للإلكترونيات والأزياء والأساسيات المنزلية والمزيد. اكتشف أفضل العروض والتوصيل السريع وتجربة تسوق سلسة!",
    
    // Navigation
    navigation: {
      title: "روابط سريعة",
      home: "الرئيسية",
      about: "من نحن",
      blog: "المدونة",
      contact: "اتصل بنا",
      services: "الخدمات"
    },
    
    // Services
    services: {
      title: "استكشف الخدمات",
      electronics: "الإلكترونيات والأجهزة",
      fashion: "الأزياء والملابس",
      homeKitchen: "المنزل والمطبخ",
      beauty: "الجمال والعناية الشخصية",
      sports: "الرياضة واللياقة البدنية",
      books: "الكتب والقرطاسية"
    },
    
    // Contact Info
    contactInfo: "اتصل بنا",
    address: "العنوان:",
    addressValue: "456 ساحة شوب إيز، مدينة التجارة الإلكترونية",
    phone: "الهاتف:",
    phoneValue: "(555) 123-4567",
    email: "البريد الإلكتروني:",
    emailValue: "stackly.com",
    hours: "ساعات العمل:",
    hoursValue: "دعم عبر الإنترنت 24/7",
    followUs: "تابعنا",
    
    // Newsletter
    newsletter: "النشرة الإخبارية",
    newsletterDesc: "احصل على عروض حصرية ووصولات جديدة ونصائح التسوق مباشرة في صندوق بريدك.",
    emailPlaceholder: "بريدك الإلكتروني",
    subscribe: "اشترك",
    subscriptionSuccess: "شكراً لك على الاشتراك!",
    
    // Legal Links
    privacyPolicy: "سياسة الخصوصية",
    termsConditions: "الشروط والأحكام",
    disclaimer: "إخلاء المسؤولية",
    copyright: "© 2025 شوب إيز. جميع الحقوق محفوظة."
  },
  
  he: {
    // Brand & Tagline
    brandName: "שופ איז",
    brandTagline: "החנות המקוונת השלמה שלך לאלקטרוניקה, אופנה, חיוניות לבית ועוד. גלה מבצעים מעולים, משלוח מהיר וחוויית קנייה חלקה!",
    
    // Navigation
    navigation: {
      title: "קישורים מהירים",
      home: "בית",
      about: "אודותינו",
      blog: "בלוג",
      contact: "צור קשר",
      services: "שירותים"
    },
    
    // Services
    services: {
      title: "גלה שירותים",
      electronics: "אלקטרוניקה וגאדג'טים",
      fashion: "אופנה ולבוש",
      homeKitchen: "בית ומטבח",
      beauty: "יופי וטיפוח אישי",
      sports: "ספורט וכושר",
      books: "ספרים וכלי כתיבה"
    },
    
    // Contact Info
    contactInfo: "צור קשר",
    address: "כתובת:",
    addressValue: "456 רחבת שופ איז, עיר המסחר האלקטרוני",
    phone: "טלפון:",
    phoneValue: "(555) 123-4567",
    email: "אימייל:",
    emailValue: "stackly.com",
    hours: "שעות:",
    hoursValue: "תמיכה מקוונת 24/7",
    followUs: "עקבו אחרינו",
    
    // Newsletter
    newsletter: "ניוזלטר",
    newsletterDesc: "קבל הצעות בלעדיות, הגעות חדשות וטיפים לקנייה ישירות לתיבת המייל שלך.",
    emailPlaceholder: "האימייל שלך",
    subscribe: "הירשם",
    subscriptionSuccess: "תודה על ההרשמה!",
    
    // Legal Links
    privacyPolicy: "מדיניות פרטיות",
    termsConditions: "תנאים והגבלות",
    disclaimer: "כתב ויתור",
    copyright: "© 2025 שופ איז. כל הזכויות שמורות."
  }
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentLangCode, setCurrentLangCode] = useState('en');
  
  // Helper functions
  const t = (key) => {
    try {
      if (!translations || typeof translations !== 'object') {
        console.warn('Translations object not found, using key as fallback');
        return key;
      }
      
      if (!translations[currentLangCode]) {
        console.warn(`Language '${currentLangCode}' not found, falling back to English`);
        return getNestedValue(translations.en, key) || key;
      }
      
      const translation = getNestedValue(translations[currentLangCode], key) || getNestedValue(translations.en, key) || key;
      
      if (translation === key && process.env.NODE_ENV === 'development') {
        console.warn(`Missing translation for key '${key}' in language '${currentLangCode}'`);
      }
      
      return translation;
    } catch (error) {
      console.error('Translation error:', error);
      return key;
    }
  };

  // Helper function to get nested object values
  const getNestedValue = (obj, path) => {
    return path.split('.').reduce((current, key) => current && current[key], obj);
  };
  
  const isRTL = currentLangCode === 'ar' || currentLangCode === 'he';

  // Dark mode functionality
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedDarkMode);
  }, []);

  useEffect(() => {
    const handleDarkModeChange = (event) => {
      setIsDarkMode(event.detail);
    };

    window.addEventListener('darkModeChanged', handleDarkModeChange);
    return () => window.removeEventListener('darkModeChanged', handleDarkModeChange);
  }, []);

  // Language change handling
  useEffect(() => {
    const handleLanguageChange = (event) => {
      if (event.detail && event.detail.code) {
        setCurrentLangCode(event.detail.code);
        localStorage.setItem('selectedLanguage', event.detail.code);
      }
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    
    // Load saved language preference with validation
    const savedLangCode = localStorage.getItem('selectedLanguage');
    const validLanguages = ['en', 'ar', 'he'];
    const defaultLang = validLanguages.includes(savedLangCode) ? savedLangCode : 'en';
    
    setCurrentLangCode(defaultLang);

    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000); // Hide message after 3s
  };

  return (
    <footer 
      className={`${isDarkMode ? 'bg-black border-gray-700 text-gray-300' : 'bg-white border-gray-200 text-gray-700'} border-t pt-10 pb-4 px-4 md:px-0 ${isRTL ? 'rtl' : 'ltr'}`}
      style={{ direction: isRTL ? 'rtl' : 'ltr' }}
      lang={currentLangCode}
    >
      <div className={`max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 pb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
                 {/* Brand & Tagline */}
         <div className={`flex flex-col ${isRTL ? 'items-end' : 'items-start'} space-y-3`}>
           <img src="/src/assets/logo.png" alt="Logo" className="h-28 w-28 object-contain" />
           <span className="font-bold text-lg" style={{ color: '#E57373' }}>{t('brandName')}</span>
           <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-gray-600'} ${isRTL ? 'text-right' : 'text-left'}`}>{t('brandTagline')}</span>
         </div>
        {/* Quick Navigation */}
        <div>
          <h3 className="font-semibold mb-3" style={{ color: '#E57373' }}>{t('navigation.title')}</h3>
          <ul className="space-y-2">
            <li><Link to="/home1" className="hover:text-blue-600">{t('navigation.home')}</Link></li>
            <li><Link to="/about" className="hover:text-blue-600">{t('navigation.about')}</Link></li>
            <li><Link to="/blog" className="hover:text-blue-600">{t('navigation.blog')}</Link></li>
            <li><Link to="/contact" className="hover:text-blue-600">{t('navigation.contact')}</Link></li>
            <li><Link to="/services" className="hover:text-blue-600">{t('navigation.services')}</Link></li>
          </ul>
        </div>
                 {/* Explore Services */}
         <div>
           <h3 className="font-semibold mb-3" style={{ color: '#E57373' }}>{t('services.title')}</h3>
           <ul className="space-y-2">
             <li>
               <Link 
                 to="/electronics" 
                 className="hover:text-blue-600"
                 onClick={() => {
                   // Small delay to ensure route navigation completes first
                   setTimeout(() => {
                     window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                   }, 100);
                 }}
               >
                 {t('services.electronics')}
               </Link>
             </li>
             <li>
               <Link 
                 to="/fashion" 
                 className="hover:text-blue-600"
                 onClick={() => {
                   setTimeout(() => {
                     window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                   }, 100);
                 }}
               >
                 {t('services.fashion')}
               </Link>
             </li>
             <li>
               <Link 
                 to="/furniture" 
                 className="hover:text-blue-600"
                 onClick={() => {
                   setTimeout(() => {
                     window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                   }, 100);
                 }}
               >
                 {t('services.homeKitchen')}
               </Link>
             </li>
             <li>
               <Link 
                 to="/beauty" 
                 className="hover:text-blue-600"
                 onClick={() => {
                   setTimeout(() => {
                     window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                   }, 100);
                 }}
               >
                 {t('services.beauty')}
               </Link>
             </li>
             <li>
               <Link 
                 to="/sports" 
                 className="hover:text-blue-600"
                 onClick={() => {
                   setTimeout(() => {
                     window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                   }, 100);
                 }}
               >
                 {t('services.sports')}
               </Link>
             </li>
             <li>
               <Link 
                 to="/stationary" 
                 className="hover:text-blue-600"
                 onClick={() => {
                   setTimeout(() => {
                     window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                   }, 100);
                 }}
               >
                 {t('services.books')}
               </Link>
             </li>
           </ul>
         </div>
                 {/* Contact Info */}
         <div>
           <h3 className="font-semibold mb-3" style={{ color: '#E57373' }}>{t('contactInfo')}</h3>
           <ul className={`space-y-2 text-sm ${isRTL ? 'text-right' : 'text-left'}`}>
             <li><span className="font-medium">{t('address')}:</span> {t('addressValue')}</li>
             <li><span className="font-medium">{t('phone')}:</span> {t('phoneValue')}</li>
             <li><span className="font-medium">{t('email')}:</span> <a href="mailto:stackly.com" className="hover:text-blue-600">{t('emailValue')}</a></li>
             <li><span className="font-medium">{t('hours')}:</span> {t('hoursValue')}</li>
           </ul>
           {/* Social Media Icons */}
           <div className="mt-4">
             <h4 className="font-medium mb-2 text-sm" style={{ color: '#E57373' }}>{t('followUs')}</h4>
             <div className={`flex ${isRTL ? 'space-x-reverse space-x-3' : 'space-x-3'}`}>
               <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={`transition-colors ${
                 isDarkMode ? 'text-white hover:text-pink-500' : 'text-gray-700 hover:text-pink-500'
               }`}><FaInstagram size={18} /></a>
               <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={`transition-colors ${
                 isDarkMode ? 'text-white hover:text-blue-700' : 'text-gray-700 hover:text-blue-700'
               }`}><FaFacebookF size={18} /></a>
               <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`transition-colors ${
                 isDarkMode ? 'text-white hover:text-blue-600' : 'text-gray-700 hover:text-blue-600'
               }`}><FaLinkedinIn size={18} /></a>
               <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className={`transition-colors ${
                 isDarkMode ? 'text-white hover:text-red-600' : 'text-gray-700 hover:text-red-600'
               }`}><FaYoutube size={18} /></a>
               <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className={`transition-colors ${
                 isDarkMode ? 'text-white hover:text-[#E57373]' : 'text-gray-700 hover:text-[#E57373]'
               }`}><FaWhatsapp size={18} /></a>
             </div>
           </div>
         </div>
        {/* Newsletter Signup */}
        <div>
          <h3 className="font-semibold mb-3" style={{ color: '#E57373' }}>{t('newsletter')}</h3>
          <p className={`text-sm mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>{t('newsletterDesc')}</p>
          <form className={`flex flex-col gap-2 w-full ${isRTL ? 'items-end' : 'items-start'}`} onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder={t('emailPlaceholder')}
              className={`px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 w-full ${isRTL ? 'text-right' : 'text-left'}`} 
              style={{ '--tw-ring-color': '#E57373' }}
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              dir={isRTL ? 'rtl' : 'ltr'}
            />
            <button
              type="submit"
              className="text-white px-4 py-2 rounded whitespace-nowrap" style={{ backgroundColor: '#E57373' }}
            >
              {t('subscribe')}
            </button>
          </form>
          {subscribed && (
            <div className={`mt-2 text-[#E57373] text-sm font-semibold ${isRTL ? 'text-right' : 'text-left'}`}>{t('subscriptionSuccess')}</div>
          )}
        </div>
      </div>
             {/* Legal Links */}
       <div className={`max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center border-t border-gray-100 pt-4 gap-4 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
         <div className={`flex flex-wrap gap-4 text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
           <a href="#" className="hover:text-blue-600">{t('privacyPolicy')}</a>
           <a href="#" className="hover:text-blue-600">{t('termsConditions')}</a>
           <a href="#" className="hover:text-blue-600">{t('disclaimer')}</a>
         </div>
       </div>
      {/* Copyright */}
      <div className={`max-w-7xl mx-auto text-center text-xs text-gray-400 pt-4 ${isRTL ? 'text-right' : ''}`}>
        {t('copyright')}
      </div>
    </footer>
  );
} 