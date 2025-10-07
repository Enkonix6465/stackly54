import React, { useState, useEffect } from 'react';
import Header from '../../Header.jsx';
import AOS from 'aos';
import '../../aos-custom.css';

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

  /* Grid adjustments for RTL */
  .rtl .grid {
    direction: rtl;
  }

  /* Flex adjustments for RTL */
  .rtl .flex {
    direction: rtl;
  }
  
  .rtl .items-start {
    align-items: flex-start;
  }
  
  .rtl .justify-center {
    justify-content: center;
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
    heroTitle: "Transform Your Space",
    heroTitleAccent: "with Quality Furniture",
    heroSubtitle: "Discover premium furniture pieces that combine style, comfort, and durability for every room in your home.",
    shopNow: "Shop Now",
    
    // Benefits section
    benefitsTitle: "Why Choose",
    benefitsTitleAccent: "Our Furniture Collection?",
    benefitsSubtitle: "Furniture that enhances your lifestyle and comfort.",
    benefits: [
      "Reduces stress and anxiety levels",
      "Improves emotional regulation",
      "Enhances cognitive function and focus",
      "Promotes better sleep and relaxation",
      "Increases self-awareness and mindfulness",
      "Builds resilience and coping skills"
    ],
    
    // Programs section
    programsTitle: "Furniture Warranty Programs",
    programsSubtitle: "Shop with confidence with our comprehensive warranty coverage",
    programs: [
      {
        title: "Premium Seating Collection",
        description: "All seating comes with a 5-year warranty for frame defects and 2-year fabric warranty. Comfort guaranteed."
      },
      {
        title: "Solid Wood Guarantee", 
        description: "Enjoy a 10-year warranty on solid wood furniture with lifetime craftsmanship support. Quality you can trust."
      },
      {
        title: "Modern Design Assurance",
        description: "3-year warranty on modern furniture pieces with free maintenance service. Style that lasts."
      },
      {
        title: "Bedroom Furniture Sets",
        description: "Complete bedroom collections with 7-year warranty on frames and 3-year on mechanisms. Sleep in comfort."
      },
      {
        title: "Office Furniture Solutions",
        description: "Ergonomic office furniture with 5-year warranty and free adjustments. Work in comfort."
      },
      {
        title: "Dining Room Collections",
        description: "Dining sets with 8-year warranty on tables and 4-year on chairs. Dine in style."
      }
    ],
    
    // How it works section
    howItWorksTitle: "How It Works",
    howItWorks: [
      "Browse our extensive furniture catalog",
      "Select pieces that match your style",
      "Customize dimensions and finishes", 
      "Schedule professional delivery and setup",
      "Enjoy lifetime customer support"
    ],
    
    // Features
    features: [
      { name: "Luxury Armchair", price: "$299", reviews: "★★★★★ (125 reviews)", image: f1 },
      { name: "Comfort Recliner", price: "$499", reviews: "★★★★★ (89 reviews)", image: f2 },
      { name: "Modern Chair", price: "$199", reviews: "★★★★☆ (234 reviews)", image: f3 },
      { name: "Office Desk Chair", price: "$899", reviews: "★★★★★ (167 reviews)", image: f4 },
      { name: "Dining Set", price: "$1299", reviews: "★★★★★ (76 reviews)", image: f5 },
      { name: "Coffee Table", price: "$399", reviews: "★★★★☆ (145 reviews)", image: camchair },
      { name: "Kitchen Cabinet", price: "$799", reviews: "★★★★★ (98 reviews)", image: percolator },
      { name: "Bookshelf", price: "$599", reviews: "★★★★☆ (187 reviews)", image: oven }
    ],
    
    // Products
    products: {
      armchair: "Luxury Armchair",
      recliner: "Comfort Recliner",
      modernChair: "Modern Chair",
      deskChair: "Office Desk Chair",
      diningSet: "Dining Set",
      coffeeTable: "Coffee Table",
      reviews: "Reviews",
      deal: "Deal",
      buyNow: "Buy now"
    },
    
    // CTA section
    ctaTitle: "Ready to Transform Your Home?",
    ctaSubtitle: "Discover premium furniture collections, quality craftsmanship, and timeless designs. Shop now and enjoy exclusive offers, professional delivery, and expert interior design support!",
    ctaButton: "Shop Furniture Now",
    
    // Alt texts
    altTexts: {
      furnitureStyle: "Furniture Style",
      comfortLiving: "Comfort Living",
      furnitureBenefits: "Furniture Benefits",
      furnitureItem: "Furniture Item",
      homeComfort: "Home Comfort",
      furnitureSteps: "Furniture Steps"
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
    shopBestDeals: "Shop the best deals and exclusive offers now!",
    recommendationsTitle: "Our Recommendations",
    recommendationsSubtitle: "Discover trending furniture handpicked for you.",
    recommendationsDescription: "Shop the best deals and exclusive offers now!",
    ctaDescription: "Discover premium furniture collections, quality craftsmanship, and timeless designs. Shop now and enjoy exclusive offers, professional delivery, and expert interior design support!",
    shopHomeKitchen: "Shop Furniture Now"
  },
  ar: {
    // Hero section
    heroTitle: "حوّل مساحتك",
    heroTitleAccent: "بأثاث عالي الجودة",
    heroSubtitle: "اكتشف قطع الأثاث الممتازة التي تجمع بين الأناقة والراحة والمتانة لكل غرفة في منزلك.",
    shopNow: "تسوق الآن",
    
    // Benefits section
    benefitsTitle: "لماذا تختار",
    benefitsTitleAccent: "مجموعة الأثاث لدينا؟",
    benefitsSubtitle: "أثاث يعزز أسلوب حياتك وراحتك.",
    benefits: [
      "يقلل من مستويات التوتر والقلق",
      "يحسن التنظيم العاطفي",
      "يعزز الوظائف المعرفية والتركيز",
      "يعزز النوم والاسترخاء الأفضل",
      "يزيد الوعي الذاتي واليقظة",
      "يبني المرونة ومهارات التأقلم"
    ],
    
    // Programs section
    programsTitle: "برامج ضمان الأثاث",
    programsSubtitle: "تسوق بثقة مع تغطية الضمان الشاملة لدينا",
    programs: [
      {
        title: "مجموعة الجلوس الممتازة",
        description: "جميع المقاعد تأتي بضمان 5 سنوات لعيوب الإطار وضمان القماش لمدة عامين. راحة مضمونة."
      },
      {
        title: "ضمان الخشب الصلب",
        description: "استمتع بضمان 10 سنوات على أثاث الخشب الصلب مع دعم الحرفية مدى الحياة. جودة يمكنك الوثوق بها."
      },
      {
        title: "ضمان التصميم الحديث",
        description: "ضمان 3 سنوات على قطع الأثاث الحديث مع خدمة الصيانة المجانية. أناقة تدوم."
      },
      {
        title: "مجموعات أثاث غرف النوم",
        description: "مجموعات غرف النوم الكاملة مع ضمان 7 سنوات على الإطارات و3 سنوات على الآليات. نوم مريح."
      },
      {
        title: "حلول أثاث المكاتب",
        description: "أثاث مكتبي مريح مع ضمان 5 سنوات وتعديلات مجانية. اعمل براحة."
      },
      {
        title: "مجموعات غرف الطعام",
        description: "مجموعات طعام مع ضمان 8 سنوات على الطاولات و4 سنوات على الكراسي. تناول الطعام بأناقة."
      }
    ],
    
    // How it works section
    howItWorksTitle: "كيف يعمل",
    howItWorks: [
      "تصفح كتالوج الأثاث الشامل لدينا",
      "اختر القطع التي تناسب أسلوبك",
      "خصص الأبعاد واللمسات الأخيرة",
      "اجدولة التوصيل والتركيب المهني",
      "استمتع بدعم العملاء مدى الحياة"
    ],
    
    // Features
    features: [
      { name: "كرسي بذراعين فاخر", price: "299 دولار", reviews: "★★★★★ (125 مراجعة)", image: f1 },
      { name: "كرسي استرخاء مريح", price: "499 دولار", reviews: "★★★★★ (89 مراجعة)", image: f2 },
      { name: "كرسي عصري", price: "199 دولار", reviews: "★★★★☆ (234 مراجعة)", image: f3 },
      { name: "كرسي مكتب", price: "899 دولار", reviews: "★★★★★ (167 مراجعة)", image: f4 },
      { name: "مجموعة طعام", price: "1299 دولار", reviews: "★★★★★ (76 مراجعة)", image: f5 },
      { name: "طاولة قهوة", price: "399 دولار", reviews: "★★★★☆ (145 مراجعة)", image: camchair },
      { name: "خزانة مطبخ", price: "799 دولار", reviews: "★★★★★ (98 مراجعة)", image: percolator },
      { name: "رف كتب", price: "599 دولار", reviews: "★★★★☆ (187 مراجعة)", image: oven }
    ],
    
    // Products
    products: {
      armchair: "كرسي بذراعين فاخر",
      recliner: "كرسي استرخاء مريح",
      modernChair: "كرسي عصري",
      deskChair: "كرسي مكتب",
      diningSet: "مجموعة طعام",
      coffeeTable: "طاولة قهوة",
      reviews: "مراجعات",
      deal: "عرض",
      buyNow: "اشتر الآن"
    },
    
    // CTA section
    ctaTitle: "مستعد لتحويل منزلك؟",
    ctaSubtitle: "اكتشف مجموعات الأثاث الممتازة والحرفية عالية الجودة والتصاميم الخالدة. تسوق الآن واستمتع بالعروض الحصرية والتوصيل المهني ودعم التصميم الداخلي الخبير!",
    ctaButton: "تسوق الأثاث الآن",
    
    // Alt texts
    altTexts: {
      furnitureStyle: "أسلوب الأثاث",
      comfortLiving: "حياة مريحة",
      furnitureBenefits: "فوائد الأثاث",
      furnitureItem: "قطعة أثاث",
      homeComfort: "راحة المنزل",
      furnitureSteps: "خطوات الأثاث"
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
    shopBestDeals: "تسوق أفضل الصفقات والعروض الحصرية الآن!",
    recommendationsTitle: "توصياتنا",
    recommendationsSubtitle: "اكتشف الأثاث الرائج المختار خصيصاً لك.",
    recommendationsDescription: "تسوق أفضل الصفقات والعروض الحصرية الآن!",
    ctaDescription: "اكتشف مجموعات الأثاث الممتازة والحرفية عالية الجودة والتصاميم الخالدة. تسوق الآن واستمتع بالعروض الحصرية والتوصيل المهني ودعم التصميم الداخلي الخبير!",
    shopHomeKitchen: "تسوق الأثاث الآن"
  },
  he: {
    // Hero section
    heroTitle: "שנה את החלל שלך",
    heroTitleAccent: "עם רהיטים איכותיים",
    heroSubtitle: "גלה פריטי רהיטים איכותיים המשלבים סגנון, נוחות ועמידות לכל חדר בבית שלך.",
    shopNow: "קנה עכשיו",
    
    // Benefits section
    benefitsTitle: "למה לבחור",
    benefitsTitleAccent: "בקולקציית הרהיטים שלנו?",
    benefitsSubtitle: "רהיטים המשפרים את אורח החיים והנוחות שלך.",
    benefits: [
      "מפחית רמות לחץ וחרדה",
      "משפר ויסות רגשי",
      "מעצים תפקוד קוגניטיבי וריכוז",
      "מעודד שינה והרגעה טובה יותר",
      "מגביר מודעות עצמית וקשיבות",
      "בונה עמידות ויכולות התמודדות"
    ],
    
    // Programs section
    programsTitle: "תוכניות אחריות רהיטים",
    programsSubtitle: "קנה בביטחון עם כיסוי אחריות מקיף שלנו",
    programs: [
      {
        title: "קולקציית ישיבה איכותית",
        description: "כל המושבים מגיעים עם אחריות 5 שנים לפגמי מסגרת ואחריות בד לשנתיים. נוחות מובטחת."
      },
      {
        title: "אחריות עץ מלא",
        description: "תהנה מאחריות 10 שנים על רהיטי עץ מלא עם תמיכת אומנות לכל החיים. איכות שבה אתה יכול לבטוח."
      },
      {
        title: "הבטחת עיצוב מודרני",
        description: "אחריות 3 שנים על פריטי רהיטים מודרניים עם שירות תחזוקה חינם. סגנון שמחזיק מעמד."
      },
      {
        title: "סטי רהיטי חדרי שינה",
        description: "קולקציות חדרי שינה שלמות עם אחריות 7 שנים על מסגרות ו-3 שנים על מנגנונים. שינה בנוחות."
      },
      {
        title: "פתרונות רהיטי משרד",
        description: "רהיטי משרד ארגונומיים עם אחריות 5 שנים והתאמות חינם. עבוד בנוחות."
      },
      {
        title: "קולקציות חדר אוכל",
        description: "סטי אוכל עם אחריות 8 שנים על שולחנות ו-4 שנים על כיסאות. אכול בסגנון."
      }
    ],
    
    // How it works section
    howItWorksTitle: "איך זה עובד",
    howItWorks: [
      "עיין בקטלוג הרהיטים הנרחב שלנו",
      "בחר פריטים שמתאימים לסגנון שלך",
      "התאם אישית מידות וגימורים",
      "תזמן משלוח והתקנה מקצועית",
      "תהנה מתמיכת לקוחות לכל החיים"
    ],
    
    // Features
    features: [
      { name: "כורסה יוקרתית", price: "299 דולר", reviews: "★★★★★ (125 ביקורות)", image: f1 },
      { name: "כורסת נוחות", price: "499 דולר", reviews: "★★★★★ (89 ביקורות)", image: f2 },
      { name: "כיסא מודרני", price: "199 דולר", reviews: "★★★★☆ (234 ביקורות)", image: f3 },
      { name: "כיסא משרדי", price: "899 דולר", reviews: "★★★★★ (167 ביקורות)", image: f4 },
      { name: "סט אוכל", price: "1299 דולר", reviews: "★★★★★ (76 ביקורות)", image: f5 },
      { name: "שולחן קפה", price: "399 דולר", reviews: "★★★★☆ (145 ביקורות)", image: camchair },
      { name: "ארון מטבח", price: "799 דולר", reviews: "★★★★★ (98 ביקורות)", image: percolator },
      { name: "כוננית ספרים", price: "599 דולר", reviews: "★★★★☆ (187 ביקורות)", image: oven }
    ],
    
    // Products
    products: {
      armchair: "כורסה יוקרתית",
      recliner: "כורסת נוחות",
      modernChair: "כיסא מודרני",
      deskChair: "כיסא משרדי",
      diningSet: "סט אוכל",
      coffeeTable: "שולחן קפה",
      reviews: "ביקורות",
      deal: "מבצע",
      buyNow: "קנה עכשיו"
    },
    
    // CTA section
    ctaTitle: "מוכן לשנות את הבית שלך?",
    ctaSubtitle: "גלה קולקציות רהיטים איכותיות, אומנות איכותית ועיצובים נצחיים. קנה עכשיו ותהנה מהצעות בלעדיות, משלוח מקצועי ותמיכת עיצוב פנים מומחית!",
    ctaButton: "קנה רהיטים עכשיו",
    
    // Alt texts
    altTexts: {
      furnitureStyle: "סגנון רהיטים",
      comfortLiving: "חיים נוחים",
      furnitureBenefits: "יתרונות רהיטים",
      furnitureItem: "פריט ריהוט",
      homeComfort: "נוחות הבית",
      furnitureSteps: "שלבי רהיטים"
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
    shopBestDeals: "קנה את המבצעים הטובים ביותר והצעות בלעדיות עכשיו!",
    recommendationsTitle: "ההמלצות שלנו",
    recommendationsSubtitle: "גלה רהיטים טרנדיים שנבחרו במיוחד עבורך.",
    recommendationsDescription: "קנה את המבצעים הטובים ביותר והצעות בלעדיות עכשיו!",
    ctaDescription: "גלה קולקציות רהיטים איכותיות, אומנות איכותית ועיצובים נצחיים. קנה עכשיו ותהנה מהצעות בלעדיות, משלוח מקצועי ותמיכת עיצוב פנים מומחית!",
    shopHomeKitchen: "קנה רהיטים עכשיו"
  }
};
import mentalHeroVideo from '../../assets/furniturehero.mp4';
import mentalBenefitsBg from '../../assets/mentalbenefits.jpg';
import mentalSteps from '../../assets/mentalsteps.jpg';
import mentalServe from '../../assets/mentalserve.jpg';
import f1 from '../../assets/armchair.jpg';
import f2 from '../../assets/recliner.jpg';
import f3 from '../../assets/modernchair.jpg';
import f4 from '../../assets/furniture.jpg';
import f5 from '../../assets/desk.jpg';
import Footer from '../../footer.jsx';
import camchair from '../../assets/camchair.jpg';
import percolator from '../../assets/percolator.png';
import oven from '../../assets/oven.jpg';
import toaster from '../../assets/toaster.jpg';
import kettle from '../../assets/kitchen.jpg';
const MentalWellness = () => {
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
      

      {/* Hero Section - Home & Kitchen Theme */}
      <section className="w-full h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 relative overflow-hidden max-w-full">
        {/* Video Background */}
        <video 
          autoPlay 
          muted 
          loop 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={mentalHeroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className={`relative z-10 text-center max-w-4xl px-4 w-full ${isRTL ? 'rtl' : 'ltr'}`}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 sm:mb-8 leading-tight text-center" data-aos="fade-up">
            {t('heroTitle')} <span className='text-green-300'>{t('heroTitleAccent')}</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white mb-8 sm:mb-10 max-w-4xl mx-auto leading-relaxed" data-aos="fade-up" data-aos-delay="200">
            {t('heroSubtitle')}
          </p>
          <button className="bg-white text-green-700 font-semibold px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full shadow-lg hover:bg-gray-100 transition text-base sm:text-lg md:text-xl transform hover:scale-105" data-aos="fade-up" data-aos-delay="400">
            {t('shopNow')}
          </button>
        </div>
      </section>

  {/* Products Section - Mental Wellness Gadgets Style */}
  <section id="key-benefits" className={`w-full text-justify py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up" data-aos-duration="1000" data-aos-once="false">
        <div className="max-w-7xl mx-auto w-full overflow-hidden">
          <div className={`text-center mb-16 ${isRTL ? 'rtl' : 'ltr'}`} data-aos="fade-up" data-aos-delay="200" data-aos-once="false">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              {t('benefitsTitle')} <span style={{ color: '#F06292', fontWeight: 700 }}>{t('benefitsTitleAccent')}</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-2xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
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
                <div className="flex items-center space-x-4 mb-4 relative">
                  <img
                    src={f1}
                    alt="Therapy Tracker"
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
                  src={f2}
                  alt="Mindfulness Coach"
                  className="w-full h-48 object-cover rounded-2xl"
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $199
                </div>
              </div>
            </div>

            {/* Center Image */}
            <div className="flex flex-col items-center text-center" data-aos="zoom-in" data-aos-delay="600" data-aos-once="false">
              <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl mb-4 sm:mb-6 relative">
                <img
                  src={f3}
                  alt="Mental Wellness Benefits"
                  className="w-full h-full object-cover"
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $499
                </div>
              </div>
              <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} ${isRTL ? 'text-right' : 'text-center'}`}>
                {t('heroTitle')}
              </h3>
              <p className={`text-lg max-w-md ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${isRTL ? 'text-right' : 'text-center'}`}>
                {t('heroSubtitle')}
              </p>
            </div>

            {/* Right Cards */}
            <div className="space-y-4 sm:space-y-6" data-aos="fade-left" data-aos-delay="300" data-aos-once="false">
              <div
                className="rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-auto min-h-[200px] sm:min-h-[256px] overflow-hidden flex items-center justify-center bg-black relative"
                data-aos="fade-left"
                data-aos-delay="400"
                data-aos-once="false"
              >
                <img
                  src={f4}
                  alt="Mental Wellness Video Preview"
                  className="w-full h-full object-cover"
                  style={{ minHeight: '200px', minWidth: '100%' }}
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $999
                </div>
              </div>

              <div
                className={`p-4 sm:p-6 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-auto min-h-[200px] sm:min-h-[256px] ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}
                data-aos="fade-left"
                data-aos-delay="500"
                data-aos-once="false"
              >
                <img
                  src={f5}
                  alt="Wellness Bundle"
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
      <section className={`w-full py-16 px-4 sm:px-6 lg:px-8 bg-pink-300 ${isRTL ? 'rtl' : 'ltr'}`}>
        <div className="max-w-7xl mx-auto w-full">
          <h2 className={`text-4xl sm:text-5xl font-bold text-white mb-10 ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('programsTitle')}
          </h2>
          <p className={`text-lg text-white mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('programsSubtitle')}
          </p>
          {/* Warranty Programs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-6 shadow-md transform transition-all duration-300 hover:scale-105 ${isRTL ? 'text-right' : 'text-left'}`}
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
                            <div className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`} style={{ backgroundColor: '#E57373' }}>
                              {index + 1}
                            </div>
                            <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                              <h3 className="text-base sm:text-lg font-bold mb-1" style={{ color: '#E57373' }}>
                                {t('step')} {index + 1}
                              </h3>
                              <p className={`text-base sm:text-lg text-gray-700 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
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
                    src={camchair} 
                    alt="Mental Wellness Steps" 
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
                                     <span className='text-black'>{t('recommendationsTitle')}</span>
                                   </h2>
                                   <p className={`text-lg sm:text-xl mb-2 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
                                     {t('recommendationsSubtitle')}
                                   </p>
                                   <p className={`text-lg sm:text-xl mb-8 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
                                     {t('recommendationsDescription')}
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
                                             <span className="bg-[#E57373] text-white text-xs px-2 py-1 rounded-full">{t('deal')}</span>
                                           </div>
                                           <button className="bg-black text-white rounded-full px-4 py-2 text-sm font-semibold w-full mt-2">{t('buyNow')}</button>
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
                                         <span className="bg-[#E57373] text-white text-xs px-2 py-1 rounded-full">{t('deal')}</span>
                                       </div>
                                       <button className="bg-black text-white rounded-full px-4 py-2 text-sm font-semibold w-full mt-2">{t('buyNow')}</button>
                                     </div>
                                   </div>
                                 ))}
                               </div>
                             </div>
                           </div>
                         </section>

      {/* Home & Kitchen CTA Section */}
      <section className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto text-center w-full overflow-hidden">
          <div className={`rounded-3xl p-8 sm:p-12 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-black'} ${isRTL ? 'text-right' : 'text-center'}`}
              data-aos="fade-down"
              data-aos-delay="50"
              data-aos-once="false"
            >
              {t('ctaTitle')}
            </h2>
            <p
              className={`text-lg sm:text-xl mb-12 max-w-2xl mx-auto ${isDarkMode ? 'text-white' : 'text-black'} ${isRTL ? 'text-right' : 'text-center'}`}
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-once="false"
            >
              {t('ctaDescription')}
            </p>

            <div className={`flex ${isRTL ? 'justify-end' : 'justify-center'}`}>
              <a href="#" className="bg-[#E57373] hover:bg-[#E57373] text-white font-bold py-4 px-10 rounded-full text-xl shadow-lg transition-all duration-300 transform hover:scale-105" data-aos="zoom-in" data-aos-delay="200" data-aos-once="false">
                {t('shopHomeKitchen')}
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MentalWellness;