import React, { useState, useEffect } from 'react';
import Header from '../../Header.jsx';
import AOS from 'aos';
import '../../aos-custom.css';
import lifestyleHeroVideo from '../../assets/bookshero.mp4';
import lifestyleBenefitsBg from '../../assets/b5.jpg';
import lifestyleSteps from '../../assets/b1.jpg';
import lifestyleServe from '../../assets/b2.jpg';
import fashion1 from '../../assets/b1.jpg';
import fashion2 from '../../assets/b2.jpg';
import fashion3 from '../../assets/b3.jpg';
import fashion4 from '../../assets/b4.jpg';
import fashion5 from '../../assets/b5.jpg';
import Footer from '../../footer.jsx';
import books from '../../assets/books.jpg';
import dairy from '../../assets/dairy.jpg';
import colorpencils from '../../assets/colorpencils.jpg';
import novels from '../../assets/novels.jpg';
import story from '../../assets/storybooks.jpg';

// Add custom RTL styles
const customStyles = `
  /* RTL-specific styles */
  [dir="rtl"], .rtl {
    direction: rtl;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }
  
  [dir="ltr"], .ltr {
    direction: ltr;
  }

  /* Arabic and Hebrew font improvements */
  [dir="rtl"] * {
    font-family: 'Segoe UI', 'Tahoma', 'Arial', 'Traditional Arabic', 'David', sans-serif;
  }

  /* RTL flex utilities */
  [dir="rtl"] .flex-row-reverse {
    flex-direction: row-reverse;
  }

  [dir="rtl"] .space-x-4 > :not([hidden]) ~ :not([hidden]) {
    margin-right: 1rem;
    margin-left: 0;
  }

  [dir="rtl"] .space-x-reverse > :not([hidden]) ~ :not([hidden]) {
    margin-left: 1rem;
    margin-right: 0;
  }

  /* RTL text alignment */
  [dir="rtl"] .text-left {
    text-align: right;
  }

  [dir="rtl"] .text-right {
    text-align: left;
  }

  /* RTL margin and padding utilities */
  [dir="rtl"] .mr-3 {
    margin-right: 0;
    margin-left: 0.75rem;
  }

  [dir="rtl"] .ml-3 {
    margin-left: 0;
    margin-right: 0.75rem;
  }

  [dir="rtl"] .mr-4 {
    margin-right: 0;
    margin-left: 1rem;
  }

  [dir="rtl"] .ml-4 {
    margin-left: 0;
    margin-right: 1rem;
  }

  [dir="rtl"] .pr-4 {
    padding-right: 0;
    padding-left: 1rem;
  }

  [dir="rtl"] .pl-4 {
    padding-left: 0;
    padding-right: 1rem;
  }

  /* RTL positioning */
  [dir="rtl"] .left-0 {
    left: auto;
    right: 0;
  }

  [dir="rtl"] .right-0 {
    right: auto;
    left: 0;
  }

  /* RTL flex justify */
  [dir="rtl"] .justify-start {
    justify-content: flex-end;
  }

  [dir="rtl"] .justify-end {
    justify-content: flex-start;
  }

  /* RTL float utilities */
  [dir="rtl"] .float-left {
    float: right;
  }

  [dir="rtl"] .float-right {
    float: left;
  }

  /* RTL border radius */
  [dir="rtl"] .rounded-l-lg {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    border-top-right-radius: 0.5rem;
    border-bottom-right-radius: 0.5rem;
  }

  [dir="rtl"] .rounded-r-lg {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    border-top-left-radius: 0.5rem;
    border-bottom-left-radius: 0.5rem;
  }

  /* Ensure RTL text rendering */
  [dir="rtl"] {
    text-align: right;
  }

  [dir="rtl"] .text-center {
    text-align: center;
  }

  /* RTL dropdown positioning */
  [dir="rtl"] .absolute.left-0 {
    left: auto;
    right: 0;
  }

  [dir="rtl"] .absolute.right-0 {
    right: auto;
    left: 0;
  }
`;

// Translation objects
const translations = {
  en: {
    // Hero section
    heroTitle: "Explore",
    heroTitleAccent: "Books & Stationery",
    heroSubtitle: "Discover a world of knowledge with our extensive collection of books, notebooks, and premium stationery items for students, professionals, and book lovers.",
    startYourJourney: "Start Your Journey",
    
    // Benefits section
    benefitsTitle: "Discover",
    benefitsTitleAccent: "Books & Stationery Collection",
    benefitsSubtitle: "Enhance your learning and creativity with high-quality books and stationery designed for students, professionals, and enthusiasts.",
    benefits: [
      "Improves knowledge and cognitive skills",
      "Enhances creativity and writing abilities",
      "Supports academic and professional growth",
      "Promotes organized note-taking and planning",
      "Encourages reading habits and lifelong learning",
      "Provides quality tools for artistic expression"
    ],
    
    // Programs section
    programsTitle: "Books & Stationery Categories",
    programsSubtitle: "Comprehensive collection of books and stationery for every need and interest",
    programs: [
      {
        title: "Educational Books",
        description: "Textbooks, reference materials, and study guides for all academic levels"
      },
      {
        title: "Fiction & Literature",
        description: "Novels, short stories, poetry, and classic literature collections"
      },
      {
        title: "Premium Notebooks",
        description: "High-quality notebooks, journals, and planners for professional use"
      },
      {
        title: "Art Supplies",
        description: "Drawing materials, colored pencils, markers, and creative stationery"
      },
      {
        title: "Office Stationery",
        description: "Pens, folders, organizers, and essential office supplies"
      },
      {
        title: "Children's Books",
        description: "Educational and entertaining books designed for young readers"
      }
    ],
    
    // How it works section
    howItWorksTitle: "How It Works",
    howItWorks: [
      "Browse our extensive books and stationery catalog",
      "Select items that match your educational or professional needs",
      "Add your favorite books and supplies to the cart",
      "Secure checkout with multiple payment options",
      "Get fast delivery and quality guarantee"
    ],
    
    // Features
    features: [
      { name: "Educational Books Set", price: "$45", reviews: "★★★★★ (156 reviews)", image: books },
      { name: "Premium Diary", price: "$25", reviews: "★★★★★ (234 reviews)", image: dairy },
      { name: "Colored Pencils Set", price: "$15", reviews: "★★★★☆ (187 reviews)", image: colorpencils },
      { name: "Classic Novels Collection", price: "$35", reviews: "★★★★★ (198 reviews)", image: novels },
      { name: "Story Books Bundle", price: "$30", reviews: "★★★★☆ (145 reviews)", image: story },
      { name: "Art Supply Kit", price: "$40", reviews: "★★★★★ (267 reviews)", image: fashion2 },
      { name: "Study Planner", price: "$20", reviews: "★★★★☆ (156 reviews)", image: fashion3 },
      { name: "Writing Set", price: "$18", reviews: "★★★★★ (289 reviews)", image: fashion4 }
    ],
    
    // Products
    books: "Educational Books Set",
    diary: "Premium Diary", 
    pencils: "Colored Pencils Set",
    novels: "Classic Novels Collection",
    storyBooks: "Story Books Bundle",
    artKit: "Art Supply Kit",
    reviews: "Reviews",
    deal: "Deal",
    buyNow: "Buy now",
    
    // CTA section
    ctaTitle: "Ready to Expand Your Knowledge?",
    ctaSubtitle: "Discover premium books, educational materials, and high-quality stationery. Shop now and enjoy exclusive deals, fast shipping, and expert customer support!",
    ctaButton: "Shop Books & Stationery Now",
    
    // Alt texts
    altTexts: {
      booksStationery: "Books & Stationery",
      educationalMaterials: "Educational Materials",
      studySupplies: "Study Supplies",
      writingMaterials: "Writing Materials",
      readingMaterials: "Reading Materials",
      stationerySteps: "Stationery Steps"
    },
    
    // Step label
    step: "Step",
    
    // Perfect Product text
    findPerfectProduct: "Find Your Perfect Books & Stationery, Effortlessly",
    
    // Center section
    elevateKnowledge: "Elevate Your Knowledge",
    stationeryDescription: "Discover premium books and stationery items designed to enhance your learning experience, support your academic goals, and inspire your creative pursuits.",
    
    // Recommendations section
    ourRecommendations: "Our Recommendations",
    discoverTrending: "Discover trending books and stationery handpicked for you.",
    shopBestDeals: "Shop the best deals and exclusive offers now!",
    
    // Warranty Programs section
    warrantyGuarantee: "Quality & Guarantee for Books & Stationery",
    warrantyAlt: "Books & Stationery Quality Background",
    qualityGuaranteeTitle: "Quality Guarantee",
    qualityGuaranteeDesc: "All books and stationery items are checked for quality and authenticity to ensure you get the best learning materials.",
    contentWarrantyTitle: "Content Warranty",
    contentWarrantyDesc: "Educational materials are verified for accuracy and up-to-date information with satisfaction guarantee.",
    easyReturnTitle: "Easy Return Process",
    easyReturnDesc: "Simple return policy for damaged or unsatisfactory items with hassle-free replacement service.",
    replacementServiceTitle: "Replacement Service",
    replacementServiceDesc: "Quick replacement for defective items or missing pages, subject to terms and conditions.",
    customerSupportTitle: "Customer Support",
    customerSupportDesc: "Our dedicated support team is available 24/7 to assist you with orders and product inquiries.",
    satisfactionGuaranteeTitle: "Satisfaction Guarantee",
    satisfactionGuaranteeDesc: "If you are not satisfied with your purchase, take advantage of our 30-day return and refund policy.",
    
    // CTA Section
    ctaTitle: "Ready to Level Up Your",
    ctaTitleAccent: "Learning Journey?",
    ctaDescription: "Explore our exclusive collection of books, educational materials, and premium stationery to enhance your knowledge and creativity. Start your learning adventure with the best products and offers!",
    ctaButtonText: "Shop Books & Stationery",
    
    // Product names
    educationalBooks: "Educational Books Set",
    premiumDiary: "Premium Diary",
    coloredPencils: "Colored Pencils Set",
    classicNovels: "Classic Novels Collection",
    storyBooksBundle: "Story Books Bundle",
    reviews: "Reviews",
    buyNow: "Buy now"
  },
  ar: {
    // Hero section
    heroTitle: "استكشف",
    heroTitleAccent: "الكتب والقرطاسية",
    heroSubtitle: "اكتشف عالماً من المعرفة مع مجموعتنا الواسعة من الكتب والدفاتر وأدوات القرطاسية الفاخرة للطلاب والمهنيين وعشاق الكتب.",
    startYourJourney: "ابدأ رحلتك",
    
    // Benefits section
    benefitsTitle: "اكتشف",
    benefitsTitleAccent: "مجموعة الكتب والقرطاسية",
    benefitsSubtitle: "عزز تعلمك وإبداعك بكتب وقرطاسية عالية الجودة مصممة للطلاب والمهنيين والمتحمسين.",
    benefits: [
      "يحسن المعرفة والمهارات المعرفية",
      "يعزز الإبداع وقدرات الكتابة",
      "يدعم النمو الأكاديمي والمهني",
      "يعزز تدوين الملاحظات المنظم والتخطيط",
      "يشجع عادات القراءة والتعلم مدى الحياة",
      "يوفر أدوات عالية الجودة للتعبير الفني"
    ],
    
    // Programs section
    programsTitle: "فئات الكتب والقرطاسية",
    programsSubtitle: "مجموعة شاملة من الكتب والقرطاسية لكل حاجة واهتمام",
    programs: [
      {
        title: "الكتب التعليمية",
        description: "الكتب المدرسية والمراجع وأدلة الدراسة لجميع المستويات الأكاديمية"
      },
      {
        title: "الأدب والخيال",
        description: "الروايات والقصص القصيرة والشعر ومجموعات الأدب الكلاسيكي"
      },
      {
        title: "الدفاتر الفاخرة",
        description: "دفاتر ومجلات ومخططات عالية الجودة للاستخدام المهني"
      },
      {
        title: "مستلزمات الفن",
        description: "مواد الرسم وأقلام الألوان والماركر والقرطاسية الإبداعية"
      },
      {
        title: "قرطاسية المكتب",
        description: "الأقلام والمجلدات والمنظمات واللوازم المكتبية الأساسية"
      },
      {
        title: "كتب الأطفال",
        description: "كتب تعليمية وترفيهية مصممة للقراء الصغار"
      }
    ],
    
    // How it works section
    howItWorksTitle: "كيف يعمل",
    howItWorks: [
      "تصفح كتالوج الكتب والقرطاسية الشامل لدينا",
      "اختر العناصر التي تناسب احتياجاتك التعليمية أو المهنية",
      "أضف كتبك ومستلزماتك المفضلة إلى السلة",
      "دفع آمن مع خيارات دفع متعددة",
      "احصل على توصيل سريع وضمان الجودة"
    ],
    
    // Features
    features: [
      { name: "مجموعة كتب تعليمية", price: "45 دولار", reviews: "★★★★★ (156 مراجعة)", image: books },
      { name: "مفكرة فاخرة", price: "25 دولار", reviews: "★★★★★ (234 مراجعة)", image: dairy },
      { name: "طقم أقلام ملونة", price: "15 دولار", reviews: "★★★★☆ (187 مراجعة)", image: colorpencils },
      { name: "مجموعة روايات كلاسيكية", price: "35 دولار", reviews: "★★★★★ (198 مراجعة)", image: novels },
      { name: "مجموعة كتب القصص", price: "30 دولار", reviews: "★★★★☆ (145 مراجعة)", image: story },
      { name: "عدة مستلزمات فنية", price: "40 دولار", reviews: "★★★★★ (267 مراجعة)", image: fashion2 },
      { name: "مخطط الدراسة", price: "20 دولار", reviews: "★★★★☆ (156 مراجعة)", image: fashion3 },
      { name: "طقم الكتابة", price: "18 دولار", reviews: "★★★★★ (289 مراجعة)", image: fashion4 }
    ],
    
    // Products
    books: "مجموعة كتب تعليمية",
    diary: "مفكرة فاخرة",
    pencils: "طقم أقلام ملونة", 
    novels: "مجموعة روايات كلاسيكية",
    storyBooks: "مجموعة كتب القصص",
    artKit: "عدة مستلزمات فنية",
    reviews: "مراجعات",
    deal: "عرض",
    buyNow: "اشتر الآن",
    
    // CTA section
    ctaTitle: "مستعد لتوسيع معرفتك؟",
    ctaSubtitle: "اكتشف كتباً فاخرة ومواد تعليمية وقرطاسية عالية الجودة. تسوق الآن واستمتع بصفقات حصرية وشحن سريع ودعم عملاء خبير!",
    ctaButton: "تسوق الكتب والقرطاسية الآن",
    
    // Alt texts
    altTexts: {
      booksStationery: "كتب وقرطاسية",
      educationalMaterials: "مواد تعليمية",
      studySupplies: "مستلزمات الدراسة",
      writingMaterials: "مواد الكتابة",
      readingMaterials: "مواد القراءة",
      stationerySteps: "خطوات القرطاسية"
    },
    
    // Step label
    step: "خطوة",
    
    // Perfect Product text
    findPerfectProduct: "اعثر على كتبك وقرطاسيتك المثالية بسهولة",
    
    // Center section
    elevateKnowledge: "ارتق بمعرفتك",
    stationeryDescription: "اكتشف كتباً وأدوات قرطاسية فاخرة مصممة لتعزيز تجربة التعلم ودعم أهدافك الأكاديمية وإلهام مساعيك الإبداعية.",
    
    // Recommendations section
    ourRecommendations: "توصياتنا",
    discoverTrending: "اكتشف الكتب والقرطاسية الرائجة المختارة خصيصاً لك.",
    shopBestDeals: "تسوق أفضل الصفقات والعروض الحصرية الآن!",
    
    // Warranty Programs section
    warrantyGuarantee: "الجودة والضمان للكتب والقرطاسية",
    warrantyAlt: "خلفية جودة الكتب والقرطاسية",
    qualityGuaranteeTitle: "ضمان الجودة",
    qualityGuaranteeDesc: "جميع الكتب وأدوات القرطاسية يتم فحصها للجودة والأصالة لضمان حصولك على أفضل المواد التعليمية.",
    contentWarrantyTitle: "ضمان المحتوى",
    contentWarrantyDesc: "المواد التعليمية محققة من ناحية الدقة والمعلومات المحدثة مع ضمان الرضا.",
    easyReturnTitle: "عملية إرجاع سهلة",
    easyReturnDesc: "سياسة إرجاع بسيطة للعناصر التالفة أو غير المرضية مع خدمة استبدال خالية من المتاعب.",
    replacementServiceTitle: "خدمة الاستبدال",
    replacementServiceDesc: "استبدال سريع للعناصر المعيبة أو الصفحات المفقودة، وفقاً للشروط والأحكام.",
    customerSupportTitle: "دعم العملاء",
    customerSupportDesc: "فريق الدعم المخصص لدينا متاح على مدار الساعة طوال أيام الأسبوع لمساعدتك في الطلبات واستفسارات المنتجات.",
    satisfactionGuaranteeTitle: "ضمان الرضا",
    satisfactionGuaranteeDesc: "إذا لم تكن راضياً عن مشترياتك، استفد من سياسة الإرجاع والاسترداد لمدة 30 يوماً.",
    
    // CTA Section
    ctaTitle: "هل أنت مستعد للارتقاء بـ",
    ctaTitleAccent: "رحلة التعلم الخاصة بك؟",
    ctaDescription: "استكشف مجموعتنا الحصرية من الكتب والمواد التعليمية والقرطاسية الفاخرة لتعزيز معرفتك وإبداعك. ابدأ مغامرة التعلم مع أفضل المنتجات والعروض!",
    ctaButtonText: "تسوق الكتب والقرطاسية",
    
    // Product names
    educationalBooks: "مجموعة كتب تعليمية",
    premiumDiary: "مفكرة فاخرة",
    coloredPencils: "طقم أقلام ملونة",
    classicNovels: "مجموعة روايات كلاسيكية",
    storyBooksBundle: "مجموعة كتب القصص",
    reviews: "المراجعات",
    buyNow: "اشتري الآن"
  },
  he: {
    // Hero section
    heroTitle: "גלה",
    heroTitleAccent: "ספרים וכלי כתיבה",
    heroSubtitle: "גלה עולם של ידע עם האוסף הרחב שלנו של ספרים, מחברות וכלי כתיבה איכותיים לסטודנטים, אנשי מקצוע ואוהבי ספרים.",
    startYourJourney: "התחל את המסע שלך",
    
    // Benefits section
    benefitsTitle: "גלה",
    benefitsTitleAccent: "אוסף ספרים וכלי כתיבה",
    benefitsSubtitle: "שפר את הלמידה והיצירתיות שלך עם ספרים וכלי כתיבה איכותיים המיועדים לסטודנטים, אנשי מקצוע וחובבים.",
    benefits: [
      "משפר ידע וכישורים קוגניטיביים",
      "מעצים יצירתיות ויכולות כתיבה",
      "תומך בצמיחה אקדמית ומקצועית",
      "מעודד רישום מאורגן ותכנון",
      "מעודד הרגלי קריאה ולמידה לכל החיים",
      "מספק כלים איכותיים לביטוי אמנותי"
    ],
    
    // Programs section
    programsTitle: "קטגוריות ספרים וכלי כתיבה",
    programsSubtitle: "אוסף מקיף של ספרים וכלי כתיבה לכל צורך ועניין",
    programs: [
      {
        title: "ספרי לימוד",
        description: "ספרי לימוד, חומרי עזר ומדריכי למידה לכל הרמות האקדמיות"
      },
      {
        title: "ספרות וסיפורת",
        description: "רומנים, סיפורים קצרים, שירה ואוספי ספרות קלאסית"
      },
      {
        title: "מחברות איכות",
        description: "מחברות, יומנים ומתכננים איכותיים לשימוש מקצועי"
      },
      {
        title: "ציוד אמנות",
        description: "חומרי ציור, עפרונות צבעוניים, טושים וכלי כתיבה יצירתיים"
      },
      {
        title: "כלי כתיבה למשרד",
        description: "עטים, תיקיות, מארגנים וציוד משרדי חיוני"
      },
      {
        title: "ספרי ילדים",
        description: "ספרים חינוכיים ומבדרים המיועדים לקוראים צעירים"
      }
    ],
    
    // How it works section
    howItWorksTitle: "איך זה עובד",
    howItWorks: [
      "עיין בקטלוג הרחב שלנו של ספרים וכלי כתיבה",
      "בחר פריטים המתאימים לצרכים החינוכיים או המקצועיים שלך",
      "הוסף את הספרים והציוד המועדפים עליך לעגלה",
      "תשלום מאובטח עם מספר אפשרויות תשלום",
      "קבל משלוח מהיר ואחריות איכות"
    ],
    
    // Features
    features: [
      { name: "סט ספרי לימוד", price: "45 דולר", reviews: "★★★★★ (156 ביקורות)", image: books },
      { name: "יומן איכות", price: "25 דולר", reviews: "★★★★★ (234 ביקורות)", image: dairy },
      { name: "סט עפרונות צבעוניים", price: "15 דולר", reviews: "★★★★☆ (187 ביקורות)", image: colorpencils },
      { name: "אוסף רומנים קלאסיים", price: "35 דולר", reviews: "★★★★★ (198 ביקורות)", image: novels },
      { name: "חבילת ספרי סיפורים", price: "30 דולר", reviews: "★★★★☆ (145 ביקורות)", image: story },
      { name: "ערכת ציוד אמנות", price: "40 דולר", reviews: "★★★★★ (267 ביקורות)", image: fashion2 },
      { name: "מתכנן לימודים", price: "20 דולר", reviews: "★★★★☆ (156 ביקורות)", image: fashion3 },
      { name: "סט כתיבה", price: "18 דולר", reviews: "★★★★★ (289 ביקורות)", image: fashion4 }
    ],
    
    // Products
    books: "סט ספרי לימוד",
    diary: "יומן איכות",
    pencils: "סט עפרונות צבעוניים",
    novels: "אוסף רומנים קלאסיים", 
    storyBooks: "חבילת ספרי סיפורים",
    artKit: "ערכת ציוד אמנות",
    reviews: "ביקורות",
    deal: "מבצע",
    buyNow: "קנה עכשיו",
    
    // CTA section
    ctaTitle: "מוכן להרחיב את הידע שלך?",
    ctaSubtitle: "גלה ספרים איכותיים, חומרי לימוד וכלי כתיבה איכותיים. קנה עכשיו ותהנה מהצעות בלעדיות, משלוח מהיר ותמיכת לקוחות מומחית!",
    ctaButton: "קנה ספרים וכלי כתיבה עכשיו",
    
    // Alt texts
    altTexts: {
      booksStationery: "ספרים וכלי כתיבה",
      educationalMaterials: "חומרי לימוד",
      studySupplies: "ציוד לימוד",
      writingMaterials: "חומרי כתיבה",
      readingMaterials: "חומרי קריאה",
      stationerySteps: "שלבי כלי כתיבה"
    },
    
    // Step label
    step: "שלב",
    
    // Perfect Product text
    findPerfectProduct: "מצא את הספרים וכלי הכתיבה המושלמים שלך בקלות",
    
    // Center section
    elevateKnowledge: "העלה את הידע שלך",
    stationeryDescription: "גלה ספרים וכלי כתיבה איכותיים המיועדים לשפר את חוויית הלמידה, לתמוך במטרות האקדמיות שלך ולהשריש את השאיפות היצירתיות שלך.",
    
    // Recommendations section
    ourRecommendations: "ההמלצות שלנו",
    discoverTrending: "גלה ספרים וכלי כתיבה טרנדיים שנבחרו במיוחד עבורך.",
    shopBestDeals: "קנה את המבצעים הטובים ביותר והצעות בלעדיות עכשיו!",
    
    // Warranty Programs section
    warrantyGuarantee: "איכות ואחריות לספרים וכלי כתיבה",
    warrantyAlt: "רקע איכות ספרים וכלי כתיבה",
    qualityGuaranteeTitle: "ערבות איכות",
    qualityGuaranteeDesc: "כל הספרים וכלי הכתיבה נבדקים לאיכות ואותנטיות כדי להבטיח שתקבל את חומרי הלמידה הטובים ביותר.",
    contentWarrantyTitle: "אחריות תוכן",
    contentWarrantyDesc: "חומרי לימוד מאומתים לדיוק ומידע עדכני עם ערבות שביעות רצון.",
    easyReturnTitle: "תהליך החזרה קל",
    easyReturnDesc: "מדיניות החזרה פשוטה עבור פריטים פגומים או לא מספקים עם שירות החלפה ללא טרחה.",
    replacementServiceTitle: "שירות החלפה",
    replacementServiceDesc: "החלפה מהירה עבור פריטים פגומים או עמודים חסרים, בכפוף לתנאים והגבלות.",
    customerSupportTitle: "תמיכת לקוחות",
    customerSupportDesc: "צוות התמיכה המוקדש שלנו זמין 24/7 לסייע לך עם הזמנות ושאילתות מוצרים.",
    satisfactionGuaranteeTitle: "ערבות שביעות רצון",
    satisfactionGuaranteeDesc: "אם אינך מרוצה מהרכישה שלך, נצל את מדיניות ההחזרה והחזר הכספי של 30 יום שלנו.",
    
    // CTA Section
    ctaTitle: "מוכן לשדרג את",
    ctaTitleAccent: "מסע הלמידה שלך?",
    ctaDescription: "גלה את האוסף הבלעדי שלנו של ספרים, חומרי לימוד וכלי כתיבה איכותיים כדי להעצים את הידע והיצירתיות שלך. התחל את הרפתקת הלמידה עם המוצרים והמבצעים הטובים ביותר!",
    ctaButtonText: "קנה ספרים וכלי כתיבה",
    
    // Product names
    educationalBooks: "סט ספרי לימוד",
    premiumDiary: "יומן איכות",
    coloredPencils: "סט עפרונות צבעוניים",
    classicNovels: "אוסף רומנים קלאסיים",
    storyBooksBundle: "חבילת ספרי סיפורים",
    reviews: "ביקורות",
    buyNow: "קנה עכשיו"
  }
};

const LifestyleCoaching = () => {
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

  // Language management - sync with Header
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      const newLanguage = event.detail.code;
      setCurrentLanguage(newLanguage);
      localStorage.setItem('selectedLanguage', newLanguage);
      
      // Apply RTL to document body
      const isRTL = newLanguage === 'ar' || newLanguage === 'he';
      document.body.dir = isRTL ? 'rtl' : 'ltr';
      document.documentElement.lang = newLanguage;
      
      // Add RTL class to body for global styling
      if (isRTL) {
        document.body.classList.add('rtl');
        document.body.classList.remove('ltr');
      } else {
        document.body.classList.add('ltr');
        document.body.classList.remove('rtl');
      }
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    
    // Initial RTL setup
    const isRTL = savedLanguage === 'ar' || savedLanguage === 'he';
    document.body.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = savedLanguage;
    if (isRTL) {
      document.body.classList.add('rtl');
      document.body.classList.remove('ltr');
    } else {
      document.body.classList.add('ltr');
      document.body.classList.remove('rtl');
    }
    
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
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

  // Inject RTL styles
  useEffect(() => {
    const styleElement = document.getElementById('rtl-styles');
    if (!styleElement) {
      const style = document.createElement('style');
      style.id = 'rtl-styles';
      style.textContent = customStyles;
      document.head.appendChild(style);
    }
  }, []);





  return (
    <div 
      className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'} ${isRTL ? 'rtl' : 'ltr'}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Header />
      
      {/* Hero Section - Books & Stationery Theme */}
      <section className="w-full h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 relative overflow-hidden max-w-full">
        {/* Video Background */}
        <video 
          autoPlay 
          muted 
          loop 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={lifestyleHeroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center max-w-4xl px-4 w-full">
          <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 sm:mb-8 leading-tight ${isRTL ? 'text-center' : 'text-center'}`} data-aos="fade-up">
            {t('heroTitle')} <span style={{ color: '#E57373' }}>{t('heroTitleAccent')}</span>
          </h1>
          <p className={`text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white mb-8 sm:mb-10 max-w-4xl mx-auto leading-relaxed ${isRTL ? 'text-center' : 'text-center'}`} data-aos="fade-up" data-aos-delay="200">
            {t('heroSubtitle')}
          </p>
          <button className="bg-white text-[#E57373] font-semibold px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full shadow-lg hover:bg-gray-100 transition text-base sm:text-lg md:text-xl transform hover:scale-105" data-aos="fade-up" data-aos-delay="400">
            {t('startYourJourney')}
          </button>
        </div>
      </section>

  

      {/* Products Section - Lifestyle Gadgets Style */}
      <section id="key-benefits" className={`w-full text-justify py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up" data-aos-duration="1000" data-aos-once="false">
        <div className="max-w-7xl mx-auto w-full overflow-hidden">
          <div className={`text-center mb-16 ${isRTL ? 'text-center' : 'text-center'}`} data-aos="fade-up" data-aos-delay="200" data-aos-once="false">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              {t('benefitsTitle')} <span style={{ color: '#F06292', fontWeight: 700 }}>{t('benefitsTitleAccent')}</span>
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
                <div className="flex items-center space-x-4 mb-4 relative">
                  <img
                    src={lifestyleServe}
                    alt="Wellness Tracker"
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
                  src={lifestyleSteps}
                  alt="Smart Habit Coach"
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
                  src={lifestyleBenefitsBg}
                  alt="Lifestyle Benefits"
                  className="w-full h-full object-cover"
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $499
                </div>
              </div>
              <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} ${isRTL ? 'text-center' : 'text-center'}`}>
                {t('elevateKnowledge')}
              </h3>
              <p className={`text-lg max-w-md ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${isRTL ? 'text-center' : 'text-center'}`}>
                {t('stationeryDescription')}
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
                  src={books}
                  alt="Lifestyle Video Preview"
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
                  src={fashion4}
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
      <section className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 relative overflow-hidden ${isRTL ? 'rtl' : 'ltr'}`}>
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={lifestyleServe} 
            alt="Product Quality Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#E57373] bg-opacity-70"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10 w-full overflow-hidden">
          <div className="mb-12" data-aos="fade-up">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white ${isRTL ? 'text-center' : 'text-center'}`}>
              {t('programsTitle')}
            </h2>
          </div>
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 ${isRTL ? 'rtl' : 'ltr'}`}>
            {programs.map((program, index) => (
              <div 
                key={index}
                className={`bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg ${isRTL ? 'text-right' : 'text-left'}`}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                data-aos-once="false"
              >
                <div className="text-pink-500 font-bold text-xl mb-2">{String(index + 1).padStart(2, '0')}</div>
                <div className="font-bold text-lg mb-1">{program.title}</div>
                <div className="text-gray-700">{program.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'} ${isRTL ? 'rtl' : 'ltr'}`}>
        <div className="max-w-7xl mx-auto w-full overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* Left Side - Content */}
            <div className="flex flex-col space-y-8" data-aos="fade-right" data-aos-once="false">
              <div>
                <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} ${isRTL ? 'text-right' : 'text-left'}`}>
                  {t('findPerfectProduct')}
                </h2>
                <p className={`text-base sm:text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${isRTL ? 'text-right' : 'text-left'}`}>
                  {t('howItWorksTitle')}
                </p>
                 
              </div>

              {/* Steps */}
              <div className="space-y-6">
                {howItWorks.map((step, index) => (
                  <div 
                    key={index}
                    className={`flex items-start ${isRTL ? 'space-x-reverse flex-row-reverse' : ''} space-x-4`}
                    data-aos="fade-right"
                    data-aos-delay={index * 100}
                    data-aos-once="false"
                  >
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`} style={{ backgroundColor: '#E57373' }}>
                      {index + 1}
                    </div>
                    <div className={`flex-1 ${isRTL ? 'text-right pr-4' : 'text-left'}`}>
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
                    src={fashion5} 
                    alt="Lifestyle Coaching Steps" 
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
             <section className={`w-full text-justify py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 bg-gradient-to-br from-[#E57373] to-[#E57373] ${isRTL ? 'rtl' : 'ltr'}`}>
               <div className="max-w-7xl mx-auto w-full overflow-hidden">
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
                   {/* Left Side - Content */}
                   <div className="flex flex-col space-y-8" data-aos="fade-right" data-aos-once="false">
                     <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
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
                         {[
                           {
                             name: t('books'),
                             price: '$39.99',
                             image: fashion1,
                             reviews: `4.8 (2.5k ${t('reviews')})`
                           },
                           {
                             name: t('diary'),
                             price: '$79.99',
                             image: fashion2,
                             reviews: `4.7 (1.8k ${t('reviews')})`
                           },
                           {
                             name: t('pencils'),
                             price: '$59.99',
                             image: fashion3,
                             reviews: `4.6 (1.2k ${t('reviews')})`
                           },
                           {
                             name: t('novels'),
                             price: '$99.99',
                             image: fashion4,
                             reviews: `4.9 (3.1k ${t('reviews')})`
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
                               <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''} justify-between w-full mb-2`}>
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
                     {[
                       {
                         name: t('pencils'),
                         price: '$39.99',
                         image: colorpencils,
                         reviews: `4.8 (2.5k ${t('reviews')})`
                       },
                       {
                         name: t('novels'),
                         price: '$79.99',
                         image: novels,
                         reviews: `4.7 (1.8k ${t('reviews')})`
                       },
                       {
                         name: t('storyBooks'),
                         price: '$59.99',
                         image: story,
                         reviews: `4.6 (1.2k ${t('reviews')})`
                       },
                       {
                         name: t('diary'),
                         price: '$999.99',
                         image: dairy,
                         reviews: `4.9 (3.1k ${t('reviews')})`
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
                           <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''} justify-between w-full mb-2`}>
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
             {/* Books & Stationery CTA Section */}
  <section className={`w-full py-16 px-4 sm:px-6 lg:px-8 flex justify-center items-center transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className={`max-w-3xl mx-auto text-center ${isRTL ? 'rtl' : 'ltr'}`}>
          <h2 className={`text-4xl sm:text-5xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-black'} ${isRTL ? 'text-center' : 'text-center'}`}>
            {t('ctaTitle')} <span className="text-pink-600">{t('ctaTitleAccent')}</span>
          </h2>
          <p className={`text-lg sm:text-xl mb-8 ${isDarkMode ? 'text-gray-300' : 'text-black'} ${isRTL ? 'text-center' : 'text-center'}`}>
            {t('ctaDescription')}
          </p>
          <button className="bg-pink-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-pink-600 transition-colors duration-300 text-lg transform hover:scale-105">
            {t('ctaButtonText')}
          </button>
        </div>
      </section>
      <Footer />
      
    </div>
  );
};

export default LifestyleCoaching;
// Books & Stationery CTA Section

// Add this section just before the export

// ...existing code...

// Books & Stationery CTA Section
// Place this above export default LifestyleCoaching;

// Insert CTA section at the end of the return in the main component

// ...existing code...
// Insert before the final </div> in the return statement

      