
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Header';
import Footer from '../footer';
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useScrollToTop } from "../hooks/useScrollToTop";
import morningWellness from '../assets/a1.jpg';
import mindfulMeditation from '../assets/a2.jpg';
import nutrition from '../assets/a3.jpg';
import blogVideo from '../assets/blogVideo.mp4';
import quizImage from '../assets/quiz.jpg';

function Blog() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [currentMythFact, setCurrentMythFact] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('newArrivals');
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);

  // Language states
  const [currentLangCode, setCurrentLangCode] = useState('en');
  const [isRTL, setIsRTL] = useState(false);

  // Scroll to top when component mounts
  useScrollToTop();

  // Dark mode functionality
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedDarkMode);
  }, []);

  useEffect(() => {
    const handleDarkModeChange = (event) => {
      setIsDarkMode(event.detail);
    };

    const handleLanguageChange = (event) => {
      setCurrentLangCode(event.detail.code);
      setIsRTL(event.detail.isRTL);
      
      // Reset quiz when language changes
      setCurrentQuestion(0);
      setSelectedAnswers({});
      setShowResults(false);
    };

    window.addEventListener('darkModeChanged', handleDarkModeChange);
    window.addEventListener('languageChanged', handleLanguageChange);
    
    // Load saved language preference
    const savedLangCode = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLangCode(savedLangCode);
    setIsRTL(savedLangCode === 'ar' || savedLangCode === 'he');
    
    return () => {
      window.removeEventListener('darkModeChanged', handleDarkModeChange);
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  // Comprehensive translations for all blog content
  const translations = {
    en: {
      // Hero Section
      heroTitle: "E-Commerce Blog",
      heroDescription: "Explore shopping tips, product reviews, deals, and the latest trends to make your online shopping experience smarter and more enjoyable.",
      
      // Featured Articles
      featuredArticles: "Featured Articles",
      newArrivalsTitle: "5 Must-Have Products from Our Latest Arrivals",
      newArrivalsDescription: "Discover the hottest new products in our store and why customers are loving them!",
      shoppingGuideTitle: "The Ultimate Guide to Smart Online Shopping",
      shoppingGuideDescription: "Tips and tricks to help you save money, find the best deals, and shop with confidence.",
      bestSellersTitle: "Top 10 Best Sellers: What Everyone is Buying Right Now",
      bestSellersDescription: "See which products are trending and why they're customer favorites this month.",
      
      // Common UI Elements
      readMore: "Read More →",
      ecomTeam: "Ecom Team",
      alexSmith: "Alex Smith", 
      customerCare: "Customer Care",
      minRead: "min read",
      daysAgo: {
        "2": "2d ago",
        "1": "1d ago", 
        "3": "3d ago"
      },
      
      // Product Comparison
      compareProducts: "Compare Popular Products",
      compareDescription: "See how our best-selling products stack up to help you choose the right one for your needs.",
      product: "Product",
      price: "Price",
      features: "Features",
      rating: "Rating",
      
      // Products in comparison table
      wirelessEarbuds: "Wireless Earbuds",
      earbudsFeatures: "Noise cancellation, 24h battery, water resistant",
      smartWatch: "Smart Watch", 
      watchFeatures: "Heart rate, GPS, notifications, swimproof",
      blenderPro: "Blender Pro 900",
      blenderFeatures: "900W power, 3 speeds, easy clean",
      
      // Shopping Tips Section
      smartShoppingTips: "Smart Shopping Tips",
      shoppingTipsDescription: "Master the art of smart shopping with budget-friendly strategies and expert tips",
      budgetTips: "Budget Tips",
      budgetDescription: "Essential money-saving strategies that help you get the most value from every purchase while staying within your budget.",
      smartTips: "Smart Tips",
      smartDescription: "Expert advice for making informed purchasing decisions that ensure quality, value, and satisfaction with your shopping choices.",
      
      // Quiz Section
      smartShopperQuiz: "Smart Shopper Quiz",
      question: "Question",
      of: "of",
      seeResults: "See Results",
      next: "Next →",
      previous: "← Previous",
      quizResults: "Quiz Results",
      takeQuizAgain: "Take Quiz Again",
      
      // Quiz Performance Messages
      quizExcellent: "Excellent! You are a smart shopping expert!",
      quizGood: "Good job! You know how to shop wisely!",
      quizNotBad: "Not bad! Keep learning smart shopping tips!",
      quizKeepExploring: "Keep exploring! Smart shopping saves money and time!",
      
      // CTA Section
      ctaTitle: "Don't Miss Out on Exclusive Offers!",
      ctaDescription: "Subscribe to our newsletter for the latest deals, shopping tips, and product updates delivered straight to your inbox.",
      enterEmail: "Enter your email",
      subscribeNow: "Subscribe Now",
      
      // Latest Deals Section
      latestDeals: "Latest Deals & Offers",
      flashSale: "Flash Sale: Up to 50% Off",
      flashSaleDescription: "Hurry! Limited-time discounts on electronics, fashion, and more. Shop your favorites before they're gone.",
      endsIn: "Ends in 12h",
      shopNow: "Shop Now →",
      bundleSave: "Bundle & Save", 
      bundleDescription: "Buy 2 or more select products and get an extra 20% off. Perfect for gifting or stocking up!",
      onlineExclusive: "Online Exclusive",
      viewBundles: "View Bundles →",
      freeShipping: "Free Shipping Weekend",
      freeShippingDescription: "Enjoy free shipping on all orders this weekend only. No minimum purchase required!",
      thisWeekend: "This Weekend",
      learnMore: "Learn More →"
    },
    ar: {
      // Hero Section
      heroTitle: "مدونة التجارة الإلكترونية",
      heroDescription: "استكشف نصائح التسوق ومراجعات المنتجات والعروض وأحدث الاتجاهات لجعل تجربة التسوق عبر الإنترنت أكثر ذكاءً ومتعة.",
      
      // Featured Articles
      featuredArticles: "المقالات المميزة",
      newArrivalsTitle: "5 منتجات لا غنى عنها من وصولاتنا الجديدة",
      newArrivalsDescription: "اكتشف أحدث المنتجات في متجرنا ولماذا يحبها العملاء!",
      shoppingGuideTitle: "الدليل الشامل للتسوق الذكي عبر الإنترنت",
      shoppingGuideDescription: "نصائح وحيل لمساعدتك في توفير المال والعثور على أفضل العروض والتسوق بثقة.",
      bestSellersTitle: "أفضل 10 منتجات مبيعاً: ما يشتريه الجميع الآن",
      bestSellersDescription: "شاهد المنتجات الرائجة ولماذا هي المفضلة لدى العملاء هذا الشهر.",
      
      // Common UI Elements
      readMore: "اقرأ المزيد ←",
      ecomTeam: "فريق التجارة الإلكترونية",
      alexSmith: "أليكس سميث",
      customerCare: "خدمة العملاء",
      minRead: "دقيقة قراءة",
      daysAgo: {
        "2": "منذ يومين",
        "1": "منذ يوم واحد",
        "3": "منذ 3 أيام"
      },
      
      // Product Comparison
      compareProducts: "مقارنة المنتجات الشائعة",
      compareDescription: "شاهد كيف تتنافس منتجاتنا الأكثر مبيعاً لمساعدتك في اختيار المناسب لاحتياجاتك.",
      product: "المنتج",
      price: "السعر",
      features: "المميزات",
      rating: "التقييم",
      
      // Products in comparison table
      wirelessEarbuds: "سماعات لاسلكية",
      earbudsFeatures: "إلغاء الضوضاء، بطارية 24 ساعة، مقاوم للماء",
      smartWatch: "ساعة ذكية",
      watchFeatures: "معدل ضربات القلب، GPS، إشعارات، مقاوم للسباحة",
      blenderPro: "خلاط برو 900",
      blenderFeatures: "قوة 900 واط، 3 سرعات، سهل التنظيف",
      
      // Shopping Tips Section
      smartShoppingTips: "نصائح التسوق الذكي",
      shoppingTipsDescription: "أتقن فن التسوق الذكي باستراتيجيات موفرة للميزانية ونصائح الخبراء",
      budgetTips: "نصائح الميزانية",
      budgetDescription: "استراتيجيات توفير المال الأساسية التي تساعدك في الحصول على أقصى قيمة من كل عملية شراء مع البقاء ضمن ميزانيتك.",
      smartTips: "النصائح الذكية",
      smartDescription: "نصائح الخبراء لاتخاذ قرارات شراء مدروسة تضمن الجودة والقيمة والرضا عن خياراتك في التسوق.",
      
      // Quiz Section
      smartShopperQuiz: "اختبار المتسوق الذكي",
      question: "السؤال",
      of: "من",
      seeResults: "انظر النتائج",
      next: "التالي ←",
      previous: "→ السابق",
      quizResults: "نتائج الاختبار",
      takeQuizAgain: "أعد الاختبار",
      
      // Quiz Performance Messages
      quizExcellent: "ممتاز! أنت خبير تسوق ذكي!",
      quizGood: "أحسنت! تعرف كيف تتسوق بحكمة!",
      quizNotBad: "ليس سيئاً! استمر في تعلم نصائح التسوق الذكي!",
      quizKeepExploring: "استمر في الاستكشاف! التسوق الذكي يوفر المال والوقت!",
      
      // CTA Section
      ctaTitle: "لا تفوت العروض الحصرية!",
      ctaDescription: "اشترك في نشرتنا الإخبارية لأحدث العروض ونصائح التسوق وتحديثات المنتجات التي تصل مباشرة إلى صندوق الوارد.",
      enterEmail: "أدخل بريدك الإلكتروني",
      subscribeNow: "اشترك الآن",
      
      // Latest Deals Section
      latestDeals: "أحدث العروض والصفقات",
      flashSale: "تخفيضات سريعة: حتى 50% خصم",
      flashSaleDescription: "أسرع! خصومات محدودة الوقت على الإلكترونيات والموضة والمزيد. تسوق مفضلاتك قبل نفادها.",
      endsIn: "ينتهي خلال 12 ساعة",
      shopNow: "← تسوق الآن",
      bundleSave: "اشتري واحفظ",
      bundleDescription: "اشتري منتجين أو أكثر من المنتجات المختارة واحصل على خصم إضافي 20%! مثالي للهدايا أو التخزين!",
      onlineExclusive: "حصري عبر الإنترنت",
      viewBundles: "← عرض الحزم",
      freeShipping: "عطلة نهاية أسبوع الشحن المجاني",
      freeShippingDescription: "استمتع بالشحن المجاني لجميع الطلبات في عطلة نهاية الأسبوع فقط. لا يوجد حد أدنى للشراء مطلوب!",
      thisWeekend: "هذه العطلة",
      learnMore: "← تعلم المزيد"
    },
    he: {
      // Hero Section
      heroTitle: "בלוג מסחר אלקטרוני",
      heroDescription: "חקור טיפים לקנייה, ביקורות מוצרים, מבצעים והטרנדים העדכניים ביותר כדי להפוך את חוויית הקנייה המקוונת שלך לחכמה ומהנה יותר.",
      
      // Featured Articles
      featuredArticles: "מאמרים מומלצים",
      newArrivalsTitle: "5 מוצרים חובה מההגעות החדשות שלנו",
      newArrivalsDescription: "גלה את המוצרים החמים החדשים בחנות שלנו ולמה הלקוחות אוהבים אותם!",
      shoppingGuideTitle: "המדריך המושלם לקנייה חכמה באינטרנט",
      shoppingGuideDescription: "טיפים וטריקים שיעזרו לך לחסוך כסף, למצוא את המבצעים הטובים ביותר ולקנות בביטחון.",
      bestSellersTitle: "טופ 10 רבי המכר: מה כולם קונים עכשיו",
      bestSellersDescription: "ראה אילו מוצרים טרנדיים ולמה הם המועדפים על הלקוחות החודש.",
      
      // Common UI Elements
      readMore: "קרא עוד ←",
      ecomTeam: "צוות המסחר האלקטרוני",
      alexSmith: "אלכס סמית'",
      customerCare: "שירות לקוחות",
      minRead: "דקות קריאה",
      daysAgo: {
        "2": "לפני יומיים",
        "1": "לפני יום",
        "3": "לפני 3 ימים"
      },
      
      // Product Comparison
      compareProducts: "השווה מוצרים פופולריים",
      compareDescription: "ראה איך המוצרים הנמכרים ביותר שלנו מתערבבים כדי לעזור לך לבחור את הנכון לצרכים שלך.",
      product: "מוצר",
      price: "מחיר",
      features: "תכונות",
      rating: "דירוג",
      
      // Products in comparison table
      wirelessEarbuds: "אוזניות אלחוטיות",
      earbudsFeatures: "ביטול רעש, סוללה של 24 שעות, עמיד במים",
      smartWatch: "שעון חכם",
      watchFeatures: "קצב לב, GPS, התראות, עמיד בשחייה",
      blenderPro: "בלנדר פרו 900",
      blenderFeatures: "כוח 900W, 3 מהירויות, קל לניקוי",
      
      // Shopping Tips Section
      smartShoppingTips: "טיפי קנייה חכמה",
      shoppingTipsDescription: "השלט באומנות הקנייה החכמה עם אסטרטגיות ידידותיות לתקציב וטיפים מומחים",
      budgetTips: "טיפי תקציב",
      budgetDescription: "אסטרטגיות חיוניות לחיסכון בכסף שעוזרות לך לקבל את הערך המרבי מכל רכישה תוך שמירה על התקציב שלך.",
      smartTips: "טיפים חכמים",
      smartDescription: "עצות מומחים לקבלת החלטות רכישה מושכלות שמבטיחות איכות, ערך ושביעות רצון מבחירות הקנייה שלך.",
      
      // Quiz Section
      smartShopperQuiz: "חידון הקונה החכם",
      question: "שאלה",
      of: "מתוך",
      seeResults: "ראה תוצאות",
      next: "הבא ←",
      previous: "→ הקודם",
      quizResults: "תוצאות החידון",
      takeQuizAgain: "בצע חידון שוב",
      
      // Quiz Performance Messages
      quizExcellent: "מעולה! אתה מומחה קנייה חכמה!",
      quizGood: "עבודה טובה! אתה יודע איך לקנות בחכמה!",
      quizNotBad: "לא רע! המשך ללמוד טיפי קנייה חכמה!",
      quizKeepExploring: "המשך לחקור! קנייה חכמה חוסכת כסף וזמן!",
      
      // CTA Section
      ctaTitle: "אל תפספס הצעות בלעדיות!",
      ctaDescription: "הירשם לניוזלטר שלנו כדי לקבל את המבצעים העדכניים, טיפי קנייה ועדכוני מוצרים ישירות לתיבת הדואר שלך.",
      enterEmail: "הזן את המייל שלך",
      subscribeNow: "הירשם עכשיו",
      
      // Latest Deals Section
      latestDeals: "המבצעים וההצעות האחרונות",
      flashSale: "מבצק בזק: עד 50% הנחה",
      flashSaleDescription: "מהר! הנחות מוגבלות בזמן על אלקטרוניקה, אופנה ועוד. קנה את המועדפים עליך לפני שהם נגמרים.",
      endsIn: "מסתיים בעוד 12 שעות",
      shopNow: "← קנה עכשיו",
      bundleSave: "קנה וחסוך",
      bundleDescription: "קנה 2 או יותר מוצרים נבחרים וקבל הנחה נוספת של 20%! מושלם למתנות או למלאי!",
      onlineExclusive: "בלעדי באינטרנט",
      viewBundles: "← צפה בחבילות",
      freeShipping: "סוף שבוע משלוח חינם",
      freeShippingDescription: "תהנה ממשלוח חינם על כל ההזמנות בסוף השבוע בלבד. אין מינימום רכישה נדרש!",
      thisWeekend: "סוף השבוע הזה",
      learnMore: "← למד עוד"
    }
  };

  // E-commerce Blog Category Content
  const categoryContent = {
    newArrivals: {
      title: "New Arrivals",
      description: "Stay updated with the latest products in our store. Discover trending items and exclusive launches you won't want to miss!",
      benefits: [
        "Access to the newest products",
        "Exclusive early-bird offers",
        "Stay ahead of trends",
        "Limited edition collections"
      ],
      tips: "Check back often for new drops and sign up for notifications to never miss a launch!",
      articles: "20+ articles on new arrivals and product launches"
    },
    shoppingGuides: {
      title: "Shopping Guides",
      description: "Get expert tips on how to shop smart, find the best deals, and choose the right products for your needs.",
      benefits: [
        "Save money with smart shopping",
        "Find the perfect product",
        "Learn about product features",
        "Make informed decisions"
      ],
      tips: "Always compare products and read reviews before making a purchase.",
      articles: "30+ articles on shopping tips and buying guides"
    },
    bestSellers: {
      title: "Best Sellers",
      description: "Explore our most popular products loved by customers. See what’s trending and why shoppers can’t get enough!",
      benefits: [
        "Tried and tested by many",
        "Top-rated by customers",
        "Great value for money",
        "Frequently restocked"
      ],
      tips: "Check customer reviews to see real experiences before you buy.",
      articles: "15+ articles on best sellers and customer favorites"
    },
    deals: {
      title: "Deals & Discounts",
      description: "Don’t miss out on our latest deals, discounts, and special offers. Save big on your favorite products!",
      benefits: [
        "Exclusive savings",
        "Limited-time offers",
        "Bundle deals",
        "Seasonal sales"
      ],
      tips: "Subscribe to our newsletter for early access to sales and promo codes.",
      articles: "25+ articles on deals, discounts, and shopping events"
    },
    productCare: {
      title: "Product Care",
      description: "Learn how to take care of your purchases to ensure they last longer and perform better.",
      benefits: [
        "Extend product lifespan",
        "Keep items looking new",
        "Maximize value",
        "Reduce waste"
      ],
      tips: "Follow care instructions and use recommended cleaning products for best results.",
      articles: "10+ articles on product care and maintenance"
    },
    customerStories: {
      title: "Customer Stories",
      description: "Read real stories and reviews from our customers. See how our products make a difference in everyday life.",
      benefits: [
        "Authentic experiences",
        "Inspiration for your next purchase",
        "Community insights",
        "Tips from real users"
      ],
      tips: "Share your own story for a chance to be featured and win rewards!",
      articles: "18+ articles on customer experiences and testimonials"
    },
    howTo: {
      title: "How-To & Tutorials",
      description: "Step-by-step guides to help you get the most out of your purchases, from setup to advanced tips.",
      benefits: [
        "Easy product setup",
        "Unlock advanced features",
        "Troubleshooting help",
        "Boost your confidence as a user"
      ],
      tips: "Watch our video tutorials for visual step-by-step instructions.",
      articles: "22+ articles on how-to guides and tutorials"
    },
    trends: {
      title: "Trends & Inspiration",
      description: "Stay inspired with the latest trends in fashion, tech, home, and more. Find ideas for your next purchase!",
      benefits: [
        "Discover what’s hot",
        "Get inspired for your next buy",
        "See how to style or use products",
        "Expert trend forecasts"
      ],
      tips: "Follow us on social media for daily trend updates and inspiration.",
      articles: "28+ articles on trends and inspiration"
    },
    faqs: {
      title: "FAQs & Support",
      description: "Find answers to common questions about shopping, shipping, returns, and more.",
      benefits: [
        "Quick problem solving",
        "Hassle-free shopping",
        "Clear return policies",
        "24/7 support resources"
      ],
      tips: "Check our FAQ page before reaching out for faster solutions.",
      articles: "12+ articles on FAQs and customer support"
    },
    sustainability: {
      title: "Sustainability",
      description: "Learn about our commitment to sustainability and how you can shop more responsibly.",
      benefits: [
        "Eco-friendly product options",
        "Tips for greener shopping",
        "Company sustainability initiatives",
        "Reduce your carbon footprint"
      ],
      tips: "Look for our eco-labels and read our sustainability blog for more tips.",
      articles: "14+ articles on sustainability and green shopping"
    }
  };

  const getQuizQuestions = (langCode) => {
    const quizTranslations = {
      en: [
        {
          question: "What's the most important factor when choosing health products online?",
          options: ["Lowest price", "Customer reviews and ratings", "Brand popularity", "Colorful packaging"],
          correct: 1
        },
        {
          question: "Which category offers the best value for fitness beginners on our website?",
          options: ["Premium gym equipment", "Basic fitness accessories", "Professional supplements", "Luxury wellness products"],
          correct: 1
        },
        {
          question: "What should you check before buying electronics online?",
          options: ["Only the price", "Warranty and return policy", "Brand name only", "Product color"],
          correct: 1
        },
        {
          question: "How often should you replace your fitness accessories?",
          options: ["Every month", "When they show wear or damage", "Every year regardless", "Never"],
          correct: 1
        },
        {
          question: "What's the best way to find deals on our website?",
          options: ["Check daily", "Sign up for newsletters", "Only shop during holidays", "Buy the most expensive items"],
          correct: 1
        },
        {
          question: "Which product category typically has the longest lifespan?",
          options: ["Beauty products", "Electronics", "Fashion items", "Consumables"],
          correct: 1
        },
        {
          question: "What's the smartest approach to online shopping?",
          options: ["Buy everything at once", "Compare similar products", "Choose the first option", "Only buy branded items"],
          correct: 1
        },
        {
          question: "When is the best time to shop for seasonal items?",
          options: ["During peak season", "Off-season for better prices", "Only during sales", "Anytime"],
          correct: 1
        },
        {
          question: "What should you prioritize when building a home fitness setup?",
          options: ["Most expensive equipment", "Essential basics first", "Latest trends", "Brand matching"],
          correct: 1
        },
        {
          question: "How can you make the most of your shopping budget?",
          options: ["Buy luxury items only", "Use price comparison and reviews", "Shop impulsively", "Choose based on ads"],
          correct: 1
        }
      ],
      ar: [
        {
          question: "ما هو أهم عامل عند اختيار المنتجات الصحية عبر الإنترنت؟",
          options: ["أقل سعر", "مراجعات وتقييمات العملاء", "شعبية العلامة التجارية", "التغليف الملون"],
          correct: 1
        },
        {
          question: "أي فئة تقدم أفضل قيمة للمبتدئين في اللياقة البدنية على موقعنا؟",
          options: ["معدات الصالة الرياضية المتميزة", "إكسسوارات اللياقة الأساسية", "المكملات المهنية", "منتجات العافية الفاخرة"],
          correct: 1
        },
        {
          question: "ما الذي يجب عليك فحصه قبل شراء الإلكترونيات عبر الإنترنت؟",
          options: ["السعر فقط", "الضمان وسياسة الإرجاع", "اسم العلامة التجارية فقط", "لون المنتج"],
          correct: 1
        },
        {
          question: "كم مرة يجب استبدال إكسسوارات اللياقة البدنية؟",
          options: ["كل شهر", "عندما تظهر عليها علامات التآكل أو التلف", "كل عام بغض النظر", "أبداً"],
          correct: 1
        },
        {
          question: "ما أفضل طريقة للعثور على صفقات في موقعنا؟",
          options: ["تحقق يومياً", "اشترك في النشرات الإخبارية", "تسوق فقط خلال العطل", "اشتري أغلى العناصر"],
          correct: 1
        },
        {
          question: "أي فئة منتجات لها عادة أطول عمر؟",
          options: ["منتجات التجميل", "الإلكترونيات", "أغراض الموضة", "المواد الاستهلاكية"],
          correct: 1
        },
        {
          question: "ما هو النهج الأذكى للتسوق عبر الإنترنت؟",
          options: ["اشتري كل شيء مرة واحدة", "قارن المنتجات المشابهة", "اختر الخيار الأول", "اشتري العلامات التجارية فقط"],
          correct: 1
        },
        {
          question: "متى أفضل وقت للتسوق للعناصر الموسمية؟",
          options: ["خلال الموسم الذروة", "خارج الموسم للحصول على أسعار أفضل", "فقط خلال التخفيضات", "في أي وقت"],
          correct: 1
        },
        {
          question: "ما الذي يجب أن تعطيه الأولوية عند بناء إعداد اللياقة المنزلية؟",
          options: ["أغلى المعدات", "الأساسيات الضرورية أولاً", "أحدث الاتجاهات", "مطابقة العلامة التجارية"],
          correct: 1
        },
        {
          question: "كيف يمكنك الاستفادة القصوى من ميزانية التسوق الخاصة بك؟",
          options: ["اشتري العناصر الفاخرة فقط", "استخدم مقارنة الأسعار والمراجعات", "تسوق بشكل اندفاعي", "اختر بناءً على الإعلانات"],
          correct: 1
        }
      ],
      he: [
        {
          question: "מה הגורם החשוב ביותר בבחירת מוצרי בריאות באינטרנט?",
          options: ["המחיר הנמוך ביותר", "ביקורות ודירוגים של לקוחות", "פופולריות המותג", "אריזה צבעונית"],
          correct: 1
        },
        {
          question: "איזו קטגוריה מציעה את הערך הטוב ביותר למתחילים בכושר באתר שלנו?",
          options: ["ציוד כושר פרימיום", "אביזרי כושר בסיסיים", "תוספי מזון מקצועיים", "מוצרי רווחה יוקרתיים"],
          correct: 1
        },
        {
          question: "מה צריך לבדוק לפני קניית אלקטרוניקה באינטרנט?",
          options: ["רק את המחיר", "אחריות ומדיניות החזרה", "רק שם המותג", "צבע המוצר"],
          correct: 1
        },
        {
          question: "באיזו תדירות צריך להחליף אביזרי כושר?",
          options: ["כל חודש", "כשהם מראים בלאי או נזק", "כל שנה ללא קשר", "אף פעם"],
          correct: 1
        },
        {
          question: "מה הדרך הטובה ביותר למצוא מבצעים באתר שלנו?",
          options: ["בדוק יומי", "הירשם לניוזלטרים", "קנה רק בחגים", "קנה את הפריטים היקרים ביותר"],
          correct: 1
        },
        {
          question: "איזו קטגוריית מוצר יש לה בדרך כלל את חיי המדף הארוכים ביותר?",
          options: ["מוצרי יופי", "אלקטרוניקה", "פריטי אופנה", "מוצרים מתכלים"],
          correct: 1
        },
        {
          question: "מה הגישה החכמה ביותר לקנייה באינטרנט?",
          options: ["קנה הכל בבת אחת", "השווה מוצרים דומים", "בחר את האופציה הראשונה", "קנה רק מותגים"],
          correct: 1
        },
        {
          question: "מתי הזמן הטוב ביותר לקנות פריטים עונתיים?",
          options: ["בעונת השיא", "מחוץ לעונה למחירים טובים יותר", "רק במבצעים", "בכל זמן"],
          correct: 1
        },
        {
          question: "מה צריך לתעדף בבניית הקמת כושר בית?",
          options: ["הציוד היקר ביותר", "היסודות החיוניים קודם", "הטרנדים האחרונים", "התאמת מותג"],
          correct: 1
        },
        {
          question: "איך אפשר להפיק את המרב מתקציב הקנייה שלך?",
          options: ["קנה רק פריטי יוקרה", "השתמש בהשוואת מחירים וביקורות", "קנה בצורה אימפולסיבית", "בחר על בסיס פרסומות"],
          correct: 1
        }
      ]
    };
    return quizTranslations[langCode] || quizTranslations.en;
  };

  const quizQuestions = React.useMemo(() => getQuizQuestions(currentLangCode), [currentLangCode]);

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: answerIndex
    });
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const getAnswerColor = (questionIndex, optionIndex) => {
    if (selectedAnswers[questionIndex] === undefined) return '';
    
    if (optionIndex === quizQuestions[questionIndex].correct) {
      return 'bg-green-500 text-white';
    } else if (selectedAnswers[questionIndex] === optionIndex) {
      return 'bg-red-500 text-white';
    }
    return '';
  };

  const calculateScore = () => {
    let correct = 0;
    Object.keys(selectedAnswers).forEach(questionIndex => {
      if (selectedAnswers[questionIndex] === quizQuestions[questionIndex].correct) {
        correct++;
      }
    });
    return correct;
  };

  const getShoppingTips = (langCode) => {
    const tipsTranslations = {
      en: [
        {
          budgetTips: [
            "Set a budget before shopping and stick to it",
            "Compare prices across different stores and online platforms",
            "Look for seasonal sales and clearance items",
            "Use cashback apps and loyalty programs"
          ],
          smartTips: [
            "Read product reviews from verified customers before purchasing.",
            "Check return policies and warranty information.",
            "Consider the total cost of ownership, not just the initial price.",
            "Sign up for price alerts on items you want to buy later."
          ]
        },
        {
          budgetTips: [
            "Buy generic or store brands for basic items",
            "Shop during off-peak hours for better deals",
            "Use coupons and discount codes strategically",
            "Consider buying in bulk for frequently used items"
          ],
          smartTips: [
            "Check product dimensions and specifications carefully.",
            "Look for energy-efficient models to save on long-term costs.",
            "Research the brand's customer service reputation.",
            "Consider buying refurbished or open-box items for electronics."
          ]
        },
        {
          budgetTips: [
            "Track your spending to identify unnecessary purchases",
            "Wait 24-48 hours before making large purchases",
            "Subscribe to newsletters for exclusive deals and early access",
            "Use price comparison websites and browser extensions"
          ],
          smartTips: [
            "Read the fine print on promotions and sales.",
            "Check if the seller is authorized and legitimate.",
            "Look for free shipping options or minimum order thresholds.",
            "Consider the environmental impact and sustainability of your purchases."
          ]
        }
      ],
      ar: [
        {
          budgetTips: [
            "حدد ميزانية قبل التسوق والتزم بها",
            "قارن الأسعار عبر متاجر ومنصات مختلفة عبر الإنترنت",
            "ابحث عن مبيعات موسمية وعناصر التخليص",
            "استخدم تطبيقات استرداد النقود وبرامج الولاء"
          ],
          smartTips: [
            "اقرأ مراجعات المنتج من العملاء المتحققين قبل الشراء.",
            "تحقق من سياسات الإرجاع ومعلومات الضمان.",
            "اعتبر التكلفة الإجمالية للملكية، وليس فقط السعر الأولي.",
            "اشترك في تنبيهات الأسعار للعناصر التي تريد شراءها لاحقاً."
          ]
        },
        {
          budgetTips: [
            "اشتري العلامات التجارية العامة أو المتجر للعناصر الأساسية",
            "تسوق خلال الساعات خارج الذروة للحصول على صفقات أفضل",
            "استخدم القسائم ورموز الخصم بشكل استراتيجي",
            "فكر في الشراء بالجملة للعناصر المستخدمة بكثرة"
          ],
          smartTips: [
            "تحقق من أبعاد المنتج والمواصفات بعناية.",
            "ابحث عن النماذج الموفرة للطاقة لتوفير التكاليف طويلة المدى.",
            "ابحث عن سمعة خدمة العملاء للعلامة التجارية.",
            "فكر في شراء عناصر مجددة أو صندوق مفتوح للإلكترونيات."
          ]
        },
        {
          budgetTips: [
            "تتبع إنفاقك لتحديد المشتريات غير الضرورية",
            "انتظر 24-48 ساعة قبل إجراء مشتريات كبيرة",
            "اشترك في النشرات الإخبارية للصفقات الحصرية والوصول المبكر",
            "استخدم مواقع مقارنة الأسعار وامتدادات المتصفح"
          ],
          smartTips: [
            "اقرأ التفاصيل الدقيقة في العروض الترويجية والمبيعات.",
            "تحقق من أن البائع مخول وشرعي.",
            "ابحث عن خيارات الشحن المجاني أو حدود الطلب الأدنى.",
            "اعتبر التأثير البيئي واستدامة مشترياتك."
          ]
        }
      ],
      he: [
        {
          budgetTips: [
            "קבע תקציב לפני הקנייה והחזק בו",
            "השווה מחירים בחנויות ופלטפורמות מקוונות שונות",
            "חפש מבצעים עונתיים ופריטי סליקה",
            "השתמש באפליקציות קאשבק ותוכניות נאמנות"
          ],
          smartTips: [
            "קרא ביקורות מוצרים מלקוחות מאומתים לפני הרכישה.",
            "בדוק מדיניות החזרה ומידע אחריות.",
            "שקול את העלות הכוללת של הבעלות, לא רק את המחיר הראשוני.",
            "הירשם להתראות מחיר על פריטים שאתה רוצה לקנות מאוחר יותר."
          ]
        },
        {
          budgetTips: [
            "קנה מותגים גנריים או של חנות לפריטים בסיסיים",
            "קנה בשעות לא שיא למבצעים טובים יותר",
            "השתמש בקופונים וקודי הנחה באופן אסטרטגי",
            "שקול קנייה בכמויות גדולות לפריטים בשימוש תכוף"
          ],
          smartTips: [
            "בדוק ממדי מוצר ומפרטים בזהירות.",
            "חפש דגמים חסכוניים באנרגיה כדי לחסוך בעלויות לטווח ארוך.",
            "חקור את המוניטין של שירות הלקוחות של המותג.",
            "שקול קנייה של פריטים משופצים או קופסה פתוחה לאלקטרוניקה."
          ]
        },
        {
          budgetTips: [
            "עקוב אחר ההוצאות שלך כדי לזהות רכישות מיותרות",
            "המתן 24-48 שעות לפני ביצוע רכישות גדולות",
            "הירשם לניוזלטרים למבצעים בלעדיים וגישה מוקדמת",
            "השתמש באתרי השוואת מחירים ותוספי דפדפן"
          ],
          smartTips: [
            "קרא את הדפוס הקטן בקידום מכירות ומבצעים.",
            "בדוק אם המוכר מורשה ולגיטימי.",
            "חפש אפשרויות משלוח חינם או סף הזמנה מינימלי.",
            "שקול את ההשפעה הסביבתית והקיימות של הרכישות שלך."
          ]
        }
      ]
    };
    return tipsTranslations[langCode] || tipsTranslations.en;
  };

  const shoppingTips = React.useMemo(() => getShoppingTips(currentLangCode), [currentLangCode]);

  // Translation helper function
  const t = (key, fallback = '') => {
    const keys = key.split('.');
    let value = translations[currentLangCode] || translations.en;
    
    for (let i = 0; i < keys.length; i++) {
      if (value && typeof value === 'object' && keys[i] in value) {
        value = value[keys[i]];
      } else {
        return fallback || key;
      }
    }
    
    return value || fallback || key;
  };

  const handleTipNext = () => {
    if (currentMythFact < shoppingTips.length - 1) {
      setCurrentMythFact(currentMythFact + 1);
    }
  };

  const handleGoToFirst = () => {
    setCurrentMythFact(0);
  };

  const handleMythFactPrevious = () => {
    if (currentMythFact > 0) {
      setCurrentMythFact(currentMythFact - 1);
    }
  };

  return (
    <div 
      className={`min-h-screen ${isDarkMode ? 'bg-black' : 'bg-white'}`}
      style={{ direction: isRTL ? 'rtl' : 'ltr' }}
    >
      <Header />
      {/* Section 1 - Hero Section */}
      <section className={`w-full h-screen relative overflow-hidden ${isDarkMode ? 'bg-gray-900' : 'bg-[#E57373]/10'}`}>
        {/* Background Video */}
        <video 
          autoPlay 
          muted 
          loop 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={blogVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Content Overlay */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className={`text-4xl md:text-6xl font-bold mb-6 transition-all duration-1000 ease-out animate-fade-in-up ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>
            {t('heroTitle')}
          </h1>
          <p className={`text-xl md:text-2xl max-w-3xl mx-auto transition-all duration-1000 ease-out delay-300 animate-fade-in-up-delay-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('heroDescription')}
          </p>
        </div>
                 {/* Customer Testimonials Section */}
                 <div className="mt-20">
                   <h2 className={`text-3xl font-bold text-center mb-12 ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>{t('latestDeals')}</h2>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                     {/* Deal 1 */}
                     <div className={`rounded-xl shadow-lg bg-white p-8 flex flex-col items-center ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                       <img src="https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?auto=format&fit=crop&w=400&q=80" alt="Flash Sale" className="w-full h-32 object-cover rounded-lg mb-4" />
                       <h3 className="font-semibold text-[#E57373] mb-2">{t('flashSale')}</h3>
                       <p className="text-gray-600 text-center mb-2">{t('flashSaleDescription')}</p>
                       <span className="inline-block bg-[#E57373]/10 text-[#E57373] px-3 py-1 rounded-full text-xs font-medium mb-2">{t('endsIn')}</span>
                       <a href="#" className="text-[#E57373] font-medium mt-2">{t('shopNow')}</a>
                     </div>
                     {/* Deal 2 */}
                     <div className={`rounded-xl shadow-lg bg-white p-8 flex flex-col items-center ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                       <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" alt="Bundle Offer" className="w-full h-32 object-cover rounded-lg mb-4" />
                       <h3 className="font-semibold text-[#E57373] mb-2">{t('bundleSave')}</h3>
                       <p className="text-gray-600 text-center mb-2">{t('bundleDescription')}</p>
                       <span className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium mb-2">{t('onlineExclusive')}</span>
                       <a href="#" className="text-[#E57373] font-medium mt-2">{t('viewBundles')}</a>
                     </div>
                     {/* Deal 3 */}
                     <div className={`rounded-xl shadow-lg bg-white p-8 flex flex-col items-center ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                       <img src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80" alt="Free Shipping" className="w-full h-32 object-cover rounded-lg mb-4" />
                       <h3 className="font-semibold text-[#E57373] mb-2">{t('freeShipping')}</h3>
                       <p className="text-gray-600 text-center mb-2">{t('freeShippingDescription')}</p>
                       <span className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-medium mb-2">{t('thisWeekend')}</span>
                       <a href="#" className="text-[#E57373] font-medium mt-2">{t('learnMore')}</a>
                     </div>
                   </div>
                 </div>
      </section>
      

      {/* Section 2 - Featured Articles */}
      <section className={`w-full py-16 px-4 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-3xl font-bold text-center mb-12 transition-all duration-1000 ease-out animate-fade-in-up ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>
            {t('featuredArticles')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Featured Article Card 1 */}
            <div className={`rounded-xl shadow-lg overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'} hover:shadow-xl transition-shadow duration-300`}>
              <div className="h-48 overflow-hidden">
                <img 
                  src={morningWellness} 
                  alt="New Arrivals" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className={`text-xl font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                  {t('newArrivalsTitle')}
                </h3>
                <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('newArrivalsDescription')}
                </p>
                <div className="flex items-center mb-4">
                  <div className={`w-8 h-8 bg-[#E57373]/10 rounded-full flex items-center justify-center ${isRTL ? 'ml-3' : 'mr-3'}`}>
                    <span className="text-[#E57373] text-sm font-bold">E</span>
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{t('ecomTeam')}</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{t('daysAgo.2')} • 4 {t('minRead')}</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/article/new-arrivals')}
                  className="text-[#E57373] font-semibold hover:text-[#E57373]/80 transition-colors"
                >
                  {t('readMore')}
                </button>
              </div>
            </div>

            {/* Featured Article Card 2 */}
            <div className={`rounded-xl shadow-lg overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'} hover:shadow-xl transition-shadow duration-300`}>
              <div className="h-48 overflow-hidden">
                <img 
                  src={mindfulMeditation} 
                  alt="Shopping Guide" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className={`text-xl font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                  {t('shoppingGuideTitle')}
                </h3>
                <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('shoppingGuideDescription')}
                </p>
                <div className="flex items-center mb-4">
                  <div className={`w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center ${isRTL ? 'ml-3' : 'mr-3'}`}>
                    <span className="text-purple-600 text-sm font-bold">A</span>
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{t('alexSmith')}</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{t('daysAgo.1')} • 6 {t('minRead')}</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/article/shopping-guide')}
                  className="text-[#E57373] font-semibold hover:text-[#E57373]/80 transition-colors"
                >
                  {t('readMore')}
                </button>
              </div>
            </div>

            {/* Featured Article Card 3 */}
            <div className={`rounded-xl shadow-lg overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'} hover:shadow-xl transition-shadow duration-300`}>
              <div className="h-48 overflow-hidden">
                <img 
                  src={nutrition} 
                  alt="Best Sellers" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className={`text-xl font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                  {t('bestSellersTitle')}
                </h3>
                <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('bestSellersDescription')}
                </p>
                <div className="flex items-center mb-4">
                  <div className={`w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center ${isRTL ? 'ml-3' : 'mr-3'}`}>
                    <span className="text-orange-600 text-sm font-bold">C</span>
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{t('customerCare')}</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{t('daysAgo.3')} • 5 {t('minRead')}</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/article/best-sellers')}
                  className="text-[#E57373] font-semibold hover:text-[#E57373]/80 transition-colors"
                >
                  {t('readMore')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* Section 3 - Workout Comparison */}
      <section className={`w-full py-16 px-4 ${isDarkMode ? 'bg-[#E57373]' : 'bg-[#E57373]/10'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-3xl font-bold text-center mb-12 ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>{t('compareProducts')}</h2>
          <p className={`text-lg text-center mb-12 max-w-3xl mx-auto ${isDarkMode ? 'text-gray-200' : 'text-[#E57373]/80'}`}>{t('compareDescription')}</p>
          <div className="overflow-x-auto">
            <div className={`rounded-xl shadow-lg overflow-hidden ${isDarkMode ? 'bg-black' : 'bg-white'}`}> 
              <div className="min-w-full">
                {/* Table Header */}
                <div className={`grid grid-cols-4 gap-4 p-6 border-b-2 ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-[#E57373]/10 border-[#E57373]/20'}`}>
                  <div className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>{t('product')}</div>
                  <div className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>{t('price')}</div>
                  <div className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>{t('features')}</div>
                  <div className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>{t('rating')}</div>
                </div>
                {/* Table Rows */}
                <div className="divide-y divide-gray-200">
                  {/* Product 1 */}
                  <div className={`grid grid-cols-4 gap-4 p-6 hover:bg-[#E57373]/5 transition-colors ${isDarkMode ? 'hover:bg-gray-700' : ''}`}>
                    <div className="flex items-center">
                      <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{t('wirelessEarbuds')}</span>
                    </div>
                    <div className="flex items-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>$59</span>
                    </div>
                    <div className={`${isDarkMode ? 'text-white' : 'text-black'}`}>{t('earbudsFeatures')}</div>
                    <div className={`${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>★★★★☆</div>
                  </div>
                  {/* Product 2 */}
                  <div className={`grid grid-cols-4 gap-4 p-6 hover:bg-[#E57373]/5 transition-colors ${isDarkMode ? 'hover:bg-gray-700' : ''}`}>
                    <div className="flex items-center">
                      <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{t('smartWatch')}</span>
                    </div>
                    <div className="flex items-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>$129</span>
                    </div>
                    <div className={`${isDarkMode ? 'text-white' : 'text-black'}`}>{t('watchFeatures')}</div>
                    <div className={`${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>★★★★★</div>
                  </div>
                  {/* Product 3 */}
                  <div className={`grid grid-cols-4 gap-4 p-6 hover:bg-[#E57373]/5 transition-colors ${isDarkMode ? 'hover:bg-gray-700' : ''}`}>
                    <div className="flex items-center">
                      <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{t('blenderPro')}</span>
                    </div>
                    <div className="flex items-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>$89</span>
                    </div>
                    <div className={`${isDarkMode ? 'text-white' : 'text-black'}`}>{t('blenderFeatures')}</div>
                    <div className={`${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>★★★★☆</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

             {/* Section 4 - Categories */}
             <section className={`w-full py-16 px-4 ${isDarkMode ? 'bg-black' : 'bg-[#E57373]/10'}`}>
             </section>
        
        {/* Section 5 - Shopping Tips - Two Column Layout */}
        <section className={`w-full text-justify py-20 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
          {/* Section Header */}
          <div className="text-center mb-16 px-4 max-w-7xl mx-auto">
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>
              {t('smartShoppingTips')}
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('shoppingTipsDescription')}
            </p>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[600px]">
              {/* Left Column: Budget Tips */}
              <div className="bg-gradient-to-b from-[#E57373] to-[#E57373]/80 p-12 flex flex-col justify-center">
                <h3 className="text-4xl font-bold text-white mb-6">{t('budgetTips')}</h3>
                <p className="text-white text-lg mb-8 leading-relaxed">
                  {t('budgetDescription')}
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-white rounded-full mt-2 mr-4 flex-shrink-0"></div>
                    <p className="text-white text-base">{shoppingTips[currentMythFact].budgetTips[currentSentenceIndex]}</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-white rounded-full mt-2 mr-4 flex-shrink-0"></div>
                    <p className="text-white text-base">{shoppingTips[currentMythFact].budgetTips[(currentSentenceIndex + 1) % shoppingTips[currentMythFact].budgetTips.length]}</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-white rounded-full mt-2 mr-4 flex-shrink-0"></div>
                    <p className="text-white text-base">{shoppingTips[currentMythFact].budgetTips[(currentSentenceIndex + 2) % shoppingTips[currentMythFact].budgetTips.length]}</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-white rounded-full mt-2 mr-4 flex-shrink-0"></div>
                    <p className="text-white text-base">{shoppingTips[currentMythFact].budgetTips[(currentSentenceIndex + 3) % shoppingTips[currentMythFact].budgetTips.length]}</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Smart Tips */}
              <div className="bg-white p-12 flex flex-col justify-center">
                <h3 className="text-4xl font-bold text-[#E57373] mb-6">{t('smartTips')}</h3>
                <p className="text-[#E57373] text-lg mb-8 leading-relaxed">
                  {t('smartDescription')}
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-[#E57373] rounded-full mt-2 mr-4 flex-shrink-0"></div>
                    <p className="text-[#E57373] text-base">{shoppingTips[currentMythFact].smartTips[currentSentenceIndex]}</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-[#E57373] rounded-full mt-2 mr-4 flex-shrink-0"></div>
                    <p className="text-[#E57373] text-base">{shoppingTips[currentMythFact].smartTips[(currentSentenceIndex + 1) % shoppingTips[currentMythFact].smartTips.length]}</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-[#E57373] rounded-full mt-2 mr-4 flex-shrink-0"></div>
                    <p className="text-[#E57373] text-base">{shoppingTips[currentMythFact].smartTips[(currentSentenceIndex + 2) % shoppingTips[currentMythFact].smartTips.length]}</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-[#E57373] rounded-full mt-2 mr-4 flex-shrink-0"></div>
                    <p className="text-[#E57373] text-base">{shoppingTips[currentMythFact].smartTips[(currentSentenceIndex + 3) % shoppingTips[currentMythFact].smartTips.length]}</p>
                  </div>
                </div>
              </div>
            </div>
        </section>


      {/* Section 6 - Smart Shopper Quiz */}
      <section className={`w-full py-16 px-4 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-3xl font-bold text-center mb-12 ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>
            {t('smartShopperQuiz')}
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Left Side - Quiz Image */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-full max-w-xl h-full">
                <img 
                  src={quizImage} 
                  alt="Wellness Quiz" 
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>

            {/* Right Side - Quiz Content */}
            <div className="flex flex-col justify-center">
              {!showResults ? (
                <div className={`rounded-xl shadow-lg p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-2">
                      <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {t('question')} {currentQuestion + 1} {t('of')} {quizQuestions.length}
                      </span>
                      <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}%
                      </span>
                    </div>
                    <div className={`w-full h-2 rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div 
                        className="h-2 bg-[#E57373] rounded-full transition-all duration-300"
                        style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Question */}
                  <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                    {quizQuestions[currentQuestion].question}
                  </h3>

                  {/* Options */}
                  <div className="space-y-4 mb-8">
                    {quizQuestions[currentQuestion].options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(index)}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                          selectedAnswers[currentQuestion] === index
                            ? 'border-[#E57373] bg-[#E57373]/10'
                            : `${isDarkMode ? 'border-gray-600 hover:border-gray-500' : 'border-gray-200 hover:border-gray-300'}`
                        } ${getAnswerColor(currentQuestion, index)}`}
                        disabled={selectedAnswers[currentQuestion] !== undefined}
                      >
                        <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                          {String.fromCharCode(65 + index)}. {option}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex justify-between items-center">
                    <button
                      onClick={handlePrevious}
                      disabled={currentQuestion === 0}
                      className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                        currentQuestion === 0
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-[#E57373] text-white hover:bg-[#E57373]/90'
                      }`}
                    >
                      {t('previous')}
                    </button>
                    <button
                      onClick={handleNext}
                      className="px-6 py-3 bg-[#E57373] text-white rounded-lg font-semibold hover:bg-[#E57373]/90 transition-colors"
                    >
                      {currentQuestion === quizQuestions.length - 1 ? t('seeResults') : t('next')}
                    </button>
                  </div>
                </div>
              ) : (
                /* Results Section */
                <div className={`rounded-xl shadow-lg p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                  <h3 className={`text-2xl font-bold text-center mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                    {t('quizResults')}
                  </h3>
                  
                  <div className="text-center mb-8">
                    <div className={`text-6xl font-bold mb-4 ${isDarkMode ? 'text-[#E57373]' : 'text-[#E57373]'}`}>
                      {calculateScore()}/{quizQuestions.length}
                    </div>
                    <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {calculateScore() >= 8 ? t('quizExcellent') :
                       calculateScore() >= 6 ? t('quizGood') :
                       calculateScore() >= 4 ? t('quizNotBad') :
                       t('quizKeepExploring')}
                    </p>
                  </div>

                  <div className="text-center">
                    <button
                      onClick={() => {
                        setCurrentQuestion(0);
                        setSelectedAnswers({});
                        setShowResults(false);
                      }}
                      className="px-6 py-3 bg-[#E57373] text-white rounded-lg font-semibold hover:bg-[#E57373]/90 transition-colors"
                    >
                      {t('takeQuizAgain')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className={`w-full py-16 px-4 ${isDarkMode ? 'bg-[#E57373]' : 'bg-[#E57373]/20'}`}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className={`text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>{t('ctaTitle')}</h2>
          <p className={`text-lg mb-8 ${isDarkMode ? 'text-gray-200' : 'text-[#E57373]'}`}>{t('ctaDescription')}</p>
          <form className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <input
              type="email"
              placeholder={t('enterEmail')}
              className="px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#E57373] w-full sm:w-auto"
              required
            />
            <button
              type="submit"
              className={`px-8 py-3 rounded-lg font-semibold transition-colors ${isDarkMode ? 'bg-[#E57373] text-white hover:bg-[#E57373]/90' : 'bg-[#E57373] text-white hover:bg-[#E57373]/80'}`}
            >
              {t('subscribeNow')}
            </button>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Blog;



