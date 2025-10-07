      
import React, { useState, useEffect } from 'react';
import Header from '../../Header.jsx';
import AOS from 'aos';
import '../../aos-custom.css';
import fitnessHeroVideo from '../../assets/beautyhero.mp4';
import fitnessBenefitsBg from '../../assets/fitsbenefits.jpg';

import fashion1 from '../../assets/beauty.jpg';
import fashion2 from '../../assets/blush.jpg';
import fashion3 from '../../assets/haircream.jpg';
import fashion4 from '../../assets/cosmetics.jpg';
import fashion5 from '../../assets/bodybalm.jpg';
import fitnessSteps from '../../assets/fitsteps.jpg';
import Footer from '../../footer.jsx';
import eyeliner from '../../assets/eyeliner.jpg';
import shades from '../../assets/shape.jpg';
import lipstick from '../../assets/lipstick.jpg';

// Add custom RTL styles
const customStyles = `
  /* RTL-specific styles */
  .rtl {
    direction: rtl;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }

  .rtl .flex-row-reverse {
    flex-direction: row-reverse;
  }

  .rtl .text-right {
    text-align: right;
  }

  .rtl .text-left {
    text-align: right;
  }

  .rtl .text-center {
    text-align: center;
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

  .rtl .pl-4 {
    padding-left: 0;
    padding-right: 1rem;
  }

  .rtl .pr-4 {
    padding-right: 0;
    padding-left: 1rem;
  }

  .rtl .space-x-4 > :not([hidden]) ~ :not([hidden]) {
    --tw-space-x-reverse: 1;
    margin-right: calc(1rem * var(--tw-space-x-reverse));
    margin-left: calc(1rem * calc(1 - var(--tw-space-x-reverse)));
  }

  .rtl .space-x-2 > :not([hidden]) ~ :not([hidden]) {
    --tw-space-x-reverse: 1;
    margin-right: calc(0.5rem * var(--tw-space-x-reverse));
    margin-left: calc(0.5rem * calc(1 - var(--tw-space-x-reverse)));
  }

  /* Grid and flex adjustments for RTL */
  .rtl .grid {
    direction: rtl;
  }

  .rtl .flex {
    direction: rtl;
  }
  
  .rtl .justify-end {
    justify-content: flex-start;
  }
  
  .rtl .justify-start {
    justify-content: flex-end;
  }
`;

// Translation objects
const translations = {
  en: {
    // Hero section
    heroTitle: "Unleash Your Radiance with",
    heroTitleAccent: "Beauty & Care",
    heroSubtitle: "Transform your self-care routine with our exclusive range of beauty and personal care products.",
    exploreNow: "Explore Now",
    
    // Benefits section
    benefitsTitle: "Explore",
    benefitsTitleAccent: "Our Beauty Products",
    benefitsSubtitle: "Transform your self-care routine with the latest in skincare, haircare, and personal beauty essentials.",
    benefits: [
      "Builds strength and muscle mass",
      "Improves cardiovascular health", 
      "Enhances endurance and stamina",
      "Promotes weight management",
      "Supports bone density and joint health",
      "Boosts energy and metabolism"
    ],
    
    // Programs section
    programsTitle: "Beauty & Care Programs",
    programsSubtitle: "Discover our comprehensive beauty solutions for every need",
    programs: [
      {
        title: "Skincare Essentials Program",
        description: "Complete skincare routine with premium products for glowing, healthy skin"
      },
      {
        title: "Hair Care Solutions",
        description: "Professional-grade hair treatments for strength, shine, and vitality"
      },
      {
        title: "Makeup & Beauty Classes",
        description: "Learn professional makeup techniques and beauty tips from experts"
      },
      {
        title: "Personal Grooming Services",
        description: "Comprehensive personal grooming and styling consultation services"
      },
      {
        title: "Anti-Aging Treatments",
        description: "Advanced anti-aging solutions and treatments for youthful appearance"
      },
      {
        title: "Wellness & Beauty Packages",
        description: "Holistic beauty and wellness programs for complete transformation"
      }
    ],
    
    // How it works section
    howItWorksTitle: "How It Works",
    howItWorks: [
      "Browse our wide range of beauty products",
      "Add your favorite products to the cart",
      "Securely checkout with multiple payment options",
      "Get fast and reliable delivery to your doorstep",
      "Enjoy after-sales support and beauty consultation"
    ],
    
    // Features
    features: [
      { name: "Premium Foundation", price: "$45", reviews: "★★★★★ (234 reviews)", image: fashion1 },
      { name: "Luxury Blush", price: "$32", reviews: "★★★★★ (189 reviews)", image: fashion2 },
      { name: "Hair Care Cream", price: "$28", reviews: "★★★★☆ (156 reviews)", image: fashion3 },
      { name: "Cosmetic Set", price: "$89", reviews: "★★★★★ (267 reviews)", image: fashion4 },
      { name: "Body Balm", price: "$25", reviews: "★★★★☆ (145 reviews)", image: fashion5 },
      { name: "Eyeliner Set", price: "$35", reviews: "★★★★★ (198 reviews)", image: eyeliner },
      { name: "Sunglasses", price: "$65", reviews: "★★★★☆ (123 reviews)", image: shades },
      { name: "Luxury Lipstick", price: "$42", reviews: "★★★★★ (245 reviews)", image: lipstick }
    ],
    
    // Products
    products: {
      foundation: "Premium Foundation",
      blush: "Luxury Blush", 
      hairCream: "Hair Care Cream",
      cosmeticSet: "Cosmetic Set",
      bodyBalm: "Body Balm",
      eyeliner: "Eyeliner Set",
      reviews: "Reviews",
      deal: "Deal",
      buyNow: "Buy now"
    },
    
    // CTA section
    ctaTitle: "Ready to Transform Your Beauty Routine?",
    ctaSubtitle: "Discover premium beauty products, professional treatments, and expert advice. Shop now and enjoy exclusive offers, fast delivery, and personalized beauty consultations!",
    ctaButton: "Shop Beauty Products Now",
    
    // Alt texts
    altTexts: {
      beautyStyle: "Beauty Style",
      beautyProducts: "Beauty Products",
      beautyBenefits: "Beauty Benefits",
      beautyItem: "Beauty Item",
      beautyRoutine: "Beauty Routine",
      beautySteps: "Beauty Steps"
    },
    
    // Step label
    step: "Step",
    
    // Perfect Product text
    findPerfectProduct: "Find Your Perfect Beauty Product, Effortlessly",
    
    // Start Journey button
    startYourJourney: "Start Your Journey",
    
    // Recommendations section
    ourRecommendations: "Our Recommendations",
    discoverTrending: "Discover trending beauty products handpicked for you.",
    shopBestDeals: "Shop the best deals and exclusive offers now!",
    
    // Center section
    elevateYourBeauty: "Elevate Your Beauty",
    beautyDescription: "Discover the latest in beauty products and personal care designed to nourish your skin, enhance your glow, and boost your confidence. Upgrade your routine with our curated selection of premium beauty essentials."
  },
  ar: {
    // Hero section
    heroTitle: "أطلقي إشراقك مع",
    heroTitleAccent: "الجمال والعناية",
    heroSubtitle: "حولي روتين العناية الذاتية مع مجموعتنا الحصرية من منتجات الجمال والعناية الشخصية.",
    exploreNow: "استكشفي الآن",
    
    // Benefits section
    benefitsTitle: "استكشفي",
    benefitsTitleAccent: "منتجات الجمال لدينا",
    benefitsSubtitle: "حولي روتين العناية الذاتية مع أحدث منتجات العناية بالبشرة والشعر وأساسيات الجمال الشخصي.",
    benefits: [
      "يبني القوة والكتلة العضلية",
      "يحسن صحة القلب والأوعية الدموية",
      "يعزز التحمل والقدرة على التحمل",
      "يعزز إدارة الوزن",
      "يدعم كثافة العظام وصحة المفاصل",
      "يعزز الطاقة والتمثيل الغذائي"
    ],
    
    // Programs section
    programsTitle: "برامج الجمال والعناية",
    programsSubtitle: "اكتشفي حلول الجمال الشاملة لكل حاجة",
    programs: [
      {
        title: "برنامج أساسيات العناية بالبشرة",
        description: "روتين عناية كامل بالبشرة بمنتجات فاخرة لبشرة متوهجة وصحية"
      },
      {
        title: "حلول العناية بالشعر",
        description: "علاجات شعر احترافية للقوة واللمعان والحيوية"
      },
      {
        title: "دروس المكياج والجمال",
        description: "تعلمي تقنيات المكياج المهنية ونصائح الجمال من الخبراء"
      },
      {
        title: "خدمات العناية الشخصية",
        description: "خدمات استشارة شاملة للعناية الشخصية والتصفيف"
      },
      {
        title: "علاجات مكافحة الشيخوخة",
        description: "حلول وعلاجات متقدمة لمكافحة الشيخوخة للحصول على مظهر شبابي"
      },
      {
        title: "باقات العافية والجمال",
        description: "برامج جمال وعافية شاملة للتحول الكامل"
      }
    ],
    
    // How it works section
    howItWorksTitle: "كيف يعمل",
    howItWorks: [
      "تصفحي مجموعتنا الواسعة من منتجات الجمال",
      "أضيفي منتجاتك المفضلة إلى السلة",
      "اتمام الطلب بأمان مع خيارات دفع متعددة",
      "احصلي على توصيل سريع وموثوق إلى باب منزلك",
      "استمتعي بخدمة ما بعد البيع واستشارة الجمال"
    ],
    
    // Features
    features: [
      { name: "كريم أساس فاخر", price: "45 دولار", reviews: "★★★★★ (234 مراجعة)", image: fashion1 },
      { name: "أحمر خدود فاخر", price: "32 دولار", reviews: "★★★★★ (189 مراجعة)", image: fashion2 },
      { name: "كريم العناية بالشعر", price: "28 دولار", reviews: "★★★★☆ (156 مراجعة)", image: fashion3 },
      { name: "طقم مستحضرات تجميل", price: "89 دولار", reviews: "★★★★★ (267 مراجعة)", image: fashion4 },
      { name: "بلسم الجسم", price: "25 دولار", reviews: "★★★★☆ (145 مراجعة)", image: fashion5 },
      { name: "طقم كحل العيون", price: "35 دولار", reviews: "★★★★★ (198 مراجعة)", image: eyeliner },
      { name: "نظارات شمسية", price: "65 دولار", reviews: "★★★★☆ (123 مراجعة)", image: shades },
      { name: "أحمر شفاه فاخر", price: "42 دولار", reviews: "★★★★★ (245 مراجعة)", image: lipstick }
    ],
    
    // Products
    products: {
      foundation: "كريم أساس فاخر",
      blush: "أحمر خدود فاخر",
      hairCream: "كريم العناية بالشعر",
      cosmeticSet: "طقم مستحضرات تجميل",
      bodyBalm: "بلسم الجسم",
      eyeliner: "طقم كحل العيون",
      reviews: "مراجعات",
      deal: "عرض",
      buyNow: "اشتري الآن"
    },
    
    // CTA section
    ctaTitle: "مستعدة لتحويل روتين جمالك؟",
    ctaSubtitle: "اكتشفي منتجات الجمال الفاخرة والعلاجات المهنية والمشورة الخبيرة. تسوقي الآن واستمتعي بالعروض الحصرية والتوصيل السريع واستشارات الجمال الشخصية!",
    ctaButton: "تسوقي منتجات الجمال الآن",
    
    // Alt texts
    altTexts: {
      beautyStyle: "أسلوب الجمال",
      beautyProducts: "منتجات الجمال",
      beautyBenefits: "فوائد الجمال",
      beautyItem: "منتج جمال",
      beautyRoutine: "روتين الجمال",
      beautySteps: "خطوات الجمال"
    },
    
    // Step label
    step: "خطوة",
    
    // Perfect Product text
    findPerfectProduct: "اعثري على منتج الجمال المثالي بسهولة",
    
    // Start Journey button
    startYourJourney: "ابدئي رحلتك",
    
    // Recommendations section
    ourRecommendations: "توصياتنا",
    discoverTrending: "اكتشفي منتجات الجمال الرائجة المختارة خصيصاً لك.",
    shopBestDeals: "تسوقي أفضل الصفقات والعروض الحصرية الآن!",
    
    // Center section
    elevateYourBeauty: "ارتقي بجمالك",
    beautyDescription: "اكتشفي أحدث منتجات الجمال والعناية الشخصية المصممة لتغذية بشرتك وتعزيز إشراقك وزيادة ثقتك بنفسك. ارتقي بروتينك مع مجموعتنا المختارة من أساسيات الجمال الفاخرة."
  },
  he: {
    // Hero section
    heroTitle: "שחרר את הזוהר שלך עם",
    heroTitleAccent: "יופי וטיפוח",
    heroSubtitle: "הפוך את שגרת הטיפוח העצמי שלך עם המגוון הבלעדי שלנו של מוצרי יופי וטיפוח אישי.",
    exploreNow: "גלה עכשיו",
    
    // Benefits section
    benefitsTitle: "גלה",
    benefitsTitleAccent: "את מוצרי היופי שלנו",
    benefitsSubtitle: "הפוך את שגרת הטיפוח העצמי שלך עם החדשים ביותר בטיפוח עור, טיפוח שיער ויסודות יופי אישיים.",
    benefits: [
      "בונה כוח ומסת שריר",
      "משפר בריאות לב וכלי דם",
      "מגביר סיבולת וכוח סיבולת",
      "מעודד ניהול משקל",
      "תומך בצפיפות עצם ובריאות מפרקים",
      "מגביר אנרגיה ומטבוליזם"
    ],
    
    // Programs section
    programsTitle: "תוכניות יופי וטיפוח",
    programsSubtitle: "גלה את פתרונות היופי המקיפים שלנו לכל צורך",
    programs: [
      {
        title: "תוכנית יסודות טיפוח עור",
        description: "שגרת טיפוח עור מלאה עם מוצרים איכותיים לעור זוהר ובריא"
      },
      {
        title: "פתרונות טיפוח שיער",
        description: "טיפולי שיער ברמה מקצועית לחוזק, ברק וחיוניות"
      },
      {
        title: "שיעורי איפור ויופי",
        description: "למד טכניקות איפור מקצועיות וטיפים ליופי ממומחים"
      },
      {
        title: "שירותי טיפוח אישי",
        description: "שירותי ייעוץ מקיפים לטיפוח אישי ועיצוב"
      },
      {
        title: "טיפולי אנטי-אייג'ינג",
        description: "פתרונות וטיפולים מתקדמים נגד הזדקנות למראה צעיר"
      },
      {
        title: "חבילות בריאות ויופי",
        description: "תוכניות יופי ובריאות הוליסטיות לשינוי מלא"
      }
    ],
    
    // How it works section
    howItWorksTitle: "איך זה עובד",
    howItWorks: [
      "דפדף במגוון הרחב של מוצרי יופי שלנו",
      "הוסף את המוצרים המועדפים שלך לעגלה",
      "בצע רכישה מאובטחת עם אפשרויות תשלום מרובות",
      "קבל משלוח מהיר ואמין עד לפתח הבית",
      "תיהנה משירות לאחר המכירה ויעוץ יופי"
    ],
    
    // Features
    features: [
      { name: "בסיס איפור יוקרתי", price: "45 דולר", reviews: "★★★★★ (234 ביקורות)", image: fashion1 },
      { name: "סומק יוקרתי", price: "32 דולר", reviews: "★★★★★ (189 ביקורות)", image: fashion2 },
      { name: "קרם טיפוח שיער", price: "28 דולר", reviews: "★★★★☆ (156 ביקורות)", image: fashion3 },
      { name: "ערכת קוסמטיקה", price: "89 דולר", reviews: "★★★★★ (267 ביקורות)", image: fashion4 },
      { name: "בלסם גוף", price: "25 דולר", reviews: "★★★★☆ (145 ביקורות)", image: fashion5 },
      { name: "ערכת איילינר", price: "35 דולר", reviews: "★★★★★ (198 ביקורות)", image: eyeliner },
      { name: "משקפי שמש", price: "65 דולר", reviews: "★★★★☆ (123 ביקורות)", image: shades },
      { name: "שפתון יוקרתי", price: "42 דולר", reviews: "★★★★★ (245 ביקורות)", image: lipstick }
    ],
    
    // Products
    products: {
      foundation: "בסיס איפור יוקרתי",
      blush: "סומק יוקרתי",
      hairCream: "קרם טיפוח שיער",
      cosmeticSet: "ערכת קוסמטיקה",
      bodyBalm: "בלסם גוף",
      eyeliner: "ערכת איילינר",
      reviews: "ביקורות",
      deal: "מבצע",
      buyNow: "קנה עכשיו"
    },
    
    // CTA section
    ctaTitle: "מוכן לשנות את שגרת היופי שלך?",
    ctaSubtitle: "גלה מוצרי יופי איכותיים, טיפולים מקצועיים ויעוץ מומחה. קנה עכשיו ותהנה מהצעות בלעדיות, משלוח מהיר ויעוץ יופי אישי!",
    ctaButton: "קנה מוצרי יופי עכשיו",
    
    // Alt texts
    altTexts: {
      beautyStyle: "סגנון יופי",
      beautyProducts: "מוצרי יופי",
      beautyBenefits: "יתרונות יופי",
      beautyItem: "פריט יופי",
      beautyRoutine: "שגרת יופי",
      beautySteps: "שלבי יופי"
    },
    
    // Step label
    step: "שלב",
    
    // Perfect Product text
    findPerfectProduct: "מצא את מוצר היופי המושלם שלך בקלות",
    
    // Start Journey button
    startYourJourney: "התחל את המסע שלך",
    
    // Recommendations section
    ourRecommendations: "ההמלצות שלנו",
    discoverTrending: "גלה מוצרי יופי טרנדיים שנבחרו במיוחד עבורך.",
    shopBestDeals: "קנה את המבצעים הטובים ביותר והצעות בלעדיות עכשיו!",
    
    // Center section
    elevateYourBeauty: "העלה את היופי שלך",
    beautyDescription: "גלה את החדשים ביותר במוצרי יופי וטיפוח אישי המיועדים להזין את העור שלך, להעצים את הזוהר ולהגביר את הביטחון העצמי. שדרג את השגרה שלך עם המבחר המובחר שלנו של יסודות יופי איכותיים."
  }
};

const FitnessPrograms = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  // Translation function
  const t = (key) => {
    const keys = key.split('.');
    let value = translations[currentLanguage];
    for (let k of keys) {
      value = value?.[k];
    }
    return value || translations.en[key] || key;
  };

  // RTL detection
  const isRTL = currentLanguage === 'ar' || currentLanguage === 'he';

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedDarkMode);
  }, []);

  // Language management
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    const handleLanguageChange = (event) => {
      const newLanguage = event.detail.code;
      setCurrentLanguage(newLanguage);
      localStorage.setItem('selectedLanguage', newLanguage);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  // Inject custom RTL styles
  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.textContent = customStyles;
    document.head.appendChild(styleElement);

    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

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

  const benefits = translations[currentLanguage]?.benefits || translations.en.benefits;

  const programs = translations[currentLanguage]?.programs || translations.en.programs;

  const howItWorks = translations[currentLanguage]?.howItWorks || translations.en.howItWorks;

  const features = translations[currentLanguage]?.features || translations.en.features;

  return (
    <div 
      className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'} ${isRTL ? 'rtl' : 'ltr'}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Header />
      
      {/* Hero Section - Beauty & Personal Care Theme */}
      <section className="w-full h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 relative overflow-hidden max-w-full">
        {/* Video Background */}
        <video 
          autoPlay 
          muted 
          loop 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={fitnessHeroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className={`relative z-10 text-center max-w-4xl px-4 w-full ${isRTL ? 'rtl' : 'ltr'}`}>
          <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 sm:mb-8 leading-tight ${isRTL ? 'text-center' : 'text-center'}`} data-aos="fade-up">
            {t('heroTitle')} <span style={{ color: '#E57373' }}>{t('heroTitleAccent')}</span>
          </h1>
          <p className={`text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white mb-8 sm:mb-10 max-w-4xl mx-auto leading-relaxed ${isRTL ? 'text-center' : 'text-center'}`} data-aos="fade-up" data-aos-delay="200">
            {t('heroSubtitle')}</p>
          <button className="bg-white text-[#E57373] font-semibold px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full shadow-lg hover:bg-gray-100 transition text-base sm:text-lg md:text-xl transform hover:scale-105" data-aos="fade-up" data-aos-delay="400">
            {t('exploreNow')}
          </button>
        </div>
      </section>
      {/* Products Section (from YogaMeditation.jsx) */}
      <section className={`w-full text-justify py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up" data-aos-duration="1000" data-aos-once="false">
        <div className="max-w-7xl mx-auto w-full overflow-hidden">
          <div className={`text-center mb-16 ${isRTL ? 'rtl' : 'ltr'}`} data-aos="fade-up" data-aos-delay="200" data-aos-once="false">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} ${isRTL ? 'text-center' : 'text-center'}`}>
              {t('benefitsTitle')}<span style={{ color: '#F06292', fontWeight: 700 }}>{t('benefitsTitleAccent')}</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-2xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${isRTL ? 'text-center' : 'text-center'}`}>
              {t('benefitsSubtitle')}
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
                    src={fashion1}
                    alt="Strength Training"
                    className="w-full h-48 object-cover rounded-2xl"
                  />
                  {/* Price Tag */}
                  <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    $149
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
                  src={fashion2}
                  alt="HIIT Workouts"
                  className="w-full h-48 object-cover rounded-2xl"
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $99
                </div>
              </div>
            </div>

            {/* Center Image */}
            <div className="flex flex-col items-center text-center" data-aos="zoom-in" data-aos-delay="600" data-aos-once="false">
              <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl mb-4 sm:mb-6">
                <img
                  src={fashion3}
                  alt="Fitness Benefits"
                  className="w-full h-full object-cover"
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $249
                </div>
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $59
                </div>
              </div>
              <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} ${isRTL ? 'text-center' : 'text-center'}`}>
                {t('elevateYourBeauty')}
              </h3>
              <p className={`text-lg max-w-md ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${isRTL ? 'text-center' : 'text-center'}`}>
                {t('beautyDescription')}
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
                  src={fashion4}
                  alt="Cardio Workouts"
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
                  src={fashion5}
                  alt="Group Classes"
                  className="w-full h-48 object-cover rounded-2xl"
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $199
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
          <img 
            src="/src/assets/beauty.jpg" 
            alt={t('altTexts.beautyProducts')} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#E57373] bg-opacity-70"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10 w-full overflow-hidden">
          <div className={`mb-12 ${isRTL ? 'text-right' : 'text-left'}`} data-aos="fade-up">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('programsTitle')}
            </h2>
            <p className={`text-lg text-white mt-4 ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('programsSubtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg transform transition-all duration-300 hover:scale-105 ${isRTL ? 'text-right' : 'text-left'}`}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                data-aos-once="false"
              >
                <div className="text-pink-500 font-bold text-xl mb-2">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="font-bold text-lg mb-1">{program.title}</div>
                <div className="text-gray-700">{program.description}</div>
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
              <div>
                        <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-8 ${isRTL ? 'text-right' : 'text-left'}`} style={{ color: '#E57373' }}>
                          {t('howItWorksTitle')}
                        </h2>
                        <p className={`text-base sm:text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${isRTL ? 'text-right' : 'text-left'}`}>
                          {t('findPerfectProduct')}
                        </p>
              </div>

              {/* Steps */}
              <div className="space-y-6">
                {howItWorks.map((step, index) => (
                  <div 
                    key={index}
                    className={`flex items-start ${isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'}`}
                    data-aos="fade-right"
                    data-aos-delay={index * 100}
                    data-aos-once="false"
                  >
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`} style={{ backgroundColor: '#E57373' }}>
                      {index + 1}
                    </div>
                    <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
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
              <div className={`pt-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                <button className="bg-[#E57373] text-white font-semibold py-3 px-8 rounded-lg hover:bg-[#ef9a9a] transition-colors duration-300 transform hover:scale-105">
                  {t('startYourJourney')}
                </button>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="flex justify-center lg:justify-end items-start" data-aos="fade-left" data-aos-once="false">
              <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl">
                <div className="relative">
                  <img 
                    src={fashion3} 
                    alt="Fitness Steps" 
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
                     <div>
                       <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
                         <span className='text-black'>{t('ourRecommendations')}</span>
                       </h2>
                       <p className={`text-lg sm:text-xl mb-2 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
                         {t('discoverTrending')}
                       </p>
                       <p className={`text-lg sm:text-xl mb-8 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
                         {t('shopBestDeals')}
                       </p>
                     </div>
       
                     <div className="space-y-6">
                       {/* Horizontal Scrollable Recommendations */}
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6" data-aos="fade-left" data-aos-once="false">
                         {/* Feature cards with product images */}
                         {/* Feature cards as product cards with name, price, and deal */}
                         {features.slice(0, 4).map((product, index) => (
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
                               <div className="flex items-center justify-between w-full mb-2">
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
                     {features.slice(4, 8).map((product, index) => (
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
                           <div className="flex items-center justify-between w-full mb-2">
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

      {/* Beauty & Personal Care CTA Section */}
      <section className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto text-center w-full overflow-hidden">
          <div className={`rounded-3xl p-8 sm:p-12 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-black'} ${isRTL ? 'text-center' : 'text-center'}`}
              data-aos="fade-down"
              data-aos-delay="50"
              data-aos-once="false"
            >
              {t('ctaTitle')}
            </h2>
            <p
              className={`text-lg sm:text-xl mb-12 max-w-2xl mx-auto ${isDarkMode ? 'text-white' : 'text-black'} ${isRTL ? 'text-center' : 'text-center'}`}
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-once="false"
            >
              {t('ctaSubtitle')}
            </p>

            <div className={`flex ${isRTL ? 'justify-center' : 'justify-center'}`}>
              <a href="#" className="bg-[#E57373] hover:bg-[#E57373] text-white font-bold py-4 px-10 rounded-full text-xl shadow-lg transition-all duration-300 transform hover:scale-105" data-aos="zoom-in" data-aos-delay="200" data-aos-once="false">
                {t('ctaButton')}
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default FitnessPrograms;