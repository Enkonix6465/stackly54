import React, { useState, useEffect } from 'react';
import Header from '../../Header.jsx';
import AOS from 'aos';
import '../../aos-custom.css';
import sleepHeroVideo from '../../assets/sportshero.mp4';
import sleepBenefitsBg from '../../assets/sleepbenefits.jpg';
import sleepSteps from '../../assets/sleepsteps.jpg';
import sleepserve from '../../assets/sleepserves.jpg';
import fashion1 from '../../assets/s1.jpg';
import fashion2 from '../../assets/s2.jpg';
import fashion3 from '../../assets/s3.jpg';
import fashion4 from '../../assets/s4.jpg';
import fashion5 from '../../assets/s5.jpg';
import Footer from '../../footer.jsx';
import dumbbell from '../../assets/dumbbells.jpg';
import boxing from '../../assets/boxing gloves.jpg';
import boxing2 from '../../assets/boxing-gloves.jpg';
import kettlebells from '../../assets/kettle bells.jpg';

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
    heroTitle: "Explore",
    heroTitleAccent: "Sports & Fitness equipment",
    heroSubtitle: "Transform your active lifestyle with top sports gear and fitness equipment for every level and goal.",
    startYourJourney: "Start Your Journey",
    
    // Benefits section
    benefitsTitle: "Discover",
    benefitsTitleAccent: "Sports & Fitness Gear",
    benefitsSubtitle: "Elevate your performance with high-quality sports equipment and fitness gear designed for athletes and fitness enthusiasts.",
    benefits: [
      "Improves cardiovascular health and endurance",
      "Builds strength and muscle mass",
      "Enhances athletic performance",
      "Promotes weight management and fitness",
      "Supports injury prevention and recovery",
      "Boosts energy and overall well-being"
    ],
    
    // Programs section
    programsTitle: "Sports & Fitness Programs",
    programsSubtitle: "Comprehensive training and equipment solutions for every fitness goal",
    programs: [
      {
        title: "Strength Training Equipment",
        description: "Professional-grade weights, dumbbells, and resistance training gear"
      },
      {
        title: "Cardio Fitness Machines",
        description: "Treadmills, bikes, and cardio equipment for endurance training"
      },
      {
        title: "Sports Equipment Collection",
        description: "Quality gear for basketball, soccer, tennis, and other sports"
      },
      {
        title: "Yoga & Flexibility Gear",
        description: "Mats, blocks, and accessories for yoga and stretching routines"
      },
      {
        title: "Boxing & Martial Arts",
        description: "Gloves, bags, and training equipment for combat sports"
      },
      {
        title: "Outdoor Sports Gear",
        description: "Equipment for hiking, cycling, running, and outdoor activities"
      }
    ],
    
    // How it works section
    howItWorksTitle: "How It Works",
    howItWorks: [
      "Browse our extensive sports equipment catalog",
      "Select gear that matches your fitness goals",
      "Add your favorite items to the cart",
      "Secure checkout with multiple payment options",
      "Get fast delivery and expert support"
    ],
    
    // Features
    features: [
      { name: "Professional Dumbbells", price: "$89", reviews: "★★★★★ (156 reviews)", image: dumbbell },
      { name: "Boxing Gloves Set", price: "$65", reviews: "★★★★★ (234 reviews)", image: boxing },
      { name: "Premium Boxing Gloves", price: "$95", reviews: "★★★★☆ (187 reviews)", image: boxing2 },
      { name: "Kettlebell Set", price: "$120", reviews: "★★★★★ (198 reviews)", image: kettlebells },
      { name: "Yoga Mat Pro", price: "$45", reviews: "★★★★☆ (145 reviews)", image: fashion1 },
      { name: "Resistance Bands", price: "$25", reviews: "★★★★★ (267 reviews)", image: fashion2 },
      { name: "Fitness Tracker", price: "$199", reviews: "★★★★☆ (156 reviews)", image: fashion3 },
      { name: "Protein Shaker", price: "$15", reviews: "★★★★★ (289 reviews)", image: fashion4 }
    ],
    
    // Products
    products: {
      dumbbells: "Professional Dumbbells",
      boxingGloves: "Boxing Gloves Set",
      premiumGloves: "Premium Boxing Gloves",
      kettlebells: "Kettlebell Set",
      yogaMat: "Yoga Mat Pro",
      resistanceBands: "Resistance Bands",
      reviews: "Reviews",
      deal: "Deal",
      buyNow: "Buy now"
    },
    
    // CTA section
    ctaTitle: "Ready to Transform Your Fitness Journey?",
    ctaSubtitle: "Discover premium sports equipment, professional training gear, and fitness solutions. Shop now and enjoy exclusive deals, fast shipping, and expert fitness support!",
    ctaButton: "Shop Sports Equipment Now",
    
    // Alt texts
    altTexts: {
      sportsGear: "Sports Gear",
      fitnessEquipment: "Fitness Equipment",
      sportsProducts: "Sports Products",
      fitnessItem: "Fitness Item",
      athleticGear: "Athletic Gear",
      sportsSteps: "Sports Steps"
    },
    
    // Step label
    step: "Step",
    
    // Perfect Product text
    findPerfectProduct: "Find Your Perfect Sports Equipment, Effortlessly",
    
    // Center section
    elevatePerformance: "Elevate Your Performance",
    sportsDescription: "Discover premium sports and fitness equipment designed to enhance your athletic performance, support your training goals, and help you achieve peak physical condition.",
    
    // Recommendations section
    ourRecommendations: "Our Recommendations",
    discoverTrending: "Discover trending sports gear handpicked for you.",
    shopBestDeals: "Shop the best deals and exclusive offers now!",
    
    // Warranty Programs section
    warrantyGuarantee: "Warranty & Guarantee for Sports Products",
    warrantyAlt: "Sports Products Warranty Background",
    performanceGuaranteeTitle: "Performance Guarantee",
    performanceGuaranteeDesc: "All sports products are tested for quality and performance to ensure you get the best results in your training and activities.",
    manufacturerWarrantyTitle: "Manufacturer Warranty",
    manufacturerWarrantyDesc: "Enjoy a standard 1-year warranty covering manufacturing defects and hardware failures on all sports equipment.",
    easyClaimProcessTitle: "Easy Claim Process",
    easyClaimProcessDesc: "Register your product online and file warranty claims quickly with our hassle-free digital process.",
    replacementRepairsTitle: "Replacement & Repairs",
    replacementRepairsDesc: "Eligible warranty claims include free repairs or product replacement, subject to terms and conditions.",
    customerSupportTitle: "Customer Support",
    customerSupportDesc: "Our dedicated support team is available 24/7 to assist you with warranty questions and claim status.",
    satisfactionGuaranteeTitle: "Satisfaction Guarantee",
    satisfactionGuaranteeDesc: "If you are not satisfied with your sports product, take advantage of our 7-day return and refund policy.",
    
    // CTA Section
    ctaTitle: "Ready to Level Up Your",
    ctaTitleAccent: "Sports & Fitness?",
    ctaDescription: "Explore our exclusive range of sports gear, fitness equipment, and activewear to boost your performance and well-being. Start your fitness journey with the best products and offers!",
    ctaButtonText: "Shop Sports & Fitness",
    
    // Product names
    tennisBall: "Tennis Ball",
    football: "Football",
    dumbbellsSet: "Dumbbells Set",
    kettlebells: "Kettlebell Set",
    boxingGloves: "Boxing Gloves Set",
    dumbbells: "Professional Dumbbells",
    reviews: "Reviews",
    buyNow: "Buy now"
  },
  ar: {
    // Hero section
    heroTitle: "استكشف",
    heroTitleAccent: "معدات الرياضة واللياقة البدنية",
    heroSubtitle: "حوّل أسلوب حياتك النشط مع أفضل معدات الرياضة واللياقة البدنية لكل مستوى وهدف.",
    startYourJourney: "ابدأ رحلتك",
    
    // Benefits section
    benefitsTitle: "اكتشف",
    benefitsTitleAccent: "معدات الرياضة واللياقة البدنية",
    benefitsSubtitle: "ارتق بأدائك مع معدات الرياضة واللياقة البدنية عالية الجودة المصممة للرياضيين وعشاق اللياقة البدنية.",
    benefits: [
      "يحسن صحة القلب والأوعية الدموية والتحمل",
      "يبني القوة والكتلة العضلية",
      "يعزز الأداء الرياضي",
      "يعزز إدارة الوزن واللياقة البدنية",
      "يدعم الوقاية من الإصابات والتعافي",
      "يعزز الطاقة والرفاهية العامة"
    ],
    
    // Programs section
    programsTitle: "برامج الرياضة واللياقة البدنية",
    programsSubtitle: "حلول تدريب ومعدات شاملة لكل هدف لياقة بدنية",
    programs: [
      {
        title: "معدات تدريب القوة",
        description: "أوزان ودمبل ومعدات تدريب المقاومة بجودة احترافية"
      },
      {
        title: "أجهزة اللياقة القلبية",
        description: "أجهزة الجري والدراجات ومعدات الكارديو لتدريب التحمل"
      },
      {
        title: "مجموعة المعدات الرياضية",
        description: "معدات عالية الجودة لكرة السلة وكرة القدم والتنس والرياضات الأخرى"
      },
      {
        title: "معدات اليوجا والمرونة",
        description: "سجادات وكتل وإكسسوارات لليوجا وتمارين التمدد"
      },
      {
        title: "الملاكمة والفنون القتالية",
        description: "قفازات وأكياس ومعدات تدريب للرياضات القتالية"
      },
      {
        title: "معدات الرياضات الخارجية",
        description: "معدات للمشي والدراجات والجري والأنشطة الخارجية"
      }
    ],
    
    // How it works section
    howItWorksTitle: "كيف يعمل",
    howItWorks: [
      "تصفح كتالوج المعدات الرياضية الشامل لدينا",
      "اختر المعدات التي تناسب أهداف لياقتك",
      "أضف العناصر المفضلة لديك إلى السلة",
      "دفع آمن مع خيارات دفع متعددة",
      "احصل على توصيل سريع ودعم خبراء"
    ],
    
    // Features
    features: [
      { name: "دمبل احترافية", price: "89 دولار", reviews: "★★★★★ (156 مراجعة)", image: dumbbell },
      { name: "طقم قفازات ملاكمة", price: "65 دولار", reviews: "★★★★★ (234 مراجعة)", image: boxing },
      { name: "قفازات ملاكمة فاخرة", price: "95 دولار", reviews: "★★★★☆ (187 مراجعة)", image: boxing2 },
      { name: "طقم كيتل بيل", price: "120 دولار", reviews: "★★★★★ (198 مراجعة)", image: kettlebells },
      { name: "سجادة يوجا احترافية", price: "45 دولار", reviews: "★★★★☆ (145 مراجعة)", image: fashion1 },
      { name: "أحزمة المقاومة", price: "25 دولار", reviews: "★★★★★ (267 مراجعة)", image: fashion2 },
      { name: "متتبع اللياقة البدنية", price: "199 دولار", reviews: "★★★★☆ (156 مراجعة)", image: fashion3 },
      { name: "شيكر البروتين", price: "15 دولار", reviews: "★★★★★ (289 مراجعة)", image: fashion4 }
    ],
    
    // Products
    products: {
      dumbbells: "دمبل احترافية",
      boxingGloves: "طقم قفازات ملاكمة",
      premiumGloves: "قفازات ملاكمة فاخرة",
      kettlebells: "طقم كيتل بيل",
      yogaMat: "سجادة يوجا احترافية",
      resistanceBands: "أحزمة المقاومة",
      reviews: "مراجعات",
      deal: "عرض",
      buyNow: "اشتر الآن"
    },
    
    // CTA section
    ctaTitle: "مستعد لتحويل رحلة لياقتك البدنية؟",
    ctaSubtitle: "اكتشف معدات رياضية فاخرة ومعدات تدريب احترافية وحلول لياقة بدنية. تسوق الآن واستمتع بصفقات حصرية وشحن سريع ودعم لياقة بدنية خبير!",
    ctaButton: "تسوق معدات الرياضة الآن",
    
    // Alt texts
    altTexts: {
      sportsGear: "معدات رياضية",
      fitnessEquipment: "معدات لياقة بدنية",
      sportsProducts: "منتجات رياضية",
      fitnessItem: "عنصر لياقة بدنية",
      athleticGear: "معدات رياضية",
      sportsSteps: "خطوات الرياضة"
    },
    
    // Step label
    step: "خطوة",
    
    // Perfect Product text
    findPerfectProduct: "اعثر على معداتك الرياضية المثالية بسهولة",
    
    // Center section
    elevatePerformance: "ارتق بأدائك",
    sportsDescription: "اكتشف معدات الرياضة واللياقة البدنية الفاخرة المصممة لتعزيز أدائك الرياضي ودعم أهداف تدريبك ومساعدتك على تحقيق أفضل حالة بدنية.",
    
    // Recommendations section
    ourRecommendations: "توصياتنا",
    discoverTrending: "اكتشف المعدات الرياضية الرائجة المختارة خصيصاً لك.",
    shopBestDeals: "تسوق أفضل الصفقات والعروض الحصرية الآن!",
    
    // Warranty Programs section
    warrantyGuarantee: "الضمان والكفالة للمنتجات الرياضية",
    warrantyAlt: "خلفية ضمان المنتجات الرياضية",
    performanceGuaranteeTitle: "ضمان الأداء",
    performanceGuaranteeDesc: "جميع المنتجات الرياضية مختبرة للجودة والأداء لضمان حصولك على أفضل النتائج في التدريب والأنشطة.",
    manufacturerWarrantyTitle: "ضمان الصانع",
    manufacturerWarrantyDesc: "استمتع بضمان قياسي لمدة سنة واحدة يغطي عيوب التصنيع وأعطال الأجهزة على جميع المعدات الرياضية.",
    easyClaimProcessTitle: "عملية مطالبة سهلة",
    easyClaimProcessDesc: "سجل منتجك عبر الإنترنت وقدم مطالبات الضمان بسرعة من خلال عمليتنا الرقمية الخالية من المتاعب.",
    replacementRepairsTitle: "الاستبدال والإصلاحات",
    replacementRepairsDesc: "مطالبات الضمان المؤهلة تشمل الإصلاحات المجانية أو استبدال المنتج، وفقاً للشروط والأحكام.",
    customerSupportTitle: "دعم العملاء",
    customerSupportDesc: "فريق الدعم المخصص لدينا متاح على مدار الساعة طوال أيام الأسبوع لمساعدتك في أسئلة الضمان وحالة المطالبة.",
    satisfactionGuaranteeTitle: "ضمان الرضا",
    satisfactionGuaranteeDesc: "إذا لم تكن راضياً عن منتجك الرياضي، استفد من سياسة الإرجاع والاسترداد لمدة 7 أيام.",
    
    // CTA Section
    ctaTitle: "هل أنت مستعد للارتقاء بـ",
    ctaTitleAccent: "الرياضة واللياقة البدنية؟",
    ctaDescription: "استكشف مجموعتنا الحصرية من المعدات الرياضية ومعدات اللياقة البدنية والملابس الرياضية لتعزيز أدائك ورفاهيتك. ابدأ رحلة لياقتك البدنية بأفضل المنتجات والعروض!",
    ctaButtonText: "تسوق الرياضة واللياقة البدنية",
    
    // Product names
    tennisBall: "كرة التنس",
    football: "كرة القدم",
    dumbbellsSet: "مجموعة الدمبل",
    kettlebells: "طقم كيتل بيل",
    boxingGloves: "طقم قفازات ملاكمة",
    dumbbells: "دمبل احترافية",
    reviews: "التقييمات",
    buyNow: "اشتري الآن"
  },
  he: {
    // Hero section
    heroTitle: "גלה",
    heroTitleAccent: "ציוד ספורט וכושר",
    heroSubtitle: "הפוך את אורח החיים הפעיל שלך עם ציוד ספורט וכושר מוביל לכל רמה ומטרה.",
    startYourJourney: "התחל את המסע שלך",
    
    // Benefits section
    benefitsTitle: "גלה",
    benefitsTitleAccent: "ציוד ספורט וכושר",
    benefitsSubtitle: "העלה את הביצועים שלך עם ציוד ספורט וכושר איכותי המיועד לספורטאים ולחובבי כושר.",
    benefits: [
      "משפר את בריאות הלב וכלי הדם והסיבולת",
      "בונה כוח ומסת שריר",
      "משפר ביצועים אתלטיים",
      "מעודד ניהול משקל וכושר",
      "תומך במניעת פציעות והתאוששות",
      "מגביר אנרגיה ורווחה כללית"
    ],
    
    // Programs section
    programsTitle: "תוכניות ספורט וכושר",
    programsSubtitle: "פתרונות אימון וציוד מקיפים לכל מטרת כושר",
    programs: [
      {
        title: "ציוד אימוני כוח",
        description: "משקולות, דמבלים וציוד אימוני התנגדות ברמה מקצועית"
      },
      {
        title: "מכשירי כושר קרדיו",
        description: "הליכונים, אופניים וציוד קרדיו לאימוני סיבולת"
      },
      {
        title: "אוסף ציוד ספורט",
        description: "ציוד איכותי לכדורסל, כדורגל, טניס וספורט אחר"
      },
      {
        title: "ציוד יוגה וגמישות",
        description: "מזרנים, בלוקים ואביזרים ליוגה ותרגילי מתיחה"
      },
      {
        title: "אגרוף ואמנויות לחימה",
        description: "כפפות, שקים וציוד אימון לספורט קרב"
      },
      {
        title: "ציוד ספורט חוץ",
        description: "ציוד להליכה, רכיבה, ריצה ופעילויות חוץ"
      }
    ],
    
    // How it works section
    howItWorksTitle: "איך זה עובד",
    howItWorks: [
      "עיין בקטלוג הציוד הספורטיבי הנרחב שלנו",
      "בחר ציוד התואם את יעדי הכושר שלך",
      "הוסף את הפריטים המועדפים שלך לעגלה",
      "תשלום מאובטח עם אפשרויות תשלום מרובות",
      "קבל משלוח מהיר ותמיכת מומחים"
    ],
    
    // Features
    features: [
      { name: "דמבלים מקצועיים", price: "89 דולר", reviews: "★★★★★ (156 ביקורות)", image: dumbbell },
      { name: "סט כפפות אגרוף", price: "65 דולר", reviews: "★★★★★ (234 ביקורות)", image: boxing },
      { name: "כפפות אגרוף איכותיות", price: "95 דולר", reviews: "★★★★☆ (187 ביקורות)", image: boxing2 },
      { name: "סט קטלבל", price: "120 דולר", reviews: "★★★★★ (198 ביקורות)", image: kettlebells },
      { name: "מזרן יוגה מקצועי", price: "45 דולר", reviews: "★★★★☆ (145 ביקורות)", image: fashion1 },
      { name: "רצועות התנגדות", price: "25 דולר", reviews: "★★★★★ (267 ביקורות)", image: fashion2 },
      { name: "עוקב כושר", price: "199 דולר", reviews: "★★★★☆ (156 ביקורות)", image: fashion3 },
      { name: "שייקר חלבון", price: "15 דולר", reviews: "★★★★★ (289 ביקורות)", image: fashion4 }
    ],
    
    // Products
    products: {
      dumbbells: "דמבלים מקצועיים",
      boxingGloves: "סט כפפות אגרוף",
      premiumGloves: "כפפות אגרוף איכותיות",
      kettlebells: "סט קטלבל",
      yogaMat: "מזרן יוגה מקצועי",
      resistanceBands: "רצועות התנגדות",
      reviews: "ביקורות",
      deal: "מבצע",
      buyNow: "קנה עכשיו"
    },
    
    // CTA section
    ctaTitle: "מוכן לשנות את מסע הכושר שלך?",
    ctaSubtitle: "גלה ציוד ספורט איכותי, ציוד אימון מקצועי ופתרונות כושר. קנה עכשיו ותהנה מהצעות בלעדיות, משלוח מהיר ותמיכת כושר מומחית!",
    ctaButton: "קנה ציוד ספורט עכשיו",
    
    // Alt texts
    altTexts: {
      sportsGear: "ציוד ספורט",
      fitnessEquipment: "ציוד כושר",
      sportsProducts: "מוצרי ספורט",
      fitnessItem: "פריט כושר",
      athleticGear: "ציוד אתלטי",
      sportsSteps: "שלבי ספורט"
    },
    
    // Step label
    step: "שלב",
    
    // Perfect Product text
    findPerfectProduct: "מצא את הציוד הספורטיבי המושלם שלך בקלות",
    
    // Center section
    elevatePerformance: "העלה את הביצועים שלך",
    sportsDescription: "גלה ציוד ספורט וכושר איכותי המיועד לשיפור הביצועים האתלטיים שלך, תמיכה ביעדי האימון שלך ועזרה להגיע למצב גופני מיטבי.",
    
    // Recommendations section
    ourRecommendations: "ההמלצות שלנו",
    discoverTrending: "גלה ציוד ספורט טרנדי שנבחר במיוחד עבורך.",
    shopBestDeals: "קנה את המבצעים הטובים ביותר והצעות בלעדיות עכשיו!",
    
    // Warranty Programs section
    warrantyGuarantee: "אחריות וערבות למוצרי ספורט",
    warrantyAlt: "רקע אחריות מוצרי ספורט",
    performanceGuaranteeTitle: "ערבות ביצועים",
    performanceGuaranteeDesc: "כל המוצרים הספורטיביים נבדקים לאיכות וביצועים כדי להבטיח שתקבל את התוצאות הטובות ביותר באימונים ובפעילויות שלך.",
    manufacturerWarrantyTitle: "אחריות יצרן",
    manufacturerWarrantyDesc: "תיהנה מאחריות סטנדרטית של שנה אחת המכסה פגמי ייצור וכשלי חומרה בכל הציוד הספורטיבי.",
    easyClaimProcessTitle: "תהליך תביעה קל",
    easyClaimProcessDesc: "רשום את המוצר שלך באינטרנט והגש תביעות אחריות במהירות עם התהליך הדיגיטלי הפשוט שלנו.",
    replacementRepairsTitle: "החלפה ותיקונים",
    replacementRepairsDesc: "תביעות אחריות כשירות כוללות תיקונים חינם או החלפת מוצר, בכפוף לתנאים והגבלות.",
    customerSupportTitle: "תמיכת לקוחות",
    customerSupportDesc: "צוות התמיכה המוקדש שלנו זמין 24/7 לסייע לך בשאלות אחריות ומצב התביעה.",
    satisfactionGuaranteeTitle: "ערבות שביעות רצון",
    satisfactionGuaranteeDesc: "אם אינך מרוצה מהמוצר הספורטיבי שלך, נצל את מדיניות ההחזרה והחזר הכספי של 7 ימים שלנו.",
    
    // CTA Section
    ctaTitle: "מוכן לשדרג את",
    ctaTitleAccent: "הספורט והכושר שלך?",
    ctaDescription: "גלה את המגוון הבלעדי שלנו של ציוד ספורט, מכשירי כושר ובגדי ספורט כדי לשפר את הביצועים והרווחה שלך. התחל את מסע הכושר שלך עם המוצרים והמבצעים הטובים ביותר!",
    ctaButtonText: "קנה ספורט וכושר",
    
    // Product names
    tennisBall: "כדור טניס",
    football: "כדורגל",
    dumbbellsSet: "סט משקולות",
    kettlebells: "סט קטלבל",
    boxingGloves: "סט כפפות אגרוף",
    dumbbells: "דמבלים מקצועיים",
    reviews: "ביקורות",
    buyNow: "קנה עכשיו"
  }
};

const SleepTherapy = () => {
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

      {/* Hero Section - Sports & Fitness Theme */}
      <section className="w-full h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 relative overflow-hidden max-w-full">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={sleepHeroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className={`relative z-10 text-center max-w-4xl px-4 w-full ${isRTL ? 'rtl' : 'ltr'}`}>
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

      {/* Key Benefits Section */}
      <section className={`w-full text-justify py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up" data-aos-duration="1000" data-aos-once="false">

        {/* Products Section - Sleep Therapy Gadgets Style */}
        <section className={`w-full text-justify py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up" data-aos-duration="1000" data-aos-once="false">
          <div className="max-w-7xl mx-auto w-full overflow-hidden">
            <div className={`text-center mb-16 ${isRTL ? 'rtl' : 'ltr'}`} data-aos="fade-up" data-aos-delay="200" data-aos-once="false">
              <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} ${isRTL ? 'text-center' : 'text-center'}`}>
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
                      src={fashion1}
                      alt="Sleep Tracker"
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
                    src={fashion2}
                    alt="Relaxation Coach"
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
                    src={fashion3}
                    alt="Sleep Therapy Benefits"
                    className="w-full h-full object-cover"
                  />
                  {/* Price Tag */}
                  <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    $499
                  </div>
                </div>
                <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} ${isRTL ? 'text-center' : 'text-center'}`}>
                  {t('elevatePerformance')}
                </h3>
                <p className={`text-lg max-w-md ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${isRTL ? 'text-center' : 'text-center'}`}>
                  {t('sportsDescription')}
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
                    src={fashion4}
                    alt="Sleep Therapy Video Preview"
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
      </section>

      {/* Programs Section */}
      <section className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 relative overflow-hidden`}>
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={fashion5}
            alt={t('warrantyAlt')}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#E57373] bg-opacity-70"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full overflow-hidden">
          <div className="mb-12" data-aos="fade-up">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
              {t('warrantyGuarantee')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {/* Card 1 */}
            <div className={`bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
              <div className="text-pink-500 font-bold text-xl mb-2">01</div>
              <div className="font-bold text-lg mb-1">{t('performanceGuaranteeTitle')}</div>
              <div className="text-gray-700">{t('performanceGuaranteeDesc')}</div>
            </div>
            {/* Card 2 */}
            <div className={`bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
              <div className="text-pink-500 font-bold text-xl mb-2">02</div>
              <div className="font-bold text-lg mb-1">{t('manufacturerWarrantyTitle')}</div>
              <div className="text-gray-700">{t('manufacturerWarrantyDesc')}</div>
            </div>
            {/* Card 3 */}
            <div className={`bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
              <div className="text-pink-500 font-bold text-xl mb-2">03</div>
              <div className="font-bold text-lg mb-1">{t('easyClaimProcessTitle')}</div>
              <div className="text-gray-700">{t('easyClaimProcessDesc')}</div>
            </div>
            {/* Card 4 */}
            <div className={`bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
              <div className="text-pink-500 font-bold text-xl mb-2">04</div>
              <div className="font-bold text-lg mb-1">{t('replacementRepairsTitle')}</div>
              <div className="text-gray-700">{t('replacementRepairsDesc')}</div>
            </div>
            {/* Card 5 */}
            <div className={`bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
              <div className="text-pink-500 font-bold text-xl mb-2">05</div>
              <div className="font-bold text-lg mb-1">{t('customerSupportTitle')}</div>
              <div className="text-gray-700">{t('customerSupportDesc')}</div>
            </div>
            {/* Card 6 */}
            <div className={`bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
              <div className="text-pink-500 font-bold text-xl mb-2">06</div>
              <div className="font-bold text-lg mb-1">{t('satisfactionGuaranteeTitle')}</div>
              <div className="text-gray-700">{t('satisfactionGuaranteeDesc')}</div>
            </div>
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
                <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
                  {t('findPerfectProduct')}
                </h2>

              </div>

              {/* Steps */}
              <div className="space-y-6">
                {howItWorks.map((step, index) => (
                  <div
                    key={index}
                    className={`flex items-start ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'space-x-reverse space-x-4 flex-row-reverse' : 'space-x-4'}`}
                    data-aos="fade-right"
                    data-aos-delay={index * 100}
                    data-aos-once="false"
                  >
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`} style={{ backgroundColor: '#E57373' }}>
                      {index + 1}
                    </div>
                    <div className={`flex-1 ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
                      <h3 className={`text-lg font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                        {currentLanguage === 'ar' ? `الخطوة ${index + 1}` : currentLanguage === 'he' ? `שלב ${index + 1}` : `Step ${index + 1}`}
                      </h3>
                      <p className={`text-base ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className={`pt-4 ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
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
                    alt="Sleep Therapy Steps"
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
                <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-white ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
                  <span className='text-black'>{t('ourRecommendations')} !!!</span>
                </h2>
                <p className={`text-lg sm:text-xl mb-2 text-white ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
                  {t('discoverTrending')}
                </p>
                <p className={`text-lg sm:text-xl mb-8 text-white ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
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
                      name: t('tennisBall'),
                      price: '$39.99',
                      image: fashion1,
                      reviews: `4.8 (2.5k ${t('reviews')})`
                    },
                    {
                      name: t('tennisBall'),
                      price: '$79.99',
                      image: fashion2,
                      reviews: `4.7 (1.8k ${t('reviews')})`
                    },
                    {
                      name: t('football'),
                      price: '$59.99',
                      image: fashion3,
                      reviews: `4.6 (1.2k ${t('reviews')})`
                    },
                    {
                      name: t('dumbbellsSet'),
                      price: '$999.99',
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
                      <div className={`flex-1 flex flex-col justify-center p-4 ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
                        <div className="font-semibold text-gray-800 mb-1 text-lg">{product.name}</div>
                        <div className="text-xs text-gray-500 mb-2">{product.reviews}</div>
                        <div className="flex items-center justify-between w-full mb-2">
                          <span className="font-bold text-lg">{product.price}</span>
                          <span className="bg-[#E57373] text-white text-xs px-2 py-1 rounded-full">
                            {currentLanguage === 'ar' ? 'صفقة' : currentLanguage === 'he' ? 'מבצע' : 'Deal'}
                          </span>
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
                  name: t('kettlebells'),
                  price: '$39.99',
                  image: kettlebells,
                  reviews: `4.8 (2.5k ${t('reviews')})`
                },
                {
                  name: t('boxingGloves'),
                  price: '$79.99',
                  image: boxing,
                  reviews: `4.7 (1.8k ${t('reviews')})`
                },
                {
                  name: t('dumbbells'),
                  price: '$59.99',
                  image: dumbbell,
                  reviews: `4.6 (1.2k ${t('reviews')})`
                },
                {
                  name: t('boxingGloves'),
                  price: '$999.99',
                  image: boxing2,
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
                  <div className={`flex-1 flex flex-col justify-center p-4 ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-left'}`}>
                    <div className="font-semibold text-gray-800 mb-1 text-lg">{product.name}</div>
                    <div className="text-xs text-gray-500 mb-2">{product.reviews}</div>
                    <div className="flex items-center justify-between w-full mb-2">
                      <span className="font-bold text-lg">{product.price}</span>
                      <span className="bg-[#E57373] text-white text-xs px-2 py-1 rounded-full">
                        {currentLanguage === 'ar' ? 'صفقة' : currentLanguage === 'he' ? 'מבצע' : 'Deal'}
                      </span>
                    </div>
                    <button className="bg-black text-white rounded-full px-4 py-2 text-sm font-semibold w-full mt-2">{t('buyNow')}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
       {/* Sports & Fitness CTA Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-white flex justify-center items-center">
        <div className={`max-w-3xl mx-auto text-center ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-center'}`}>
          <h2 className={`text-4xl sm:text-5xl font-bold text-black mb-6 ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-center'}`}>
            {t('ctaTitle')} <span className="text-pink-500">{t('ctaTitleAccent')}</span>
          </h2>
          <p className={`text-lg sm:text-xl text-black mb-8 ${currentLanguage === 'ar' || currentLanguage === 'he' ? 'text-right' : 'text-center'}`}>
            {t('ctaDescription')}
          </p>
          <button className="bg-pink-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-pink-400 transition-colors duration-300 text-lg transform hover:scale-105">
            {t('ctaButtonText')}
          </button>
        </div>
      </section>
      <Footer />
    </div>
    );
};

export default SleepTherapy;
// Sports & Fitness CTA Section

// Add this section just before the export

// ...existing code...

// Sports & Fitness CTA Section
// Place this above export default SleepTherapy;

// Insert CTA section at the end of the return in the main component

// ...existing code...
// Insert before the final </div> in the return statement

// Find the end of the last section and add:

     