import React, { useState, useEffect } from 'react';
import Header from '../../Header.jsx';
import Footer from '../../footer.jsx';
import AOS from 'aos';
import '../../aos-custom.css';

// Add custom RTL styles
const customStyles = `
  /* RTL-specific styles */
  .rtl {
    direction: rtl;
  }

  .rtl .flex-row-reverse {
    flex-direction: row-reverse;
  }

  .rtl .text-right {
    text-align: right;
  }

  .rtl .mr-3 {
    margin-right: 0;
    margin-left: 0.75rem;
  }

  .rtl .ml-3 {
    margin-left: 0;
    margin-right: 0.75rem;
  }

  .rtl .mr-4 {
    margin-right: 0;
    margin-left: 1rem;
  }

  .rtl .ml-4 {
    margin-left: 0;
    margin-right: 1rem;
  }

  .rtl .pr-6 {
    padding-right: 1.5rem;
    padding-left: 0;
  }

  .rtl .pl-6 {
    padding-left: 1.5rem;
    padding-right: 0;
  }

  .rtl .justify-end {
    justify-content: flex-end;
  }

  .rtl .items-end {
    align-items: flex-end;
  }
`;

// Inject styles into document head
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = customStyles;
  document.head.appendChild(styleSheet);
}

// Translation objects for electronics page
const translations = {
  en: {
    // Hero section
    heroTitle: "Upgrade Life",
    heroTitleAccent: "with Tech",
    heroSubtitle: "Shop the latest electronic gadgets, smart devices, and accessories for every need and lifestyle.",
    shopNow: "Shop Now",
    
    // Products section
    exploreTitle: "Explore",
    exploreAccent: "Our Gadgets",
    exploreSubtitle: "Transform your life with the latest technology and innovative gadgets",
    elevateLifestyle: "Elevate Your Lifestyle",
    elevateDescription: "Discover the latest in smart gadgets and innovative electronics designed to simplify your daily routine, boost productivity, and enhance your entertainment experience. Upgrade your world with our curated selection of cutting-edge products.",
    
    // Benefits
    benefits: [
      "Latest technology and innovation",
      "Enhances productivity and convenience", 
      "Smart features for modern living",
      "Energy efficient and eco-friendly",
      "Reliable customer support",
      "Affordable prices and great deals"
    ],
    
    // Warranty section
    warrantyTitle: "Warranty & Guarantee",
    warrantyAccent: "Guarantee",
    warrantyPrograms: [
      {
        title: "Comprehensive Warranty",
        description: "All our products come with a standard 1-year warranty covering manufacturing defects and hardware failures."
      },
      {
        title: "Extended Protection Plans", 
        description: "Choose from a range of extended warranty options for up to 3 years of additional peace of mind."
      },
      {
        title: "Easy Claim Process",
        description: "Register your product online and file warranty claims quickly with our hassle-free digital process."
      },
      {
        title: "Replacement & Repairs",
        description: "Enjoy free repairs or product replacement for eligible warranty claims, subject to terms and conditions."
      },
      {
        title: "Customer Support",
        description: "Our dedicated support team is available 24/7 to assist you with warranty questions and claim status."
      },
      {
        title: "Satisfaction Guarantee",
        description: "If you are not satisfied with your purchase, take advantage of our 7-day return and refund policy."
      }
    ],
    
    // How it works
    howItWorks: [
      "Browse our wide range of electronic gadgets",
      "Add your favorite products to the cart",
      "Securely checkout with multiple payment options", 
      "Get fast and reliable delivery to your doorstep",
      "Enjoy after-sales support and warranty services"
    ],
    
    // Features
    features: [
      "Free shipping on select products",
      "Easy returns and exchanges",
      "24/7 customer support", 
      "Exclusive member discounts"
    ],
    
    // Products
    products: {
      gamingLaptop: "Gaming Laptop",
      wirelessMouse: "Wireless Mouse",
      smartWatch: "SmartWatch", 
      samsung: "Samsung",
      smartTV: "Smart TV 55\"",
      wirelessKeyboard: "Wireless Keyboard",
      headphones: "Headphones",
      iphone: "iPhone",
      reviews: "Reviews",
      deal: "Deal",
      buyNow: "Buy now"
    },
    
    // CTA section
    ctaTitle: "Ready to Upgrade Your Tech?",
    ctaSubtitle: "Discover the best deals on the latest electronic gadgets, smart devices, and accessories. Shop now and enjoy exclusive offers, fast shipping, and top-notch customer support!",
    ctaButton: "Shop Electronics Now",
    
    // Alt texts
    altTexts: {
      latestTechnology: "Latest Technology",
      reducesAnxiety: "Reduces Anxiety", 
      electronicsBenefits: "Electronics Benefits",
      electronicGadget: "Electronic Gadget",
      boostsEnergy: "Boosts Energy",
      electronicsSteps: "Electronics Steps"
    },
    
    // Step label
    step: "Step",
    
    // Perfect Product text
    findPerfectProduct: "Find Your Perfect Product, Effortlessly",
    
    // Start Journey button
    startYourJourney: "Start Your Journey",
    
    // Recommendations section
    ourRecommendations: "Our recommendations !!!",
    discoverTrending: "Discover trending gadgets handpicked for you.",
    shopBestDeals: "Shop the best deals and exclusive offers now!"
  },
  ar: {
    // Hero section
    heroTitle: "ارتق بالحياة",
    heroTitleAccent: "مع التكنولوجيا",
    heroSubtitle: "تسوق أحدث الأدوات الإلكترونية والأجهزة الذكية والإكسسوارات لكل حاجة وأسلوب حياة.",
    shopNow: "تسوق الآن",
    
    // Products section
    exploreTitle: "استكشف",
    exploreAccent: "أدواتنا",
    exploreSubtitle: "حول حياتك مع أحدث التقنيات والأدوات المبتكرة",
    elevateLifestyle: "ارفع مستوى نمط حياتك",
    elevateDescription: "اكتشف الأحدث في الأدوات الذكية والإلكترونيات المبتكرة المصممة لتبسيط روتينك اليومي، وتعزيز الإنتاجية، وتحسين تجربة الترفيه. ارتق بعالمك مع مجموعتنا المنتقاة من المنتجات المتطورة.",
    
    // Benefits
    benefits: [
      "أحدث التقنيات والابتكارات",
      "يعزز الإنتاجية والراحة",
      "ميزات ذكية للحياة العصرية", 
      "موفر للطاقة وصديق للبيئة",
      "دعم عملاء موثوق",
      "أسعار معقولة وصفقات رائعة"
    ],
    
    // Warranty section
    warrantyTitle: "الضمان والكفالة",
    warrantyAccent: "الكفالة",
    warrantyPrograms: [
      {
        title: "ضمان شامل",
        description: "جميع منتجاتنا تأتي مع ضمان قياسي لمدة سنة واحدة يغطي عيوب التصنيع وأعطال الأجهزة."
      },
      {
        title: "خطط حماية موسعة",
        description: "اختر من مجموعة من خيارات الضمان الممدد لمدة تصل إلى 3 سنوات من راحة البال الإضافية."
      },
      {
        title: "عملية مطالبة سهلة",
        description: "سجل منتجك عبر الإنترنت وقدم مطالبات الضمان بسرعة من خلال عمليتنا الرقمية الخالية من المتاعب."
      },
      {
        title: "الاستبدال والإصلاحات",
        description: "استمتع بالإصلاحات المجانية أو استبدال المنتج للمطالبات المؤهلة للضمان، وفقاً للشروط والأحكام."
      },
      {
        title: "دعم العملاء",
        description: "فريق الدعم المخصص لدينا متاح على مدار الساعة طوال أيام الأسبوع لمساعدتك في أسئلة الضمان وحالة المطالبة."
      },
      {
        title: "ضمان الرضا",
        description: "إذا لم تكن راضياً عن عملية الشراء، استفد من سياسة الإرجاع والاسترداد لمدة 7 أيام."
      }
    ],
    
    // How it works
    howItWorks: [
      "تصفح مجموعتنا الواسعة من الأدوات الإلكترونية",
      "أضف منتجاتك المفضلة إلى السلة",
      "ادفع بأمان مع خيارات دفع متعددة",
      "احصل على توصيل سريع وموثوق إلى باب منزلك", 
      "استمتع بدعم ما بعد البيع وخدمات الضمان"
    ],
    
    // Features
    features: [
      "شحن مجاني على منتجات مختارة",
      "إرجاع واستبدال سهل",
      "دعم عملاء على مدار الساعة",
      "خصومات حصرية للأعضاء"
    ],
    
    // Products
    products: {
      gamingLaptop: "لابتوب ألعاب",
      wirelessMouse: "فأرة لاسلكية", 
      smartWatch: "ساعة ذكية",
      samsung: "سامسونغ",
      smartTV: "تلفزيون ذكي 55 بوصة",
      wirelessKeyboard: "لوحة مفاتيح لاسلكية",
      headphones: "سماعات رأس",
      iphone: "آيفون",
      reviews: "مراجعات",
      deal: "عرض",
      buyNow: "اشتر الآن"
    },
    
    // CTA section
    ctaTitle: "مستعد لترقية تقنيتك؟",
    ctaSubtitle: "اكتشف أفضل الصفقات على أحدث الأدوات الإلكترونية والأجهزة الذكية والإكسسوارات. تسوق الآن واستمتع بالعروض الحصرية والشحن السريع ودعم العملاء الممتاز!",
    ctaButton: "تسوق الإلكترونيات الآن",
    
    // Alt texts
    altTexts: {
      latestTechnology: "أحدث التقنيات",
      reducesAnxiety: "يقلل القلق",
      electronicsBenefits: "فوائد الإلكترونيات", 
      electronicGadget: "جهاز إلكتروني",
      boostsEnergy: "يعزز الطاقة",
      electronicsSteps: "خطوات الإلكترونيات"
    },
    
    // Step label
    step: "خطوة",
    
    // Perfect Product text
    findPerfectProduct: "اعثر على منتجك المثالي بسهولة",
    
    // Start Journey button
    startYourJourney: "ابدأ رحلتك",
    
    // Recommendations section
    ourRecommendations: "!!! توصياتنا",
    discoverTrending: "اكتشف الأدوات الرائجة المختارة خصيصاً لك.",
    shopBestDeals: "تسوق أفضل الصفقات والعروض الحصرية الآن!"
  },
  he: {
    // Hero section
    heroTitle: "שדרג את החיים",
    heroTitleAccent: "עם טכנולוגיה",
    heroSubtitle: "קנה את החדשנות האלקטרונית העדכנית ביותר, מכשירים חכמים ואביזרים לכל צורך ואורח חיים.",
    shopNow: "קנה עכשיו",
    
    // Products section
    exploreTitle: "חקור",
    exploreAccent: "את הגאדג'טים שלנו",
    exploreSubtitle: "שנה את חייך עם הטכנולוגיה החדישה והגאדג'טים החדשניים",
    elevateLifestyle: "העלה את רמת אורח החיים שלך",
    elevateDescription: "גלה את החדש ביותר בגאדג'טים חכמים ואלקטרוניקה חדשנית המיועדת לפשט את השגרה היומית שלך, להגביר פרודוקטיביות ולשפר את חוויית הבידור שלך. שדרג את העולם שלך עם הבחירה הקפדנית שלנו של מוצרים מתקדמים.",
    
    // Benefits
    benefits: [
      "טכנולוגיה וחדשנות העדכנית ביותר",
      "משפר פרודוקטיביות ונוחות",
      "תכונות חכמות לחיים מודרניים",
      "חסכוני באנרגיה וידידותי לסביבה",
      "תמיכת לקוחות אמינה",
      "מחירים סבירים ומבצעים נהדרים"
    ],
    
    // Warranty section
    warrantyTitle: "אחריות וערבות",
    warrantyAccent: "ערבות",
    warrantyPrograms: [
      {
        title: "אחריות מקיפה",
        description: "כל המוצרים שלנו מגיעים עם אחריות סטנדרטית של שנה אחת המכסה פגמי ייצור וכשלי חומרה."
      },
      {
        title: "תוכניות הגנה מורחבות",
        description: "בחר ממגוון אפשרויות אחריות מורחבת למשך עד 3 שנים של שקט נפשי נוסף."
      },
      {
        title: "תהליך תביעה קל",
        description: "רשום את המוצר שלך באינטרנט והגש תביעות אחריות במהירות עם התהליך הדיגיטלי הנוח שלנו."
      },
      {
        title: "החלפה ותיקונים",
        description: "תיהנה מתיקונים בחינם או החלפת מוצר לתביעות אחריות זכאיות, בכפוף לתנאים והגבלות."
      },
      {
        title: "תמיכת לקוחות",
        description: "צוות התמיכה הייעודי שלנו זמין 24/7 לסייע לך בשאלות אחריות ומצב תביעה."
      },
      {
        title: "ערבות שביעות רצון",
        description: "אם אינך מרוצה מהרכישה שלך, נצל את מדיניות ההחזרה והחזר הכספי של 7 ימים."
      }
    ],
    
    // How it works
    howItWorks: [
      "עיין במגוון הרחב שלנו של גאדג'טים אלקטרוניים",
      "הוסף את המוצרים המועדפים שלך לעגלה",
      "שלם בבטחה עם אפשרויות תשלום מרובות",
      "קבל משלוח מהיר ואמין עד לפתח ביתך",
      "תיהנה מתמיכה לאחר מכירה ושירותי אחריות"
    ],
    
    // Features
    features: [
      "משלוח חינם על מוצרים נבחרים",
      "החזרות והחלפות קלות",
      "תמיכת לקוחות 24/7",
      "הנחות בלעדיות לחברים"
    ],
    
    // Products
    products: {
      gamingLaptop: "לפטופ גיימינג",
      wirelessMouse: "עכבר אלחוטי",
      smartWatch: "שעון חכם",
      samsung: "סמסונג", 
      smartTV: "טלוויזיה חכמה 55 אינץ'",
      wirelessKeyboard: "מקלדת אלחוטית",
      headphones: "אוזניות",
      iphone: "אייפון",
      reviews: "ביקורות",
      deal: "מבצע",
      buyNow: "קנה עכשיו"
    },
    
    // CTA section
    ctaTitle: "מוכן לשדרג את הטכנולוגיה שלך?",
    ctaSubtitle: "גלה את המבצעים הטובים ביותר על הגאדג'טים האלקטרוניים החדישים ביותר, מכשירים חכמים ואביזרים. קנה עכשיו ותיהנה מהצעות בלעדיות, משלוח מהיר ותמיכת לקוחות ברמה הגבוהה ביותר!",
    ctaButton: "קנה אלקטרוניקה עכשיו",
    
    // Alt texts
    altTexts: {
      latestTechnology: "טכנולוגיה מתקדמת",
      reducesAnxiety: "מפחית חרדה",
      electronicsBenefits: "יתרונות אלקטרוניקה",
      electronicGadget: "מכשיר אלקטרוני", 
      boostsEnergy: "מעלה אנרגיה",
      electronicsSteps: "שלבי אלקטרוניקה"
    },
    
    // Step label
    step: "שלב",
    
    // Perfect Product text
    findPerfectProduct: "מצא את המוצר המושלם שלך בקלות",
    
    // Start Journey button
    startYourJourney: "התחל את המסע שלך",
    
    // Recommendations section
    ourRecommendations: "!!! ההמלצות שלנו",
    discoverTrending: "גלה גאדג'טים טרנדיים שנבחרו במיוחד עבורך.",
    shopBestDeals: "קנה את המבצעים הטובים ביותר והצעות בלעדיות עכשיו!"
  }
};
import electronicsHeroVideo from '../../assets/p1.mp4';
import electronicsBenefitsBg from '../../assets/electronic1.jpg';
import electronicsSteps from '../../assets/electronic6.png';
import electronic2 from '../../assets/electronic2.jpg';
import electronic3 from '../../assets/electronic3.jpg';
import electronic6 from '../../assets/electronic6.png';
import electronic5 from '../../assets/electronic5.jpg';
import electronic1 from '../../assets/electronic1.jpg';
import tv from '../../assets/tv.jpg';
// Import more suitable product images
import appleImg from '../../assets/apple1.jpg';  // For iPhone 14
import samsungImg from '../../assets/samsung1.jpg';  // For Smartwatch
import sonyImg from '../../assets/sony1.jpg';  // For Headphones Pro
import electronic4 from '../../assets/electronic4.jpg'; 
import mouse from '../../assets/mouse.jpg' // For TWS Earbuds
const ElectronicGadgets = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentLangCode, setCurrentLangCode] = useState('en');
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedDarkMode);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Translation function with dot notation support
  const t = (key) => {
    if (!translations || !currentLangCode) {
      return key;
    }
    
    // Handle nested object keys like 'products.gamingLaptop'
    const keys = key.split('.');
    let value = translations[currentLangCode];
    
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }
    
    // Fallback to English if not found
    if (value === undefined) {
      value = translations.en;
      for (const k of keys) {
        value = value?.[k];
        if (value === undefined) break;
      }
    }
    
    // Return array as-is, string as-is, or fallback to key
    return value !== undefined ? value : key;
  };

  const scrollToBenefits = () => {
    const benefitsSection = document.getElementById('key-benefits');
    if (benefitsSection) {
      benefitsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing-section');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Listen for dark mode changes from Header
  useEffect(() => {
    const handleDarkModeChange = (event) => {
      setIsDarkMode(event.detail);
    };

    window.addEventListener('darkModeChanged', handleDarkModeChange);
    return () => {
      window.removeEventListener('darkModeChanged', handleDarkModeChange);
    };
  }, []);

  // Language functionality
  useEffect(() => {
    // Load saved language preference
    const savedLangCode = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLangCode(savedLangCode);
    setIsRTL(savedLangCode === 'ar' || savedLangCode === 'he');
  }, []);

  useEffect(() => {
    // Listen for language change events from Header
    const handleLanguageChange = (event) => {
      const newLangCode = event.detail.code;
      setCurrentLangCode(newLangCode);
      setIsRTL(newLangCode === 'ar' || newLangCode === 'he');
      localStorage.setItem('selectedLanguage', newLangCode);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  // Scroll to top on component mount (when page loads)
  useEffect(() => {
    // Use a small timeout to ensure the page is fully rendered
    const timer = setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  // Also scroll to top whenever the component remounts or location changes
  useEffect(() => {
    const handleRouteChange = () => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });
    };
    
    // Immediate scroll on mount
    handleRouteChange();
    
    // Listen for route changes (optional, but can help)
    window.addEventListener('popstate', handleRouteChange);
    
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const benefits = t('benefits');
  const programs = t('warrantyPrograms');
  const howItWorks = t('howItWorks');
  const features = t('features');

  const containerClasses = "min-h-screen w-full overflow-x-hidden transition-colors duration-300 " + 
    (isDarkMode ? 'bg-gray-900' : 'bg-white') + " " + 
    (isRTL ? 'rtl' : 'ltr');

  return (
    <div 
      className={containerClasses}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Header />

      {/* Hero Section */}
      <section className="w-full h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 relative overflow-hidden max-w-full">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={electronicsHeroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className={`relative z-10 max-w-4xl px-4 w-full ${isRTL ? 'text-right' : 'text-center'}`}>
          <h1 className={`text-5xl sm:text-6xl font-extrabold text-white mb-6 sm:mb-8 leading-tight drop-shadow-lg ${isRTL ? 'text-right' : 'text-center'}`} data-aos="fade-up">
            <span style={{ color: '#E57373' }}>{t('heroTitle')}</span> {t('heroTitleAccent')}
          </h1>
          <p className={`text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white mb-8 sm:mb-10 max-w-4xl mx-auto leading-relaxed ${isRTL ? 'text-right' : 'text-center'}`} data-aos="fade-up" data-aos-delay="200">
            {t('heroSubtitle')}
          </p>
          <button
            onClick={scrollToBenefits}
            className="bg-white text-[#E57373] font-semibold px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full shadow-lg hover:bg-gray-100 transition text-base sm:text-lg md:text-xl transform hover:scale-105" data-aos="fade-up" data-aos-delay="400">
            {t('shopNow')}
          </button>
        </div>
      </section>

      {/*peoducts Section */}
      <section id="key-benefits" className={`w-full text-justify py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up" data-aos-duration="1000" data-aos-once="false">
        <div className="max-w-7xl mx-auto w-full overflow-hidden">
          <div className={`mb-16 ${isRTL ? 'text-right' : 'text-center'}`} data-aos="fade-up" data-aos-delay="200" data-aos-once="false">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              {t('exploreTitle')} <span style={{ color: '#F06292', fontWeight: 700 }}>{t('exploreAccent')}</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-2xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('exploreSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-center">
            {/* Left Cards */}
            <div className="space-y-4 sm:space-y-6" data-aos="fade-right" data-aos-delay="300" data-aos-once="false">
              <div
                className={`p-4 sm:p-6 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-auto min-h-[200px] sm:min-h-[256px] ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}
                data-aos="fade-right"
                data-aos-delay="400"
                data-aos-once="false"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={electronic3}
                    alt={t('altTexts.latestTechnology')}
                    className="w-full h-48 object-cover rounded-2xl"
                  />
                  {/* Price Tag */}
                  <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    $299
                  </div>
                </div>
              </div>

              <div
                className={`p-4 sm:p-6 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-auto min-h-[200px] sm:min-h-[256px] ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}
                data-aos="fade-right"
                data-aos-delay="500"
                data-aos-once="false"
              >
                <img
                  src={electronic6}
                  alt={t('altTexts.reducesAnxiety')}
                  className="w-full h-48 object-cover rounded-2xl"
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $199
                </div>
              </div>
            </div>

            {/* Center Image */}
            <div className={`flex flex-col items-center ${isRTL ? 'text-right' : 'text-center'}`} data-aos="zoom-in" data-aos-delay="600" data-aos-once="false">
              <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl mb-4 sm:mb-6">
                <img
                  src={electronicsBenefitsBg}
                  alt={t('altTexts.electronicsBenefits')}
                  className="w-full h-full object-cover"
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $149
                </div>
              </div>
              <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                {t('elevateLifestyle')}
              </h3>
              <p className={`text-lg max-w-md ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('elevateDescription')}
              </p>
            </div>

            {/* Right Cards */}
            <div className="space-y-4 sm:space-y-6" data-aos="fade-left" data-aos-delay="300" data-aos-once="false">
              <div
                className="rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-auto min-h-[200px] sm:min-h-[256px] overflow-hidden flex items-center justify-center bg-black"
                data-aos="fade-left"
                data-aos-delay="400"
                data-aos-once="false"
              >
                <img
                  src={electronic2}
                  alt={t('altTexts.electronicGadget')}
                  className="w-full h-full object-cover"
                  style={{ minHeight: '200px', minWidth: '100%' }}
                />
              </div>

              <div
                className={`p-4 sm:p-6 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-auto min-h-[200px] sm:min-h-[256px] ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}
                data-aos="fade-left"
                data-aos-delay="500"
                data-aos-once="false"
              >
                <img
                  src={electronic5}
                  alt={t('altTexts.boostsEnergy')}
                  className="w-full h-48 object-cover rounded-2xl"
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $899
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 relative overflow-hidden`}>
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
           
          <div className="absolute inset-0 bg-[#E57373] bg-opacity-60"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full overflow-hidden">
          <div className={`mb-12 ${isRTL ? 'text-right' : 'text-left'}`} data-aos="fade-up">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white`}>
              {t('warrantyTitle')} <span className="text-white">{t('warrantyAccent')}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`transform transition-all duration-300 hover:scale-105 rounded-2xl p-6 shadow-lg ${isDarkMode ? 'bg-gray-800 bg-opacity-90 backdrop-blur-sm' : 'bg-white bg-opacity-90 backdrop-blur-sm'}`}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                data-aos-once="false"
              >
                <div className="mb-4">
                  <span className="text-2xl font-bold text-[#E57373]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} ${isRTL ? 'text-right' : 'text-left'}`}>
                  {program.title}
                </h3>
                <p className={`text-base leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${isRTL ? 'text-right' : 'text-left'}`}>
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto w-full overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* Left Side - Content */}
            <div className="flex flex-col space-y-8" data-aos="fade-right" data-aos-once="false">
              <div
                className="flex overflow-x-auto gap-6 py-4 px-2 bg-transparent"
              >
                <p className={`text-2xl sm:text-3xl font-bold ${isRTL ? 'text-right' : 'text-left'}`} style={{ color: '#E57373' }}>
                  {t('findPerfectProduct')}
                </p>
              </div>

              {/* Steps */}
              <div className="space-y-6">
                {howItWorks.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4"
                    data-aos="fade-right"
                    data-aos-delay={index * 100}
                    data-aos-once="false"
                  >
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg bg-[#E57373]`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-lg font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                        {t('step')} {index + 1}
                      </h3>
                      <p className={`text-base ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <button
                  onClick={scrollToPricing}
                  className="bg-[#E57373] text-white font-semibold py-3 px-8 rounded-lg hover:bg-[#20c997] transition-colors duration-300 transform hover:scale-105">
                  {t('startYourJourney')}
                </button>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="flex justify-center lg:justify-end items-start" data-aos="fade-left" data-aos-once="false">
              <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl">
                <div className="relative">
                  <img
                    src={electronicsSteps}
                    alt={t('altTexts.electronicsSteps')}
                    className="w-full object-cover rounded-2xl shadow-2xl"
                    style={{ height: '600px', maxHeight: 'none' }}
                  />

                  {/* Decorative elements */}
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-400 rounded-full opacity-80"></div>
                  <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-pink-400 rounded-full opacity-80"></div>
                  <div className="absolute top-1/2 -right-6 w-4 h-4 bg-blue-400 rounded-full opacity-80"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* recommendations Section */}
      <section className="w-full text-justify py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 bg-gradient-to-br from-[#E57373] to-[#E57373]">
        <div className="max-w-7xl mx-auto w-full overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* Left Side - Content */}
            <div className="flex flex-col space-y-8" data-aos="fade-right" data-aos-once="false">
              <div className={isRTL ? 'text-right' : 'text-left'}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-white">
                  <span className='text-black'>{t('ourRecommendations')}</span>
                </h2>
                <p className="text-lg sm:text-xl mb-2 text-white">
                  {t('discoverTrending')}
                </p>
                <p className="text-lg sm:text-xl mb-8 text-white">
                  {t('shopBestDeals')}
                </p>
              </div>

              <div className="space-y-6">
                {/* Horizontal Scrollable Recommendations */}
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6" data-aos="fade-left" data-aos-once="false">
              {/* Feature cards with product images */}
              {/* Feature cards as product cards with name, price, and deal */}
              {[
                {
                  name: t('products.gamingLaptop'),
                  price: '$1299.99',
                  image: electronic2,
                  reviews: `4.8 (3.2k ${t('products.reviews')})`
                },
                {
                  name: t('products.wirelessMouse'),
                  price: '$24.99',
                  image: mouse,
                  reviews: `4.7 (1.5k ${t('products.reviews')})`
                },
                {
                  name: t('products.smartWatch'),
                  price: '$89.99',
                  image: electronic3,
                  reviews: `4.6 (2.1k ${t('products.reviews')})`
                },
                {
                  name: t('products.samsung'),
                  price: '$599.99',
                  image: electronic5,
                  reviews: `4.9 (2.8k ${t('products.reviews')})`
                }
              ].map((product, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-md min-h-[300px] flex flex-col hover:scale-105 transition-all duration-300 relative"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  data-aos-once="false"
                >
                  {/* Upper half: image */}
                         <div className="w-full h-56 sm:h-64 md:h-72 rounded-t-2xl overflow-hidden flex items-center justify-center bg-gray-100">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  {/* Lower half: content */}
                  <div className={`flex-1 flex flex-col justify-center p-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <div className="font-semibold text-gray-800 mb-1 text-lg">{product.name}</div>
                    <div className="text-xs text-gray-500 mb-2">{product.reviews}</div>
                    <div className={`flex items-center w-full mb-2 ${isRTL ? 'flex-row-reverse justify-between' : 'justify-between'}`}>
                      <span className="font-bold text-lg">{product.price}</span>
                      <span className="bg-[#E57373] text-white text-xs px-2 py-1 rounded-full">{t('products.deal')}</span>
                    </div>
                    <button className="bg-black text-white rounded-full px-4 py-2 text-sm font-semibold w-full mt-2">{t('products.buyNow')}</button>
                  </div>
                </div>
              ))}
            </div>
                </div>

              </div>
          

            {/* Right Side - Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6" data-aos="fade-left" data-aos-once="false">
              {/* Feature cards with product images */}
              {/* Feature cards as product cards with name, price, and deal */}
              {[
                {
                  name: t('products.smartTV'),
                  price: '$799.99',
                  image: tv,
                  reviews: `4.8 (4.2k ${t('products.reviews')})`
                },
                {
                  name: t('products.wirelessKeyboard'),
                  price: '$49.99',
                  image: electronic6,
                  reviews: `4.7 (1.9k ${t('products.reviews')})`
                },
                {
                  name: t('products.headphones'),
                  price: '$459.99',
                  image: sonyImg,
                  reviews: `4.6 (1.3k ${t('products.reviews')})`
                },
                {
                  name: t('products.iphone'),
                  price: '$1199.99',
                  image: appleImg,
                  reviews: `4.9 (5.1k ${t('products.reviews')})`
                }
              ].map((product, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-md min-h-[300px] flex flex-col hover:scale-105 transition-all duration-300 relative"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  data-aos-once="false"
                >
                  {/* Upper half: image */}
                         <div className="w-full h-56 sm:h-64 md:h-80 rounded-t-2xl overflow-hidden flex items-center justify-center bg-gray-100">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  {/* Lower half: content */}
                  <div className={`flex-1 flex flex-col justify-center p-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <div className="font-semibold text-gray-800 mb-1 text-lg">{product.name}</div>
                    <div className="text-xs text-gray-500 mb-2">{product.reviews}</div>
                    <div className={`flex items-center w-full mb-2 ${isRTL ? 'flex-row-reverse justify-between' : 'justify-between'}`}>
                      <span className="font-bold text-lg">{product.price}</span>
                      <span className="bg-[#E57373] text-white text-xs px-2 py-1 rounded-full">{t('products.deal')}</span>
                    </div>
                    <button className="bg-black text-white rounded-full px-4 py-2 text-sm font-semibold w-full mt-2">{t('products.buyNow')}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="pricing-section" className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'} ${isRTL ? 'rtl' : 'ltr'}`}>
        <div className="max-w-6xl mx-auto text-center w-full overflow-hidden">
          <div className={`rounded-3xl p-8 sm:p-12 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-black'}`}
              data-aos="fade-down"
              data-aos-delay="50"
              data-aos-once="false"
            >
              {t('ctaTitle')}
            </h2>
            <p
              className={`text-lg sm:text-xl mb-12 max-w-2xl mx-auto ${isDarkMode ? 'text-white' : 'text-black'}`}
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-once="false"
            >
              {t('ctaSubtitle')}
            </p>

            <div className="flex justify-center">
              <a href="#" className="bg-[#E57373] hover:bg-[#E57373] text-white font-bold py-4 px-10 rounded-full text-xl shadow-lg transition-all duration-300 transform hover:scale-105" data-aos="zoom-in" data-aos-delay="200" data-aos-once="false">
              {t('ctaButton')}
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />

      {/* Scroll to Top Button - Always Visible */}
      <button
        onClick={scrollToTop}
        className={`fixed top-4 ${isRTL ? 'left-4' : 'right-4'} z-50 w-12 h-12 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 flex items-center justify-center ${
          isDarkMode 
            ? 'bg-[#E57373] hover:bg-[#D32F2F] text-white' 
            : 'bg-[#E57373] hover:bg-[#D32F2F] text-white'
        }`}
        aria-label="Scroll to top"
        data-aos="fade-in"
        data-aos-duration="500"
      >
        <svg 
          className="w-6 h-6" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </div>
  );
};

export default ElectronicGadgets;