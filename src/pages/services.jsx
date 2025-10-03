import React, { useState, useEffect } from "react";
import howitworks from '../assets/howitworks1.mov';
import assistantImg from '../assets/assistant.png';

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

// Translation objects for services page
const translations = {
  en: {
    // Hero section
    heroTitle: "Discover Our Products",
    heroSubtitle: "Shop a wide range of quality products, enjoy exclusive deals, and experience fast, secure delivery—all in one place.",
    exploreProducts: "Explore Products",
    getStarted: "Get Started",
    
    // Shopping Assistant section
    assistantTitle: "Your Personal Shopping Assistant",
    assistantSubtitle: "Not sure what to buy? Our smart assistant recommends products tailored just for you — based on your style, preferences, and browsing history.",
    styleQuestion: "What is your preferred style?",
    styleOptions: ["Modern", "Classic", "Trendy", "Minimal"],
    budgetQuestion: "What is your budget range?",
    budgetOptions: ["Under $50", "$50-$200", "$200-$500", "No Limit"],
    needQuestion: "What are you shopping for today?",
    needOptions: ["Electronics", "Fashion", "Beauty", "Furniture", "Sports", "Books"],
    showRecommendations: "Show My Recommendations",
    personalizedPicks: "Your Personalized Picks",
    startOver: "Start Over",
    
    // Products section
    productsTitle: "Our Products",
    productsSubtitle: "Browse our top categories and discover something for everyone.",
    electronics: "Electronics",
    electronicsDesc: "Latest gadgets, smartphones, laptops, and more.",
    fashion: "Fashion", 
    fashionDesc: "Trendy clothing, shoes, and accessories for all.",
    beauty: "Beauty",
    beautyDesc: "Cosmetics, skincare, and personal care essentials.",
    furniture: "Furniture",
    furnitureDesc: "Modern and classic furniture for every space.",
    sport: "Sport",
    sportDesc: "Sportswear, equipment, and accessories.",
    books: "Books",
    booksDesc: "Bestsellers, classics, and educational books.",
    viewMore: "View More",
    
    // Why Choose Us section
    whyChooseTitle: "Why Choose Us",
    whyChooseSubtitle: "Discover what sets us apart and why our clients trust us for their health and wellness journey.",
    wideSelection: "Wide Product Selection",
    wideSelectionDesc: "Shop from a huge variety of categories including electronics, fashion, beauty, furniture, sports, and books—all in one place.",
    bestPrices: "Best Prices & Deals",
    bestPricesDesc: "Enjoy competitive pricing, exclusive discounts, and regular sales to get the best value for your money.",
    fastDelivery: "Fast & Secure Delivery", 
    fastDeliveryDesc: "Experience quick, reliable shipping and secure packaging, ensuring your orders arrive safely and on time.",
    trustedCustomers: "Trusted by Thousands",
    trustedCustomersDesc: "Join a growing community of happy customers who love our quality products and excellent customer service.",
    
    // CTA section
    ctaTitle: "Ready to Shop Amazing Deals?",
    ctaSubtitle: "Discover exclusive offers, top brands, and fast delivery on thousands of products. Start your seamless shopping experience now!",
    browseProducts: "Browse Products",
    contactSupport: "Contact Support"
  },
  ar: {
    // Hero section
    heroTitle: "اكتشف منتجاتنا",
    heroSubtitle: "تسوق مجموعة واسعة من المنتجات عالية الجودة، واستمتع بالعروض الحصرية، وجرب التسليم السريع والآمن - كل ذلك في مكان واحد.",
    exploreProducts: "استكشف المنتجات",
    getStarted: "ابدأ الآن",
    
    // Shopping Assistant section
    assistantTitle: "مساعد التسوق الشخصي",
    assistantSubtitle: "غير متأكد مما تريد شراءه؟ يوصي مساعدنا الذكي بمنتجات مصممة خصيصاً لك - بناءً على أسلوبك وتفضيلاتك وتاريخ تصفحك.",
    styleQuestion: "ما هو أسلوبك المفضل؟",
    styleOptions: ["عصري", "كلاسيكي", "عصري", "بسيط"],
    budgetQuestion: "ما هو نطاق ميزانيتك؟",
    budgetOptions: ["أقل من 50 دولار", "50-200 دولار", "200-500 دولار", "بلا حدود"],
    needQuestion: "ماذا تتسوق اليوم؟",
    needOptions: ["الإلكترونيات", "الموضة", "الجمال", "الأثاث", "الرياضة", "الكتب"],
    showRecommendations: "اعرض توصياتي",
    personalizedPicks: "اختياراتك الشخصية",
    startOver: "ابدأ من جديد",
    
    // Products section
    productsTitle: "منتجاتنا",
    productsSubtitle: "تصفح أهم فئاتنا واكتشف شيئًا للجميع.",
    electronics: "الإلكترونيات",
    electronicsDesc: "أحدث الأدوات والهواتف الذكية وأجهزة الكمبيوتر المحمولة والمزيد.",
    fashion: "الموضة",
    fashionDesc: "ملابس عصرية وأحذية وإكسسوارات للجميع.",
    beauty: "الجمال", 
    beautyDesc: "مستحضرات التجميل ومنتجات العناية بالبشرة وأساسيات العناية الشخصية.",
    furniture: "الأثاث",
    furnitureDesc: "أثاث عصري وكلاسيكي لكل مساحة.",
    sport: "الرياضة",
    sportDesc: "الملابس الرياضية والمعدات والإكسسوارات.",
    books: "الكتب",
    booksDesc: "الكتب الأكثر مبيعاً والكلاسيكية والتعليمية.",
    viewMore: "عرض المزيد",
    
    // Why Choose Us section
    whyChooseTitle: "لماذا تختارنا",
    whyChooseSubtitle: "اكتشف ما يميزنا ولماذا يثق عملاؤنا بنا في رحلة الصحة والعافية.",
    wideSelection: "مجموعة واسعة من المنتجات",
    wideSelectionDesc: "تسوق من مجموعة ضخمة من الفئات بما في ذلك الإلكترونيات والموضة والجمال والأثاث والرياضة والكتب - كل ذلك في مكان واحد.",
    bestPrices: "أفضل الأسعار والعروض",
    bestPricesDesc: "استمتع بأسعار تنافسية وخصومات حصرية ومبيعات منتظمة للحصول على أفضل قيمة لأموالك.",
    fastDelivery: "التسليم السريع والآمن",
    fastDeliveryDesc: "جرب الشحن السريع والموثوق والتعبئة الآمنة، مما يضمن وصول طلباتك بأمان وفي الوقت المحدد.",
    trustedCustomers: "موثوق به من قبل الآلاف",
    trustedCustomersDesc: "انضم إلى مجتمع متنامٍ من العملاء السعداء الذين يحبون منتجاتنا عالية الجودة وخدمة العملاء الممتازة.",
    
    // CTA section
    ctaTitle: "مستعد لتسوق عروض مذهلة؟",
    ctaSubtitle: "اكتشف العروض الحصرية والعلامات التجارية الرائدة والتسليم السريع على آلاف المنتجات. ابدأ تجربة التسوق السلسة الآن!",
    browseProducts: "تصفح المنتجات",
    contactSupport: "اتصل بالدعم"
  },
  he: {
    // Hero section
    heroTitle: "גלו את המוצרים שלנו",
    heroSubtitle: "קנו מגוון רחב של מוצרים איכותיים, תיהנו ממבצעים בלעדיים, וחוו משלוח מהיר ובטוח - הכל במקום אחד.",
    exploreProducts: "חקור מוצרים",
    getStarted: "התחל עכשיו",
    
    // Shopping Assistant section
    assistantTitle: "עוזר הקנייה האישי שלך",
    assistantSubtitle: "לא בטוח מה לקנות? העוזר החכם שלנו ממליץ על מוצרים המותאמים בדיוק בשבילך - על בסיס הסגנון, ההעדפות והיסטוריית הגלישה שלך.",
    styleQuestion: "מהו הסגנון המועדף עליך?",
    styleOptions: ["מודרני", "קלאסי", "אופנתי", "מינימלי"],
    budgetQuestion: "מהו טווח התקציב שלך?",
    budgetOptions: ["מתחת ל-50$", "50$-200$", "200$-500$", "ללא הגבלה"],
    needQuestion: "מה אתה קונה היום?",
    needOptions: ["אלקטרוניקה", "אופנה", "יופי", "רהיטים", "ספורט", "ספרים"],
    showRecommendations: "הראה את ההמלצות שלי",
    personalizedPicks: "הבחירות האישיות שלך",
    startOver: "התחל מחדש",
    
    // Products section
    productsTitle: "המוצרים שלנו",
    productsSubtitle: "עיינו בקטגוריות המובילות שלנו וגלו משהו לכולם.",
    electronics: "אלקטרוניקה",
    electronicsDesc: "הגאדג'טים החדישים ביותר, סמארטפונים, מחשבים ניידים ועוד.",
    fashion: "אופנה",
    fashionDesc: "בגדים אופנתיים, נעליים ואביזרים לכולם.",
    beauty: "יופי",
    beautyDesc: "קוסמטיקה, טיפוח וחיוניות טיפוח אישי.",
    furniture: "רהיטים",
    furnitureDesc: "רהיטים מודרניים וקלאסיים לכל חלל.",
    sport: "ספורט",
    sportDesc: "ביגוד ספורט, ציוד ואביזרים.",
    books: "ספרים",
    booksDesc: "רבי מכר, קלאסיקות וספרים חינוכיים.",
    viewMore: "צפה עוד",
    
    // Why Choose Us section
    whyChooseTitle: "למה לבחור בנו",
    whyChooseSubtitle: "גלו מה מבדיל אותנו ולמה הלקוחות שלנו סומכים עלינו במסע הבריאות והרווחה שלהם.",
    wideSelection: "מבחר מוצרים רחב",
    wideSelectionDesc: "קנו ממגוון עצום של קטגוריות כולל אלקטרוניקה, אופנה, יופי, רהיטים, ספורט וספרים - הכל במקום אחד.",
    bestPrices: "המחירים והמבצעים הטובים ביותר",
    bestPricesDesc: "תיהנו מתמחור תחרותי, הנחות בלעדיות ומבצעים קבועים כדי לקבל את הערך הטוב ביותר עבור הכסף שלכם.",
    fastDelivery: "משלוח מהיר ובטוח",
    fastDeliveryDesc: "חוו משלוח מהיר ואמין ואריזה בטוחה, המבטיחים שההזמנות שלכם יגיעו בבטחה ובזמן.",
    trustedCustomers: "מהימן על ידי אלפים",
    trustedCustomersDesc: "הצטרפו לקהילה הגדלה של לקוחות מרוצים שאוהבים את המוצרים האיכותיים ושירות הלקוחות המעולה שלנו.",
    
    // CTA section
    ctaTitle: "מוכנים לקנות מבצעים מדהימים?",
    ctaSubtitle: "גלו הצעות בלעדיות, מותגים מובילים ומשלוח מהיר על אלפי מוצרים. התחילו את חוויית הקנייה החלקה שלכם עכשיו!",
    browseProducts: "עיין במוצרים",
    contactSupport: "צור קשר עם תמיכה"
  }
};
function ShoppingAssistantSection({ isDarkMode, t, isRTL }) {
  const questions = [
    {
      id: 'style',
      question: t('styleQuestion'),
      options: t('styleOptions')
    },
    {
      id: 'budget',
      question: t('budgetQuestion'),
      options: t('budgetOptions')
    },
    {
      id: 'need',
      question: t('needQuestion'),
      options: t('needOptions')
    }
  ];

  const [answers, setAnswers] = useState({});
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Mocked product suggestions based on answers
  const getSuggestions = () => {
    if (!answers.need) return [];
    // Simple mock: suggest a product from the chosen category
    const suggestions = {
      Electronics: ['Wireless Earbuds', 'Smartphone', 'Bluetooth Speaker'],
      Fashion: ['Summer Dress', 'Sneakers', 'Denim Jacket'],
      Beauty: ['Skincare Set', 'Perfume', 'Lipstick'],
      Furniture: ['Modern Sofa', 'Study Desk', 'Accent Chair'],
  Sports: ['Smart Watch', 'Running Shoes', 'Dumbbell Set'],
      Books: ['Bestseller Novel', 'Cookbook', 'Self-Help Guide']
    };
    return suggestions[answers.need] || [];
  };

  const handleOptionSelect = (qid, option) => {
    setAnswers(prev => ({ ...prev, [qid]: option }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(true);
  };

  return (
    <section className={`w-full py-20 px-4 transition-colors duration-300 ${isDarkMode ? 'bg-[#23272f]' : 'bg-[#fff7f7]'}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: Content */}
        <div className={isRTL ? 'text-right' : 'text-left'}>
          <div className="mb-12">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isRTL ? 'text-right' : 'text-left'}`} style={{color: '#E57373'}}>
              {t('assistantTitle')}
            </h2>
            <p className={`text-xl max-w-2xl ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} ${isRTL ? 'text-right' : 'text-left'}`}>{t('assistantSubtitle')}</p>
          </div>
          {!showSuggestions ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              {questions.map(q => (
                <div key={q.id}>
                  <div className={`text-lg font-semibold mb-4 ${isRTL ? 'text-right' : 'text-left'}`} style={{color: isDarkMode ? '#fff' : '#222'}}>{q.question}</div>
                  <div className={`flex flex-wrap gap-4 ${isRTL ? 'justify-end' : 'justify-start'}`}>
                    {q.options.map(opt => (
                      <button
                        type="button"
                        key={opt}
                        className={`px-5 py-2 rounded-full border-2 font-medium transition-all duration-200 ${answers[q.id] === opt ? 'bg-[#E57373] text-white border-[#E57373]' : 'bg-white text-[#E57373] border-[#E57373] hover:bg-[#E57373] hover:text-white'}`}
                        onClick={() => handleOptionSelect(q.id, opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <div className={`pt-4 ${isRTL ? 'text-right' : 'text-center'}`}>
                <button
                  type="submit"
                  className="bg-[#E57373] text-white font-semibold px-8 py-3 rounded-xl shadow hover:bg-[#d45d5d] transition-all duration-300"
                  disabled={Object.keys(answers).length < questions.length}
                >
                  {t('showRecommendations')}
                </button>
              </div>
            </form>
          ) : (
            <div className={isRTL ? 'text-right' : 'text-center'}>
              <h3 className={`text-2xl font-bold mb-6 ${isRTL ? 'text-right' : 'text-center'}`} style={{color: '#E57373'}}>{t('personalizedPicks')}</h3>
              <ul className={`list-disc list-inside flex flex-col gap-4 mb-8 ${isRTL ? 'items-end' : 'items-center'}`}>
                {getSuggestions().map((prod, idx) => (
                  <li key={prod} className="bg-white border border-[#E57373] rounded-xl px-6 py-4 text-[#E57373] font-semibold shadow w-fit">
                    {prod}
                  </li>
                ))}
              </ul>
              <button
                className="bg-[#E57373] text-white font-semibold px-8 py-3 rounded-xl shadow hover:bg-[#d45d5d] transition-all duration-300"
                onClick={() => { setShowSuggestions(false); setAnswers({}); }}
              >
                {t('startOver')}
              </button>
            </div>
          )}
        </div>
        {/* Right: Image */}
        <div className="flex justify-center items-center">
          <img src={assistance} alt="AI Assistant" className="w-[400px] h-[400px] object-contain rounded-2xl shadow-2xl border-2 border-[#E57373] bg-white" />
        </div>
      </div>
    </section>
  );
}
// ...existing code...
import { useNavigate } from "react-router-dom";
import Header from "../Header";
import Footer from "../footer";
import { useScrollToTop } from "../hooks/useScrollToTop";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import servicesVideo from "../assets/services.mp4";
 import furniture from '../assets/furniture.jpg'; 
import fashion from '../assets/fashion.webp';
import beauty from '../assets/beauty.jpg';
import sport from '../assets/sports.jpg';
import assistance from '../assets/assistant.png';

function ServicesHero({ t, isRTL }) {
  const { elementRef, isVisible } = useScrollAnimation(0.1, 0);
  const navigate = useNavigate();

  const scrollToServices = () => {
    const servicesSection = document.getElementById('our-services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateToContact = () => {
    navigate('/contact');
  };

  return (
    <section ref={elementRef} className="w-full h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Video */}
      <video 
        autoPlay 
        muted 
        loop 
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={servicesVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      <div className={`max-w-7xl mx-auto relative z-10 ${isRTL ? 'text-right' : 'text-center'}`}>
        <h1 className={`text-5xl md:text-7xl font-bold mb-6 leading-tight text-white transition-all duration-1000 ease-out ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          {t('heroTitle')}
        </h1>
        <p className={`text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-8 transition-all duration-1000 ease-out delay-300 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          {t('heroSubtitle')}
        </p>
        <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 ease-out delay-500 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        } ${isRTL ? 'justify-end' : 'justify-center'}`}>
          <button 
            onClick={scrollToServices}
            className="bg-white text-[#E57373] font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            {t('exploreProducts')}
          </button>
          <button 
            onClick={navigateToContact}
            className="bg-transparent text-white font-semibold px-8 py-4 rounded-xl border-2 border-white hover:bg-white hover:text-[#E57373] transition-all duration-300">
            {t('getStarted')}
          </button>
        </div>
      </div>
    </section>
  );
}

// Our Products Section (E-commerce)
function OurProducts({ isDarkMode, t, isRTL }) {
  const { elementRef, isVisible } = useScrollAnimation(0.3, 200);
  // Example images, replace with your own assets if available
  const products = [
    {
      title: t('electronics'),
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
      description: t('electronicsDesc')
    },
    {
      title: t('fashion'),
      image: fashion,
      description: t('fashionDesc')
    },
    {
      title: t('beauty'),
      image:  beauty,
      description: t('beautyDesc')
    },
    {
      title: t('furniture'),
      image: furniture,
      description: t('furnitureDesc')
    },
    {
      title: t('sport'),
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=80',
      description: t('sportDesc')
    },
    {
      title: t('books'),
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80',
      description: t('booksDesc')
    },
  ];

  return (
    <section ref={elementRef} id="our-products" className={`w-full py-20 px-4 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}> 
      <div className="max-w-7xl mx-auto">
        <div className={`mb-10 ${isRTL ? 'text-right' : 'text-center'}`}>
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>{t('productsTitle')}</h2>
          <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{t('productsSubtitle')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product, idx) => {
            // Border radius for top-left and bottom-right corners for all cards
            let borderRadius = '24px 0 0 24px'; // top-left and bottom-right
            return (
              <div
                key={idx}
                className="relative overflow-hidden shadow-lg group h-72 flex-1 flex flex-col justify-end p-0 m-0 border-none"
                style={{
                  background: `url('${product.image}') center/cover no-repeat`,
                  margin: 0,
                  padding: 0,
                  borderRadius: '30px 0 24px 0',
                }}
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition duration-300"></div>
                <div className={`relative z-10 p-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <h3 className="text-2xl font-bold text-white mb-2">{product.title}</h3>
                  <p className="text-white text-base mb-4">{product.description}</p>
                  <button className="bg-white text-[#E57373] font-semibold px-5 py-2 rounded-lg shadow hover:bg-[#E57373] hover:text-white transition">{t('viewMore')}</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServicesPage() {
  const [isDarkMode, setIsDarkMode] = React.useState(false);
  useScrollToTop();
  React.useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(darkMode);
  }, []);
  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Header />
      <ServicesHero />
      <OurProducts isDarkMode={isDarkMode} />
      <Footer />
    </div>
  );
}


// Legacy section refactored into a function to avoid orphaned JSX
function LegacyServicesSection({ currentSection, setCurrentSection, section1, section2 }) {
  return (
    <>
      <button 
        onClick={() => setCurrentSection(1)}
        className={`absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${currentSection === 1 ? 'opacity-50 cursor-not-allowed' : 'opacity-100 hover:scale-110'}`}
        disabled={currentSection === 1}
      >
        <svg className="w-6 h-6 text-[#26A0A2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </button>

      <div className={`grid grid-cols-3 text-justify gap-0 transition-opacity duration-1000 ${currentSection === 0 ? 'opacity-100' : 'opacity-0 absolute inset-0'}`}>
        {section1.map((service, index) => (
          <div key={index} className="relative">
            {service.type === "image" ? (
              <div className="w-full h-64 bg-gray-200 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="bg-[#26A0A2] p-8 h-64 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={`grid grid-cols-3 gap-0 text-justify transition-opacity duration-1000 ${currentSection === 1 ? 'opacity-100' : 'opacity-0 absolute inset-0'}`}>
        {section2.map((service, index) => (
          <div key={index} className="relative">
            {service.type === "image" ? (
              <div className="w-full h-64 bg-gray-200 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="bg-[#26A0A2] p-8 h-64 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Section Indicators */}
      <div className="flex justify-center mt-8 space-x-2">
        <div className={`w-3 h-3 rounded-full transition-colors duration-300 ${currentSection === 0 ? 'bg-[#26A0A2]' : 'bg-gray-300'}`}></div>
        <div className={`w-3 h-3 rounded-full transition-colors duration-300 ${currentSection === 1 ? 'bg-[#26A0A2]' : 'bg-gray-300'}`}></div>
      </div>
    </>
  );
}
function ProcessOverview({ isDarkMode }) {
  const steps = [
    {
      title: "Browse & Discover",
      description: "Explore thousands of products across categories."
    },
    {
      title: "Add to Cart",
      description: "Select your favorites and add them to your cart with one click."
    },
    {
      title: "Secure Checkout",
      description: "Fast & safe payments with multiple options."
    },
    {
      title: "Fast Delivery",
      description: "Get your order delivered quickly and track it in real-time."
    }
  ];
  return (
    <section className={`w-full py-20 px-4 transition-colors duration-300 ${isDarkMode ? 'bg-[#1a1a1a]' : 'bg-[#f8fafc]'}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: Cards */}
        <div>
          <div className="mb-16 text-center md:text-left">
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>How It Works</h2>
            <p className={`text-xl max-w-2xl mx-auto md:mx-0 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Step Simple Flow</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className={`rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 bg-white flex flex-col items-center p-8 mb-4 ${isDarkMode ? 'bg-[#23272f] text-white' : 'text-gray-900'}`}>
                <div className="text-5xl font-bold mb-4 text-[#E57373]">{idx + 1}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-base text-center">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
        {/* Right: Video */}
        <div className="flex justify-center items-center">
          <div className="w-[740px] h-[500px] rounded-2xl shadow-2xl border-2 border-[#E57373] overflow-hidden flex items-center justify-center bg-black">
                <video
                  autoPlay
                  loop
                  muted
                  className="w-full h-full object-cover rounded-2xl"
                >
                  <source src={howitworks} type="video/mp4" />
                   Your browser does not support the video tag.
                </video>
          </div>
        </div>
      </div>
    </section>
  );
}
function WhyChooseUs({ isDarkMode, t, isRTL }) {
  const reasons = [
    {
      title: t('wideSelection'),
      description: t('wideSelectionDesc')
    },
    {
      title: t('bestPrices'),
      description: t('bestPricesDesc')
    },
    {
      title: t('fastDelivery'),
      description: t('fastDeliveryDesc')
    },
    {
      title: t('trustedCustomers'),
      description: t('trustedCustomersDesc')
    }
  ];
  return (
    <section className={`w-full py-20 px-4 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <div className={`mb-16 ${isRTL ? 'text-right' : 'text-center'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#E57373' }}>{t('whyChooseTitle')}</h2>
          <p className={`text-xl max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{t('whyChooseSubtitle')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div key={index} className={`rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
              <div className={`p-6 ${isRTL ? 'text-right' : 'text-justify'}`}>
                <h3 className={`text-lg font-bold mb-3 ${isDarkMode ? 'text-[#26A0A2]' : 'text-[#E57373]'}`}>{reason.title}</h3>
                <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection({ isDarkMode, t, isRTL }) {
  const navigate = useNavigate();

  const navigateToContact = () => {
    navigate('/contact');
  };

  const scrollToServices = () => {
    const servicesSection = document.getElementById('our-services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={`w-full py-20 px-4 transition-colors duration-300 ${
      isDarkMode ? 'bg-black' : 'bg-white'
    }`}>
      <div className={`max-w-7xl mx-auto ${isRTL ? 'text-right' : 'text-center'}`}>
        <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
          isDarkMode ? 'text-white' : 'text-[#E57373]'
        }`}>
          {t('ctaTitle')}
        </h2>
        <p className={`text-xl max-w-3xl mx-auto mb-8 ${
          isDarkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {t('ctaSubtitle')}
        </p>
        <div className={`flex flex-col sm:flex-row gap-4 ${isRTL ? 'justify-end' : 'justify-center'}`}>
          <button 
            onClick={scrollToServices}
            className="bg-[#E57373] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#d45d5d] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            {t('browseProducts')}
          </button>
          <button 
            onClick={navigateToContact}
            className="bg-transparent text-[#E57373] font-semibold px-8 py-4 rounded-xl border-2 border-[#E57373] hover:bg-[#E57373] hover:text-white transition-all duration-300">
            {t('contactSupport')}
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  const [isDarkMode, setIsDarkMode] = React.useState(false);
  const [currentLangCode, setCurrentLangCode] = React.useState('en');
  const [isRTL, setIsRTL] = React.useState(false);

  // Scroll to top when component mounts
  useScrollToTop();

  // Translation function with dot notation support
  const t = (key) => {
    if (!translations || !currentLangCode) {
      return key;
    }
    
    // Handle nested object keys like 'testimonial1.name'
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

  // Dark mode functionality
  React.useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(darkMode);
  }, []);

  React.useEffect(() => {
    const handleDarkModeChange = (event) => {
      setIsDarkMode(event.detail);
    };
    
    window.addEventListener('darkModeChanged', handleDarkModeChange);
    
    return () => {
      window.removeEventListener('darkModeChanged', handleDarkModeChange);
    };
  }, []);

  // Language functionality
  React.useEffect(() => {
    // Load saved language preference
    const savedLangCode = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLangCode(savedLangCode);
    setIsRTL(savedLangCode === 'ar' || savedLangCode === 'he');
  }, []);

  React.useEffect(() => {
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

  const containerClasses = "min-h-screen transition-colors duration-300 " + 
    (isDarkMode ? 'bg-gray-900' : 'bg-white') + " " + 
    (isRTL ? 'rtl' : 'ltr');

  return (
    <div 
      className={containerClasses}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Header />
      <ServicesHero t={t} isRTL={isRTL} />
      <OurProducts isDarkMode={isDarkMode} t={t} isRTL={isRTL} />
      <WhyChooseUs isDarkMode={isDarkMode} t={t} isRTL={isRTL} />
      <ShoppingAssistantSection isDarkMode={isDarkMode} t={t} isRTL={isRTL} />
      <CTASection isDarkMode={isDarkMode} t={t} isRTL={isRTL} />
      <Footer />
    </div>
  );
} 