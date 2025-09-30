// import ctaBgImg from '../assets/homecta.png';
import ctaLeftImg from '../assets/fitserve.jpg';
import ctaRightImg from '../assets/lifecoach.jpg';
import comboBgImg from '../assets/Fitness Programs.jpg';
import nike1Img from '../assets/nikeshoes.jpg';
import nike2Img from '../assets/nikeshorts.webp';
import adidas1Img from '../assets/adidas1.jpg';
import adidas2Img from '../assets/adidas2.jpg';
import puma1Img from '../assets/puma1.jpg';
import puma2Img from '../assets/puma2.jpg';
import apple1Img from '../assets/apple1.jpg';
import apple2Img from '../assets/apple2.jpg';
import samsung1Img from '../assets/samsung1.jpg';
import samsung2Img from '../assets/samsung2.jpg';
import sony1Img from '../assets/sony1.jpg';
import sony2Img from '../assets/sony2.jpg';
import dell1Img from '../assets/dell1.jpg';
import dell2Img from '../assets/dell3.jpg';
import levis1Img from '../assets/levis1.jpg';
import levis2Img from '../assets/levis2.jpg';
import chair from '../assets/armchair.jpg';
import beauty from '../assets/beauty.jpg';

import React, { useEffect, useState, useRef } from 'react';
import droneImg from '../assets/why1.jpg'; // Technology
import headphonesImg from '../assets/tips.jpg'; // Audio
import phoneImg from '../assets/fitness.jpeg'; // Gear
import laptopImg from '../assets/whoweare.jpg'; // Computers
import AOS from 'aos';
import '../aos-custom.css';
import { Link, useNavigate } from "react-router-dom";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import Header from "../Header";
import AutoScrollCarousel from "./AutoScrollCarousel";
import Footer from "../footer";
import dis1Img from '../assets/dis1.jpg';
import dis2Img from '../assets/dis2.jpg';
import dis3Img from '../assets/dis3.jpg';
import dis4Img from '../assets/dis4.webp';

const Home2 = () => {
  // Language and RTL state
  const [currentLangCode, setCurrentLangCode] = useState('en');
  const [isRTL, setIsRTL] = useState(false);

  // Sample products for each brand
  const getBrandProducts = () => ({
    Nike: [
      { img: nike1Img, title: t('nikeAirMaxTitle'), desc: t('nikeAirMaxDesc'), price: 129.99, originalPrice: 159.99 },
      { img: nike2Img, title: t('nikeDriFitTitle'), desc: t('nikeDriFitDesc'), price: 34.99, originalPrice: 44.99 }
    ],
    Adidas: [
      { img: adidas1Img, title: t('adidasUltraboostTitle'), desc: t('adidasUltraboostDesc'), price: 179.99, originalPrice: 199.99 },
      { img: adidas2Img, title: t('adidasEssentialsTitle'), desc: t('adidasEssentialsDesc'), price: 24.99, originalPrice: 29.99 }
    ],
    Puma: [
      { img: puma1Img, title: t('pumaHoodieTitle'), desc: t('pumaHoodieDesc'), price: 54.99, originalPrice: 69.99 },
      { img: puma2Img, title: t('pumaCapTitle'), desc: t('pumaCapDesc'), price: 19.99, originalPrice: 24.99 }
    ],
    Apple: [
      { img: apple1Img, title: 'iPhone 15 Pro', desc: 'Latest Apple smartphone with titanium design.', price: 999.99, originalPrice: 1099.99 },
      { img: apple2Img, title: 'MacBook Pro M3', desc: 'Powerful laptop for creators and professionals.', price: 1599.99, originalPrice: 1799.99 }
    ],
    Samsung: [
      { img: samsung1Img, title: 'Galaxy S24 Ultra', desc: 'Flagship Android phone with S Pen and AI features.', price: 1199.99, originalPrice: 1299.99 },
      { img: samsung2Img, title: 'Galaxy Buds Pro 2', desc: 'Premium wireless earbuds with ANC.', price: 199.99, originalPrice: 229.99 }
    ],
    Sony: [
      { img: sony1Img, title: 'Sony WH-1000XM5', desc: 'Industry-leading noise cancelling headphones.', price: 349.99, originalPrice: 399.99 },
      { img: sony2Img, title: 'Sony Bravia X90L', desc: '65" 4K Ultra HD Smart TV with Google TV.', price: 1399.99, originalPrice: 1599.99 }
    ],
    Dell: [
      { img: dell1Img, title: 'Dell XPS 13 Plus', desc: 'Ultra-compact laptop with InfinityEdge display.', price: 1099.99, originalPrice: 1299.99 },
      { img: dell2Img, title: 'Dell UltraSharp U2723QE', desc: '27-inch 4K USB-C hub monitor for professionals.', price: 549.99, originalPrice: 649.99 }
    ],
    "Levi's": [
      { img: levis1Img, title: "Levi's 501 Original Jeans", desc: 'Iconic straight fit jeans with authentic details.', price: 79.99, originalPrice: 99.99 },
      { img: levis2Img, title: "Levi's Trucker Jacket", desc: 'Classic denim jacket with timeless style.', price: 89.99, originalPrice: 109.99 }
    ]
  });

  // Combo deals data
  const getCombos = () => [
    {
      id: 'tech-essentials',
      title: t('techEssentialsTitle'),
      desc: t('techEssentialsDesc'),
      price: 899.99,
      originalPrice: 1199.99,
      savings: 300,
      img: apple1Img
    },
    {
      id: 'fashion-starter',
      title: t('fashionStarterTitle'),
      desc: t('fashionStarterDesc'),
      price: 149.99,
      originalPrice: 214.99,
      savings: 65,
      img: levis1Img
    },
    {
      id: 'home-kitchen-bundle',
      title: t('homeComfortTitle'),
      desc: t('homeComfortDesc'),
      price: 199.99,
      originalPrice: 307.99,
      savings: 108,
      img: chair
    },
    {
      id: 'beauty-care-essentials',
      title: 'Beauty Care Essentials',
      desc: 'Skincare Set + Makeup Kit + Beauty Tools',
      price: 89.99,
      originalPrice: 149.99,
      savings: 60,
      img: beauty
    }
  ];

  const [selectedBrand, setSelectedBrand] = useState('Nike');
  const [initials, setInitials] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  
  // Cart functionality
  const [cart, setCart] = useState([]);
  const [showCartPopup, setShowCartPopup] = useState(false);
  const [addedProduct, setAddedProduct] = useState(null);
  
  const carouselRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    let currentUser = { firstName: '', lastName: '' };
    try {
      currentUser = JSON.parse(localStorage.getItem('currentUser')) || { firstName: '', lastName: '' };
    } catch (e) {}
    setInitials(
      `${currentUser.firstName?.[0] || ''}${currentUser.lastName?.[0] || ''}`.toUpperCase()
    );
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: false,
      mirror: true
    });
  }, []);

  // Add to cart function
  const addToCart = (product, brand) => {
    const productWithBrand = {
      ...product,
      brand: brand,
      id: `${brand}-${product.title}`,
      quantity: 1
    };
    
    // Check if product already exists in cart
    const existingProductIndex = cart.findIndex(item => item.id === productWithBrand.id);
    
    if (existingProductIndex > -1) {
      // Update quantity if product exists
      const updatedCart = [...cart];
      updatedCart[existingProductIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      // Add new product to cart
      setCart(prevCart => [...prevCart, productWithBrand]);
    }
    
    // Show popup notification
    setAddedProduct(productWithBrand);
    setShowCartPopup(true);
    
    // Hide popup after 3 seconds
    setTimeout(() => {
      setShowCartPopup(false);
      setAddedProduct(null);
    }, 3000);
  };

  // Add combo to cart function
  const addComboToCart = (combo) => {
    const comboProduct = {
      ...combo,
      brand: 'Combo Deal',
      quantity: 1
    };
    
    // Check if combo already exists in cart
    const existingComboIndex = cart.findIndex(item => item.id === combo.id);
    
    if (existingComboIndex > -1) {
      // Update quantity if combo exists
      const updatedCart = [...cart];
      updatedCart[existingComboIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      // Add new combo to cart
      setCart(prevCart => [...prevCart, comboProduct]);
    }
    
    // Show popup notification
    setAddedProduct(comboProduct);
    setShowCartPopup(true);
    
    // Hide popup after 3 seconds
    setTimeout(() => {
      setShowCartPopup(false);
      setAddedProduct(null);
    }, 3000);
  };

  // Translation objects
  const translations = {
    en: {
      // Hero section
      heroTitle: "Shop the Best",
      heroTitleHighlight: "E-Commerce",
      heroTitleEnd: "Experience",
      heroSubtitle: "Discover top brands, unbeatable deals, and seamless shopping across all categories",
      shopNow: "Shop Now",
      viewCollections: "View Collections",
      
      // Product Collections section
      productCollectionsTitle: "Our Product Collections",
      productCollectionsSubtitle: "Explore our curated selection of premium products",
      
      // Special Offers section
      specialOffersTitle: "Special Offers",
      specialOffersSubtitle: "Grab these exclusive deals before they're gone! Enjoy special discounts on our top products for a limited time only. Shop now and save big on your favorites.",
      
      // Brands section
      brandsTitle: "Featured Brands",
      brandsSubtitle: "Shop from the world's most trusted brands",
      
      // CTA section
      ctaTitle: "Ready to Start Your Shopping Journey?",
      ctaSubtitle: "Discover amazing products from top brands with exclusive deals and combo offers",
      
      // Product labels
      originalPrice: "Original Price",
      save: "Save",
      addToCart: "Add to Cart",
      
      // Cart popup
      addedToCart: "Added to Cart!",
      continueShopping: "Continue Shopping",
      viewCart: "View Cart",
      
      // CTA Features
      freeShipping: "Free Shipping",
      bestPrices: "Best Prices", 
      premiumBrands: "Premium Brands",
      
      // Combo section
      techEssentialsTitle: "Tech Essentials Combo",
      techEssentialsDesc: "Smartphone + Wireless Earbuds + Phone Case",
      fashionStarterTitle: "Fashion Starter Combo",
      fashionStarterDesc: "Jeans + T-shirt + Accessories",
      homeComfortTitle: "Home Comfort Combo",
      homeComfortDesc: "Chair + Desk Lamp + Storage",
      
      // Product titles - Nike
      nikeAirMaxTitle: "Nike Air Max 270",
      nikeAirMaxDesc: "Comfortable running shoes with Max Air cushioning.",
      nikeDriFitTitle: "Nike Dri-FIT Shorts", 
      nikeDriFitDesc: "Breathable sports shorts with moisture-wicking technology.",
      
      // Product titles - Adidas
      adidasUltraboostTitle: "Adidas Ultraboost 22",
      adidasUltraboostDesc: "High-performance running shoes with responsive cushioning.",
      adidasEssentialsTitle: "Adidas Essentials Tee",
      adidasEssentialsDesc: "Classic cotton t-shirt with comfortable fit.",
      
      // Product titles - Puma
      pumaHoodieTitle: "Puma Essential Hoodie",
      pumaHoodieDesc: "Warm and stylish hoodie for everyday comfort.",
      pumaCapTitle: "Puma Baseball Cap",
      pumaCapDesc: "Sporty cap with adjustable fit for all weather."
    },
    
    ar: {
      // Hero section
      heroTitle: "تسوق أفضل",
      heroTitleHighlight: "تجارة إلكترونية",
      heroTitleEnd: "تجربة",
      heroSubtitle: "اكتشف أفضل العلامات التجارية والعروض التي لا تقاوم والتسوق السلس عبر جميع الفئات",
      shopNow: "تسوق الآن",
      viewCollections: "عرض المجموعات",
      
      // Product Collections section
      productCollectionsTitle: "مجموعات منتجاتنا",
      productCollectionsSubtitle: "استكشف مجموعتنا المختارة من المنتجات المميزة",
      
      // Special Offers section
      specialOffersTitle: "عروض خاصة",
      specialOffersSubtitle: "احصل على هذه العروض الحصرية قبل انتهائها! استمتع بخصومات خاصة على أفضل منتجاتنا لفترة محدودة فقط. تسوق الآن ووفر كبير على المفضلات لديك.",
      
      // Brands section
      brandsTitle: "العلامات التجارية المميزة",
      brandsSubtitle: "تسوق من العلامات التجارية الأكثر ثقة في العالم",
      
      // CTA section
      ctaTitle: "مستعد لبدء رحلة التسوق؟",
      ctaSubtitle: "اكتشف منتجات مذهلة من أفضل العلامات التجارية مع عروض حصرية وعروض مجمعة",
      
      // Product labels
      originalPrice: "السعر الأصلي",
      save: "وفر",
      addToCart: "أضف إلى السلة",
      
      // Cart popup
      addedToCart: "تم الإضافة إلى السلة!",
      continueShopping: "متابعة التسوق",
      viewCart: "عرض السلة",
      
      // CTA Features
      freeShipping: "شحن مجاني",
      bestPrices: "أفضل الأسعار",
      premiumBrands: "علامات تجارية مميزة",
      
      // Combo section
      techEssentialsTitle: "مجموعة التقنية الأساسية",
      techEssentialsDesc: "هاتف ذكي + سماعات لاسلكية + حافظة هاتف",
      fashionStarterTitle: "مجموعة الأزياء للمبتدئين", 
      fashionStarterDesc: "جينز + تيشيرت + إكسسوارات",
      homeComfortTitle: "مجموعة راحة المنزل",
      homeComfortDesc: "كرسي + مصباح مكتب + تخزين",
      
      // Product titles - Nike
      nikeAirMaxTitle: "نايك إير ماكس 270",
      nikeAirMaxDesc: "حذاء جري مريح بتقنية الوسادة الهوائية القصوى.",
      nikeDriFitTitle: "شورت نايك دراي فيت",
      nikeDriFitDesc: "شورت رياضي قابل للتنفس بتقنية امتصاص الرطوبة.",
      
      // Product titles - Adidas
      adidasUltraboostTitle: "أديداس ألترابوست 22",
      adidasUltraboostDesc: "حذاء جري عالي الأداء بوسادة متجاوبة.",
      adidasEssentialsTitle: "تيشيرت أديداس الأساسي",
      adidasEssentialsDesc: "تيشيرت قطني كلاسيكي بقصة مريحة.",
      
      // Product titles - Puma
      pumaHoodieTitle: "هودي بوما الأساسي", 
      pumaHoodieDesc: "هودي دافئ وأنيق للراحة اليومية.",
      pumaCapTitle: "قبعة بوما البيسبول",
      pumaCapDesc: "قبعة رياضية بمقاس قابل للتعديل لجميع الأجواء."
    },
    
    he: {
      // Hero section
      heroTitle: "קנו את הטוב ביותר",
      heroTitleHighlight: "מסחר אלקטרוני",
      heroTitleEnd: "חוויה",
      heroSubtitle: "גלו מותגים מובילים, מבצעים בלתי מנוצחים וקנייה חלקה בכל הקטגוריות",
      shopNow: "קנו עכשיו",
      viewCollections: "צפו באוספים",
      
      // Product Collections section
      productCollectionsTitle: "אוספי המוצרים שלנו",
      productCollectionsSubtitle: "חקרו את המבחר הנבחר של מוצרים איכותיים",
      
      // Special Offers section
      specialOffersTitle: "הצעות מיוחדות",
      specialOffersSubtitle: "תפסו את המבצעים הבלעדיים האלה לפני שהם נגמרים! תהנו מהנחות מיוחדות על המוצרים המובילים שלנו לזמן محدود בלבד. קנו עכשיו וחסכו הרבה על המועדפים עליכם.",
      
      // Brands section
      brandsTitle: "מותגים מובילים",
      brandsSubtitle: "קנו מהמותגים הכי מהימנים בעולם",
      
      // CTA section
      ctaTitle: "מוכנים להתחיל את מסע הקנייה?",
      ctaSubtitle: "גלו מוצרים מדהימים ממותגים מובילים עם מבצעים בלעדיים והצעות מחבילות",
      
      // Product labels
      originalPrice: "מחיר מקורי",
      save: "חסכו",
      addToCart: "הוסף לעגלה",
      
      // Cart popup
      addedToCart: "נוסף לעגלה!",
      continueShopping: "המשך קנייה", 
      viewCart: "צפה בעגלה",
      
      // CTA Features
      freeShipping: "משלוח חינם",
      bestPrices: "המחירים הטובים ביותר",
      premiumBrands: "מותגים מובילים",
      
      // Combo section
      techEssentialsTitle: "חבילת טכנולוגיה בסיסית",
      techEssentialsDesc: "סמארטפון + אוזניות אלחוטיות + כיסוי טלפון",
      fashionStarterTitle: "חבילת אופנה למתחילים",
      fashionStarterDesc: "ג'ינס + חולצה + אביזרים",
      homeComfortTitle: "חבילת נוחות הבית",
      homeComfortDesc: "כיסא + מנורת שולחן + אחסון",
      
      // Product titles - Nike
      nikeAirMaxTitle: "נייקי אייר מקס 270",
      nikeAirMaxDesc: "נעלי ריצה נוחות עם ריפוד אוויר מקסימלי.",
      nikeDriFitTitle: "מכנסיים קצרים נייקי דריי פיט",
      nikeDriFitDesc: "מכנסיים קצרים נושמים עם טכנולוגיית סילוק לחות.",
      
      // Product titles - Adidas
      adidasUltraboostTitle: "אדידס אולטרהבוסט 22", 
      adidasUltraboostDesc: "נעלי ריצה בביצועים גבוהים עם ריפוד מגיב.",
      adidasEssentialsTitle: "חולזה בסיסית אדידס",
      adidasEssentialsDesc: "חולצת כותנה קלאסית עם גזרה נוחה.",
      
      // Product titles - Puma
      pumaHoodieTitle: "הודי בסיסי פומה",
      pumaHoodieDesc: "הודי חם ומסוגנן לנוחות יומיומית.",
      pumaCapTitle: "כובע בייסבול פומה",
      pumaCapDesc: "כובע ספורטיבי עם התאמה מתכווננת לכל מזג אוויר."
    }
  };

  // Translation function with dot notation support
  const t = (key) => {
    if (!translations || !currentLangCode) return key;
    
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
    
    return value || key;
  };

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
      const newLangCode = event.detail.langCode;
      setCurrentLangCode(newLangCode);
      setIsRTL(newLangCode === 'ar' || newLangCode === 'he');
      localStorage.setItem('selectedLanguage', newLangCode);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'} ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <Header />

      {/* Hero Section */}
      <section className="w-full h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 relative overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="/src/assets/home2hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        <div className="absolute inset-0 bg-black bg-opacity-40 z-10"></div>
        
        <div className="relative z-20 text-center text-white max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6" data-aos="fade-up" data-aos-duration="1000">
            {t('heroTitle')}{' '}
            <span className="text-[#B16B6B] bg-gradient-to-r from-[#B16B6B] to-[#E57373] bg-clip-text text-transparent">
              {t('heroTitleHighlight')}
            </span>{' '}
            {t('heroTitleEnd')}
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-8 max-w-4xl mx-auto leading-relaxed" data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000">
            {t('heroSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="400" data-aos-duration="1000">
            <button className="bg-[#B16B6B] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#914848] transition duration-300 transform hover:scale-105 text-lg shadow-xl">
              {t('shopNow')}
            </button>
            <button className="bg-transparent border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-[#B16B6B] transition duration-300 text-lg">
              {t('viewCollections')}
            </button>
          </div>
        </div>
      </section>

      {/* Product Collections Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#B16B6B] mb-4">{t('productCollectionsTitle')}</h2>
          <p className="text-lg text-gray-700 mb-12">{t('productCollectionsSubtitle')}</p>
          <AutoScrollCarousel />
        </div>
      </section>

      {/* Shop by Brand Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto text-center overflow-x-hidden">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#B16B6B] mb-2">Shop by Brand</h2>
          <p className="text-lg text-gray-700 mb-8">Find your favorite brands in one place</p>
          
          {/* Brand Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {Object.keys(getBrandProducts()).map((brand) => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-6 py-3 rounded-full font-semibold shadow transition cursor-pointer ${
                  selectedBrand === brand
                    ? 'bg-[#B16B6B] text-white'
                    : 'bg-[#f6eaea] text-[#B16B6B] hover:bg-[#ecd6d6]'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          {/* Product Cards Grid - Rectangle Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {getBrandProducts()[selectedBrand]?.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex h-64">
                  {/* Product Image - Left Side */}
                  <div className="relative w-1/2 overflow-hidden">
                    <img
                      src={product.img}
                      alt={product.title}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#B16B6B] text-white text-xs font-bold px-2 py-1 rounded-md">
                        {selectedBrand}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <button className="bg-white/90 hover:bg-white text-gray-600 hover:text-red-500 p-1.5 rounded-full shadow-sm transition-all">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Product Info - Right Side */}
                  <div className="w-1/2 p-4 flex flex-col justify-between">
                    <div>
                      {/* Brand Name */}
                      <p className="text-sm text-gray-500 font-medium mb-1">{selectedBrand}</p>
                      
                      {/* Product Title */}
                      <h3 className="font-semibold text-gray-800 text-base mb-2 line-clamp-2 leading-tight">
                        {product.title}
                      </h3>
                      
                      {/* Product Description */}
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {product.desc}
                      </p>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-3">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-3.5 h-3.5 ${i < 4 ? 'text-yellow-400' : 'text-gray-300'}`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-xs text-gray-500 ml-1">(4.0)</span>
                      </div>
                    </div>

                    <div>
                      {/* Price */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-[#B16B6B] font-bold text-xl">
                          ${product.price}
                        </span>
                        <span className="text-gray-400 line-through text-sm">
                          ${product.originalPrice}
                        </span>
                      </div>

                      {/* Add to Cart Button */}
                      <button 
                        onClick={() => addToCart(product, selectedBrand)}
                        className="w-full bg-[#B16B6B] hover:bg-[#914848] text-white px-4 py-2.5 rounded-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 text-sm"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Limited Offers Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 items-stretch">
          {/* Left: Info */}
          <div className="flex-1 flex flex-col justify-center mb-8 md:mb-0">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#B16B6B] mb-4 md:mb-8 text-left md:text-left">{t('specialOffersTitle')}</h2>
            <p className="text-lg text-gray-700 mb-6 md:mb-10 max-w-md">{t('specialOffersSubtitle')}</p>
            <button className="w-fit bg-[#B16B6B] text-white px-8 py-3 rounded-full font-semibold shadow hover:bg-[#914848] transition text-base">{t('shopNow')}</button>
          </div>
          {/* Right: 2x2 Image Grid */}
          <div className="flex-[2] grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden shadow-lg relative">
              <span className="absolute top-4 right-4 bg-[#B16B6B] text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow">Deal closes in 12h</span>
              <img src={dis1Img} alt="Limited Offer 1" className="w-full h-64 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg relative">
              <span className="absolute top-4 right-4 bg-[#B16B6B] text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow">Deal closes in 8h</span>
              <img src={dis2Img} alt="Limited Offer 2" className="w-full h-64 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg relative">
              <span className="absolute top-4 right-4 bg-[#B16B6B] text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow">Deal closes in 5h</span>
              <img src={dis3Img} alt="Limited Offer 3" className="w-full h-64 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg relative">
              <span className="absolute top-4 right-4 bg-[#B16B6B] text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow">Deal closes in 2h</span>
              <img src={dis4Img} alt="Limited Offer 4" className="w-full h-64 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Combo Deals Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#B16B6B] mb-4">Combo Deals</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">Get more for less with our specially curated combo deals! Perfect pairings at unbeatable prices.</p>
          </div>
          
          {/* Combo Deal Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Tech Essentials Combo */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="relative">
                <img src={apple1Img} alt="Tech Essentials Combo" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute top-3 left-3">
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">25% OFF</span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-[#B16B6B] text-white text-xs font-bold px-2 py-1 rounded-full">Combo Deal</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 text-lg mb-2">Tech Essentials Combo</h3>
                <p className="text-sm text-gray-600 mb-3">Smartphone + Earbuds + Phone Case</p>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[#B16B6B] font-bold text-xl">$899.99</span>
                    <span className="text-gray-400 line-through text-sm ml-2">$1,199.99</span>
                  </div>
                  <span className="text-green-600 text-sm font-semibold">Save $300</span>
                </div>
                <button 
                  onClick={() => addComboToCart(getCombos()[0])}
                  className="w-full bg-[#B16B6B] hover:bg-[#914848] text-white py-2.5 rounded-lg font-semibold transition-colors"
                >
                  Add Combo to Cart
                </button>
              </div>
            </div>

            {/* Fashion Starter Combo */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="relative">
                <img src={levis1Img} alt="Fashion Starter Combo" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute top-3 left-3">
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">30% OFF</span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-[#B16B6B] text-white text-xs font-bold px-2 py-1 rounded-full">Combo Deal</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 text-lg mb-2">Fashion Starter Combo</h3>
                <p className="text-sm text-gray-600 mb-3">Jeans + T-Shirt + Sneakers + Belt</p>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[#B16B6B] font-bold text-xl">$149.99</span>
                    <span className="text-gray-400 line-through text-sm ml-2">$214.99</span>
                  </div>
                  <span className="text-green-600 text-sm font-semibold">Save $65</span>
                </div>
                <button 
                  onClick={() => addComboToCart(getCombos()[1])}
                  className="w-full bg-[#B16B6B] hover:bg-[#914848] text-white py-2.5 rounded-lg font-semibold transition-colors"
                >
                  Add Combo to Cart
                </button>
              </div>
            </div>

            {/* Home & Kitchen Bundle */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="relative">
                <img src={chair} alt="Home & Kitchen Bundle" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute top-3 left-3">
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">35% OFF</span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-[#B16B6B] text-white text-xs font-bold px-2 py-1 rounded-full">Combo Deal</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 text-lg mb-2">Home & Kitchen Bundle</h3>
                <p className="text-sm text-gray-600 mb-3">Blender + Coffee Maker + Cookware Set</p>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[#B16B6B] font-bold text-xl">$199.99</span>
                    <span className="text-gray-400 line-through text-sm ml-2">$307.99</span>
                  </div>
                  <span className="text-green-600 text-sm font-semibold">Save $108</span>
                </div>
                <button 
                  onClick={() => addComboToCart(getCombos()[2])}
                  className="w-full bg-[#B16B6B] hover:bg-[#914848] text-white py-2.5 rounded-lg font-semibold transition-colors"
                >
                  Add Combo to Cart
                </button>
              </div>
            </div>

            {/* Beauty Care Essentials */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="relative">
                <img src={beauty} alt="Beauty Care Essentials" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute top-3 left-3">
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">40% OFF</span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-[#B16B6B] text-white text-xs font-bold px-2 py-1 rounded-full">Combo Deal</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 text-lg mb-2">Beauty Care Essentials</h3>
                <p className="text-sm text-gray-600 mb-3">Skincare Set + Makeup Kit + Beauty Tools</p>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[#B16B6B] font-bold text-xl">$89.99</span>
                    <span className="text-gray-400 line-through text-sm ml-2">$149.99</span>
                  </div>
                  <span className="text-green-600 text-sm font-semibold">Save $60</span>
                </div>
                <button 
                  onClick={() => addComboToCart(getCombos()[3])}
                  className="w-full bg-[#B16B6B] hover:bg-[#914848] text-white py-2.5 rounded-lg font-semibold transition-colors"
                >
                  Add Combo to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#B16B6B] to-[#914848] relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 border-2 border-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {t('ctaTitle')}
          </h2>

          {/* Subtext */}
          <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-2xl mx-auto leading-relaxed">
            {t('ctaSubtitle')}
          </p>

          {/* Features List */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-10 text-white/80">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>{t('freeShipping')}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>{t('bestPrices')}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>{t('premiumBrands')}</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-[#B16B6B] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg min-w-[200px]">
              {t('shopNow')}
            </button>
             
          </div>
        </div>
      </section>

      <Footer />

      {/* Cart Popup Notification */}
      {showCartPopup && addedProduct && (
        <div className="fixed top-20 right-4 z-50 bg-white rounded-lg shadow-2xl border border-gray-200 p-4 max-w-sm animate-slide-in">
          <div className="flex items-start gap-3">
            {/* Success Icon */}
            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900">{t('addedToCart')}</h3>
              <p className="text-sm text-gray-600 truncate">{addedProduct.title}</p>
              <p className="text-xs text-gray-500">{addedProduct.brand} • ${addedProduct.price}</p>
              
              {/* Cart Summary */}
              <div className="mt-2 pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-600">Cart: {cart.length} item{cart.length !== 1 ? 's' : ''}</p>
              </div>
            </div>
            
            {/* Close Button */}
            <button 
              onClick={() => setShowCartPopup(false)}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home2;