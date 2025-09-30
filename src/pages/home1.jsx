// Testimonial Section

import React, { useState, useEffect } from "react";
import homeheroVideo from "../assets/homehero.mp4";
// import impactVideo from "../assets/impact.mp4";
import product3 from "../assets/product3.jpg";
import product2 from "../assets/product2.jpg";
import product4  from "../assets/product4.jpg";
import product1 from "../assets/product1.jpg";
import product5 from "../assets/product5.jpg";
import badgeIcon from "../assets/logo.png";
import why1 from "../assets/why1.jpg";
import user1 from "../assets/user1.jpeg";
import user2 from "../assets/user2.jpeg";
import user3 from "../assets/user3.jpeg";
import homectaImg from "../assets/homecta.jpg";
import product6 from "../assets/product6.jpg";
import { Link, useNavigate } from "react-router-dom";
import Header from "../Header";
import Footer from "../footer";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useScrollToTop } from "../hooks/useScrollToTop";
import ImpactMetrics from "../ImpactMetrics";
import whoweare from "../assets/whoweare.jpg";

function Hero({ isDarkMode, t, isRTL }) {
  const { elementRef, isVisible } = useScrollAnimation(0.1, 0);

  const scrollToWhoWeAre = () => {
    const whoWeAreSection = document.getElementById('who-we-are');
    if (whoWeAreSection) {
      whoWeAreSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={elementRef} className="w-full pt-20 h-screen relative overflow-hidden flex flex-col items-center justify-center px-4 text-center">
      {/* Video background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src={homeheroVideo}
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center">
        <h1 className={`text-6xl md:text-7xl font-extrabold text-white mb-8 drop-shadow transition-all duration-1000 ease-out ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          {t('heroTitle')}
        </h1>
        <p className={`text-2xl md:text-3xl text-white mb-12 max-w-2xl mx-auto transition-all duration-1000 ease-out delay-300 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        } ${isRTL ? 'text-right' : 'text-center'}`}>
          {t('heroDescription')}
        </p>
        <button 
          onClick={scrollToWhoWeAre}
          className={`font-semibold px-12 py-5 rounded-full shadow transition-all duration-1000 ease-out delay-500 transform hover:scale-105 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          } text-xl ${
            isDarkMode 
              ? 'bg-black text-white hover:bg-gray-800' 
              : 'bg-[#B16B6B] text-white hover:bg-[#a05c5c]'
          }`}>
          {t('shopNow')}
        </button>
      </div>
    </section>
  );
}

function WhoWeAre({ isDarkMode, t, isRTL }) {
  const { elementRef, isVisible } = useScrollAnimation(0.3, 200);
  const navigate = useNavigate();

  const navigateToAbout = () => {
    navigate('/about');
  };

  return (
    <section id="who-we-are" ref={elementRef} className="w-full py-20 px-4 bg-[#B16B6B]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Image - Slide from left */}
          <div className={`flex-1 transition-all duration-1000 ease-out transform ${
            isVisible ? 'translate-x-0 opacity-100 scale-100' : '-translate-x-full opacity-0 scale-95'
          }`}>
            <div className="relative">
              <img 
                src={whoweare} 
                alt="Who We Are" 
                className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
          {/* Right: Content - Slide from right */}
          <div className={`flex-1 lg:pl-8 transition-all duration-1000 ease-out delay-300 transform ${
            isVisible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
          }`}>
            <div className="mb-6">
               
              <h2 className={`text-4xl md:text-5xl font-bold mb-6 leading-tight transition-all duration-700 delay-500 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              } ${
                isDarkMode ? 'text-white' : 'text-white'
              } ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('whoWeAre')}
              </h2>
            </div>
            <p className={`text-lg text-white mb-8 leading-relaxed ${isRTL ? 'text-right' : 'text-justify'}`}>
              {t('whoWeAreDescription')}
            </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* Card 1 */}
                  <div className={`bg-white/10 rounded-xl p-6 flex items-start gap-4 shadow-lg ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <span className="flex-shrink-0 w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#B16B6B] font-bold text-xl">✓</span>
                    <div className={isRTL ? 'text-right' : ''}>
                      <h3 className="font-bold text-lg text-white mb-1">{t('expertTeam')}</h3>
                      <p className="text-white/90 text-sm">{t('expertTeamDesc')}</p>
                    </div>
                  </div>
                  {/* Card 2 */}
                  <div className={`bg-white/10 rounded-xl p-6 flex items-start gap-4 shadow-lg ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <span className="flex-shrink-0 w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#B16B6B] font-bold text-xl">✓</span>
                    <div className={isRTL ? 'text-right' : ''}>
                      <h3 className="font-bold text-lg text-white mb-1">{t('personalizedCare')}</h3>
                      <p className="text-white/90 text-sm">{t('personalizedCareDesc')}</p>
                    </div>
                  </div>
                  {/* Card 3 */}
                  <div className={`bg-white/10 rounded-xl p-6 flex items-start gap-4 shadow-lg ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <span className="flex-shrink-0 w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#B16B6B] font-bold text-xl">✓</span>
                    <div className={isRTL ? 'text-right' : ''}>
                      <h3 className="font-bold text-lg text-white mb-1">{t('holisticApproach')}</h3>
                      <p className="text-white/90 text-sm">{t('holisticApproachDesc')}</p>
                    </div>
                  </div>
                  {/* Card 4 */}
                  <div className={`bg-white/10 rounded-xl p-6 flex items-start gap-4 shadow-lg ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <span className="flex-shrink-0 w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#B16B6B] font-bold text-xl">✓</span>
                    <div className={isRTL ? 'text-right' : ''}>
                      <h3 className="font-bold text-lg text-white mb-1">{t('provenResults')}</h3>
                      <p className="text-white/90 text-sm">{t('provenResultsDesc')}</p>
                    </div>
                  </div>
            
             
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}



function ProductsOverview({ isDarkMode, t, isRTL }) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = React.useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const products = [
    {
      img: product1,
      category: t('electronics'),
      tagline: t('gadgets')
    },
    {
      img: product2,
      category: t('fashion'),
      tagline: t('apparel')
    },
    {
      img: product3,
      category: t('home'),
      tagline: t('decor')
    },
    {
      img: product4,
      category: t('beauty'),
      tagline: t('skincare')
    },
    {
      img: product5,
      category: t('sports'),
      tagline: t('fitness')
    },
    {
      img: product6,
      category: t('books'),
      tagline: t('novels')
    }
  ];

  return (
    <section ref={sectionRef} className={`w-full py-16 px-4 transition-colors duration-300 ${
      isDarkMode ? 'bg-black' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto">
        <h2 className={`text-3xl md:text-4xl font-bold text-center text-[#B16B6B] mb-2 transition-all duration-1000 ease-out ${isRTL ? 'text-right' : 'text-center'}`}>
          {t('ourProducts')}
        </h2>
        <p className={`text-[#B16B6B] mb-10 ${isRTL ? 'text-right' : 'text-center'}`}>{t('discoverItems')}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
          {products.map((p, i) => (
            <div
              key={i}
              className={`group w-full h-[400px] bg-[#B16B6B]/10 rounded-[10px] overflow-hidden shadow-md flex flex-col items-center justify-center transition-all duration-1000 ease-out hover:shadow-2xl hover:-translate-y-2 cursor-pointer ${
                isVisible 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-12 opacity-0'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <img src={p.img} alt={p.category} className="w-32 h-32 object-cover rounded-full mb-4 border-4 border-[#B16B6B] bg-white" />
              <h3 className="text-lg font-bold text-[#B16B6B] mb-1">{p.category}</h3>
              <p className="text-base text-[#B16B6B] opacity-80">{p.tagline}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-6">
          <button className="px-8 py-3 rounded-full bg-[#B16B6B] text-white font-semibold shadow hover:bg-[#a05c5c] transition">{t('exploreAllProducts')}</button>
        </div>
      </div>
    </section>
  );
}



function Testimonials({ t, isRTL }) {
  const testimonials = [
    {
      img: user1,
      name: t('testimonial1.name'),
      location: t('testimonial1.location'),
      purchase: t('testimonial1.purchase'),
      text: t('testimonial1.text')
    },
    {
      img: user2,
      name: t('testimonial2.name'),
      location: t('testimonial2.location'),
      purchase: t('testimonial2.purchase'),
      text: t('testimonial2.text')
    },
    {
      img: user3,
      name: t('testimonial3.name'),
      location: t('testimonial3.location'),
      purchase: t('testimonial3.purchase'),
      text: t('testimonial3.text')
    },
    {
      img: user1,
      name: t('testimonial4.name'),
      location: t('testimonial4.location'),
      purchase: t('testimonial4.purchase'),
      text: t('testimonial4.text')
    },
    {
      img: user2,
      name: t('testimonial5.name'),
      location: t('testimonial5.location'),
      purchase: t('testimonial5.purchase'),
      text: t('testimonial5.text')
    },
    {
      img: user3,
      name: t('testimonial6.name'),
      location: t('testimonial6.location'),
      purchase: t('testimonial6.purchase'),
      text: t('testimonial6.text')
    }
  ];

  const [current, setCurrent] = useState(0);
  const cardsPerSlide = 2;
  const totalSlides = Math.ceil(testimonials.length / cardsPerSlide);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalSlides);
    }, 3000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  const getVisibleTestimonials = () => {
    const start = current * cardsPerSlide;
    return testimonials.slice(start, start + cardsPerSlide);
  };

  return (
    <section className="w-full py-20 px-4 bg-[#f7f7f7]">
      <div className={`max-w-3xl mx-auto mb-10 ${isRTL ? 'text-right' : 'text-center'}`}>
        <h2 className="text-lg uppercase tracking-widest text-gray-500 mb-2">{t('testimonials')}</h2>
        <h3 className="text-3xl font-bold mb-2 text-[#1a1a1a]">{t('whatClientsSay')}</h3>
      </div>
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center transition-all duration-700">
        {getVisibleTestimonials().map((testimonial, idx) => (
          <div key={idx} className="rounded-2xl shadow-lg w-full md:w-[650px] flex min-h-[220px] bg-white relative overflow-hidden">
            {/* Left half: colored bg, image, and user info */}
            <div className="w-2/5 min-w-[120px] bg-[#B16B6B] flex flex-col items-center justify-center p-6 rounded-l-2xl">
              <img src={testimonial.img} alt={testimonial.name} className="w-16 h-16 border-2 border-white object-cover mb-3" style={{ borderTopLeftRadius: '1rem', borderBottomRightRadius: '1rem', borderTopRightRadius: 0, borderBottomLeftRadius: 0 }} />
              <div className={isRTL ? 'text-right' : 'text-left'}>
                <h4 className="font-bold text-base text-white">{testimonial.name}</h4>
                <span className="text-xs text-white/80 block">{t('verifiedBuyer')}</span>
                <div className="text-xs text-white/80">{testimonial.location}</div>
                <div className="text-xs text-white/80">{t('purchased')}: {testimonial.purchase}</div>
              </div>
            </div>
            {/* Right half: white bg, review text */}
            <div className="w-3/5 flex flex-col justify-between p-6 pl-8 relative">
              <div className="flex gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-700 text-base mb-2">{testimonial.text}</p>
              <span className="absolute top-4 right-4 text-2xl text-[#B16B6B]">“</span>
            </div>
          </div>
        ))}
      </div>
      {/* Dots for manual navigation */}
      <div className="flex justify-center mt-8 gap-2">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            className={`w-3 h-3 rounded-full ${current === idx ? 'bg-[#B16B6B]' : 'bg-gray-300'} transition-colors`}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

function CallToActionBanner({ isDarkMode, t, isRTL }) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = React.useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const navigateToContact = () => {
    navigate('/contact');
  };

  const navigateToServices = () => {
    navigate('/services');
  };

  return (
  <section ref={sectionRef} className="w-full py-16 px-2 md:px-0 flex justify-center items-center relative overflow-hidden bg-[#B16B6B]">
      <div className="max-w-7xl w-full relative flex flex-col lg:flex-row items-center justify-between gap-12 z-10">
                 {/* Left: Content - Slide from left */}
         <div className={`flex-1 flex flex-col justify-center ${isRTL ? 'text-right pr-8 lg:pr-12' : 'text-left pl-8 lg:pl-12'} transition-all duration-1000 ease-out ${
           isVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
         }`}>
          <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 ${
            isDarkMode ? 'text-black' : 'text-white'
          }`}>{t('ctaTitle')}</h2>
          <p className={`text-white/90 text-lg md:text-xl mb-8 leading-relaxed ${isRTL ? 'text-right' : 'text-justify'}`}>
            {t('ctaDescription')}
          </p>
          <div className="flex gap-4 flex-wrap">
            <button 
              onClick={navigateToContact}
              className={`font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-2xl focus:ring-4 focus:ring-white/40 transform transition-all duration-200 hover:-translate-y-1 hover:scale-105 ${
                isDarkMode 
                  ? 'bg-black text-white hover:bg-gray-800' 
                  : 'bg-white text-[#B16B6B] hover:bg-gray-100'
              }`}>
              {t('shopNow')}
            </button>
            <button 
              onClick={navigateToServices}
              className={`font-semibold px-8 py-4 rounded-full border-2 shadow-lg focus:ring-4 focus:ring-white/40 transform transition-all duration-200 hover:-translate-y-1 hover:scale-105 ${
                isDarkMode 
                  ? 'bg-black text-white border-black hover:bg-gray-800' 
                  : 'bg-transparent text-white border-white hover:bg-white hover:text-[#B16B6B]'
              }`}>
              {t('exploreMore')}
            </button>
          </div>
        </div>
        
                 {/* Right: Image - Slide from right */}
         <div className={`flex-1 flex justify-center lg:justify-end transition-all duration-1000 ease-out delay-300 ${
           isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
         }`}>
           <div className="relative w-full max-w-md lg:max-w-lg">
                           <img 
                src={homectaImg} 
                alt="Wellness Journey" 
                className="w-full h-auto rounded-2xl shadow-2xl object-cover"
                style={{ aspectRatio: '16/9' }}
              />
             <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [homeDropdown, setHomeDropdown] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [initials, setInitials] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Language states
  const [currentLangCode, setCurrentLangCode] = useState("en");
  const [isRTL, setIsRTL] = useState(false);

  // Translation objects for home1
  const translations = {
    en: {
      // Hero section
      heroTitle: "Shop the Best Products Online",
      heroDescription: "Discover top deals, new arrivals, and exclusive offers on electronics, fashion, home essentials, and more. Your one-stop shop for everything you need!",
      shopNow: "Shop Now",
      
      // Who We Are section
      whoWeAre: "Who We Are",
      whoWeAreDescription: "We are a passionate team of e-commerce professionals dedicated to bringing you the best online shopping experience. Our mission is to connect customers with top-quality products, unbeatable deals, and fast, reliable service. From electronics to fashion, home essentials to gifts, we strive to make shopping easy, enjoyable, and secure for everyone.",
      expertTeam: "Expert Team",
      expertTeamDesc: "Certified professionals with years of experience",
      personalizedCare: "Personalized Care",
      personalizedCareDesc: "Tailored wellness plans for individual needs",
      holisticApproach: "Holistic Approach",
      holisticApproachDesc: "Mind, body, and spirit wellness integration",
      provenResults: "Proven Results",
      provenResultsDesc: "Evidence-based methods with measurable outcomes",
      
      // Products section
      ourProducts: "Our Products",
      discoverItems: "Discover handpicked items",
      exploreAllProducts: "Explore All Products",
      electronics: "Electronics",
      gadgets: "Gadgets",
      fashion: "Fashion",
      apparel: "Apparel",
      home: "Home",
      decor: "Décor",
      beauty: "Beauty",
      skincare: "Skincare",
      sports: "Sports",
      fitness: "Fitness",
      books: "Books",
      novels: "Novels",
      
      // Testimonials section
      testimonials: "Testimonials",
      whatClientsSay: "What Our Clients Say",
      verifiedBuyer: "Verified Buyer",
      purchased: "Purchased",
      
      // Individual testimonials
      testimonial1: {
        name: "Aisha Sharma",
        location: "Delhi, India",
        purchase: "Electronics",
        text: "Great products, fast delivery, and excellent customer service. Highly recommend shopping here! The website is easy to use and the support team is very responsive. Will shop again!"
      },
      testimonial2: {
        name: "Priya Mehta", 
        location: "Mumbai, India",
        purchase: "Fashion",
        text: "Amazing deals and a wide variety of products. My go-to site for online shopping! The delivery was quick and the product quality exceeded my expectations. Highly recommended!"
      },
      testimonial3: {
        name: "Rahul Verma",
        location: "Bangalore, India", 
        purchase: "Home Appliances",
        text: "I found exactly what I needed for my new apartment. The discounts were great and the delivery was on time. Will definitely shop again!"
      },
      testimonial4: {
        name: "Sneha Kapoor",
        location: "Chennai, India",
        purchase: "Beauty Products", 
        text: "The beauty section is amazing! Products are genuine and the packaging was secure. Customer support helped me track my order easily."
      },
      testimonial5: {
        name: "Vikram Singh",
        location: "Hyderabad, India",
        purchase: "Sports Gear",
        text: "Best place for sports gear online. The quality is top-notch and prices are unbeatable. Fast shipping too!"
      },
      testimonial6: {
        name: "Meera Joshi",
        location: "Pune, India",
        purchase: "Books",
        text: "A wonderful collection of books and super quick delivery. The recommendations feature is very helpful. Love this site!"
      },
      
      // CTA section
      ctaTitle: "Ready for the Best Shopping Experience?",
      ctaDescription: "Discover unbeatable deals, fast delivery, and a huge selection of products—all in one place. Shop now and enjoy exclusive offers, secure checkout, and top-rated customer support. Your next favorite find is just a click away!",
      exploreMore: "Explore More",
      
      // Impact Metrics section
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
      // Hero section
      heroTitle: "تسوق أفضل المنتجات عبر الإنترنت",
      heroDescription: "اكتشف أفضل العروض والوصولات الجديدة والعروض الحصرية على الإلكترونيات والأزياء ومستلزمات المنزل والمزيد. متجرك الشامل لكل ما تحتاجه!",
      shopNow: "تسوق الآن",
      
      // Who We Are section
      whoWeAre: "من نحن",
      whoWeAreDescription: "نحن فريق متحمس من محترفي التجارة الإلكترونية مكرس لتقديم أفضل تجربة تسوق عبر الإنترنت. مهمتنا هي ربط العملاء بالمنتجات عالية الجودة والعروض التي لا تقبل المنافسة والخدمة السريعة والموثوقة. من الإلكترونيات إلى الأزياء ومستلزمات المنزل إلى الهدايا، نسعى لجعل التسوق سهلاً وممتعًا وآمنًا للجميع.",
      expertTeam: "فريق خبراء",
      expertTeamDesc: "محترفون معتمدون بسنوات من الخبرة",
      personalizedCare: "رعاية شخصية",
      personalizedCareDesc: "خطط عافية مصممة للاحتياجات الفردية",
      holisticApproach: "نهج شامل",
      holisticApproachDesc: "تكامل عافية العقل والجسم والروح",
      provenResults: "نتائج مثبتة",
      provenResultsDesc: "طرق قائمة على الأدلة مع نتائج قابلة للقياس",
      
      // Products section
      ourProducts: "منتجاتنا",
      discoverItems: "اكتشف العناصر المختارة بعناية",
      exploreAllProducts: "استكشف جميع المنتجات",
      electronics: "إلكترونيات",
      gadgets: "أدوات",
      fashion: "أزياء",
      apparel: "ملابس",
      home: "منزل",
      decor: "ديكور",
      beauty: "جمال",
      skincare: "العناية بالبشرة",
      sports: "رياضة",
      fitness: "لياقة",
      books: "كتب",
      novels: "روايات",
      
      // Testimonials section
      testimonials: "شهادات العملاء",
      whatClientsSay: "ما يقوله عملاؤنا",
      verifiedBuyer: "مشتري موثق",
      purchased: "تم شراء",
      
      // Individual testimonials
      testimonial1: {
        name: "عائشة شارما",
        location: "دلهي، الهند",
        purchase: "الإلكترونيات",
        text: "منتجات رائعة وتوصيل سريع وخدمة عملاء ممتازة. أوصي بشدة بالتسوق هنا! الموقع سهل الاستخدام وفريق الدعم متجاوب جداً. سأتسوق مرة أخرى!"
      },
      testimonial2: {
        name: "بريا ميهتا",
        location: "مومباي، الهند", 
        purchase: "الأزياء",
        text: "عروض مذهلة ومجموعة واسعة من المنتجات. موقعي المفضل للتسوق عبر الإنترنت! التوصيل كان سريعاً وجودة المنتج فاقت توقعاتي. أوصي به بشدة!"
      },
      testimonial3: {
        name: "راهول فيرما",
        location: "بنغالور، الهند",
        purchase: "الأجهزة المنزلية", 
        text: "وجدت بالضبط ما احتجته لشقتي الجديدة. الخصومات كانت رائعة والتوصيل كان في الوقت المحدد. سأتسوق مرة أخرى بالتأكيد!"
      },
      testimonial4: {
        name: "سنيها كابور",
        location: "تشيناي، الهند",
        purchase: "منتجات التجميل",
        text: "قسم التجميل مذهل! المنتجات أصلية والتغليف كان آمناً. خدمة العملاء ساعدتني في تتبع طلبي بسهولة."
      },
      testimonial5: {
        name: "فيكرام سينغ", 
        location: "حيدر أباد، الهند",
        purchase: "معدات رياضية",
        text: "أفضل مكان لمعدات الرياضة عبر الإنترنت. الجودة من الدرجة الأولى والأسعار لا تقبل المنافسة. شحن سريع أيضاً!"
      },
      testimonial6: {
        name: "ميرا جوشي",
        location: "بونا، الهند", 
        purchase: "كتب",
        text: "مجموعة رائعة من الكتب وتوصيل سريع جداً. ميزة التوصيات مفيدة جداً. أحب هذا الموقع!"
      },
      
      // CTA section
      ctaTitle: "هل أنت مستعد لأفضل تجربة تسوق؟",
      ctaDescription: "اكتشف عروضًا لا تقبل المنافسة وتوصيلًا سريعًا ومجموعة ضخمة من المنتجات - كل ذلك في مكان واحد. تسوق الآن واستمتع بالعروض الحصرية والدفع الآمن ودعم العملاء المتميز. اكتشافك المفضل التالي على بعد نقرة واحدة!",
      exploreMore: "استكشف المزيد",
      
      // Impact Metrics section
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
      // Hero section
      heroTitle: "קנה את המוצרים הטובים ביותר באינטרנט",
      heroDescription: "גלה מבצעים מובילים, הגעות חדשות והצעות בלעדיות על אלקטרוניקה, אופנה, מוצרי בית ועוד. החנות החד-פעמית שלך לכל מה שאתה צריך!",
      shopNow: "קנה עכשיו",
      
      // Who We Are section
      whoWeAre: "מי אנחנו",
      whoWeAreDescription: "אנחנו צוות נלהב של אנשי מקצוע בתחום המסחר האלקטרוני המוקדש להביא לך את חווית הקנייה הטובה ביותר באינטרנט. המשימה שלנו היא לחבר לקוחות עם מוצרים איכותיים, מבצעים בלתי מנוצחים ושירות מהיר ואמין. מאלקטרוניקה לאופנה, ממוצרי בית למתנות, אנחנו שואפים להפוך את הקנייה לקלה, מהנה ובטוחה לכולם.",
      expertTeam: "צוות מומחים",
      expertTeamDesc: "אנשי מקצוע מוסמכים עם שנות ניסיון",
      personalizedCare: "טיפול אישי",
      personalizedCareDesc: "תוכניות בריאות מותאמות לצרכים אישיים",
      holisticApproach: "גישה הוליסטית",
      holisticApproachDesc: "שילוב בריאות הנפש, הגוף והרוח",
      provenResults: "תוצאות מוכחות",
      provenResultsDesc: "שיטות מבוססות ראיות עם תוצאות ניתנות למדידה",
      
      // Products section
      ourProducts: "המוצרים שלנו",
      discoverItems: "גלה פריטים נבחרים",
      exploreAllProducts: "חקור את כל המוצרים",
      electronics: "אלקטרוניקה",
      gadgets: "גאדג'טים",
      fashion: "אופנה",
      apparel: "ביגוד",
      home: "בית",
      decor: "עיצוב",
      beauty: "יופי",
      skincare: "טיפוח עור",
      sports: "ספורט",
      fitness: "כושר",
      books: "ספרים",
      novels: "רומנים",
      
      // Testimonials section
      testimonials: "המלצות לקוחות",
      whatClientsSay: "מה הלקוחות שלנו אומרים",
      verifiedBuyer: "קונה מאומת", 
      purchased: "נרכש",
      
      // Individual testimonials
      testimonial1: {
        name: "אישה שרמה",
        location: "דלהי, הודו",
        purchase: "אלקטרוניקה",
        text: "מוצרים נהדרים, משלוח מהיר ושירות לקוחות מעולה. ממליצה מאוד לקנות כאן! האתר קל לשימוש וצוות התמיכה מאוד רספונסיבי. אקנה שוב!"
      },
      testimonial2: {
        name: "פריה מהטה",
        location: "מומבאי, הודו",
        purchase: "אופנה", 
        text: "מבצעים מדהימים ומגוון רחב של מוצרים. האתר המועדף עליי לקנייה באינטרנט! המשלוח היה מהיר ואיכות המוצר עלתה על הציפיות שלי. מומלץ מאוד!"
      },
      testimonial3: {
        name: "ראהול ורמה",
        location: "בנגלור, הודו",
        purchase: "מוצרי בית",
        text: "מצאתי בדיוק מה שהייתי צריך לדירה החדשה שלי. ההנחות היו נהדרות והמשלוח היה בזמן. בהחלט אקנה שוב!"
      },
      testimonial4: {
        name: "סנהה קאפור",
        location: "צ'נאי, הודו",
        purchase: "מוצרי יופי",
        text: "מדור היופי מדהים! המוצרים מקוריים והאריזה הייתה בטוחה. שירות הלקוחות עזר לי לעקוב אחר ההזמנה בקלות."
      },
      testimonial5: {
        name: "ויקרם סינג",
        location: "היידראבאד, הודו",
        purchase: "ציוד ספורט",
        text: "המקום הטוב ביותר לציוד ספורט באינטרנט. האיכות ברמה הגבוהה ביותר והמחירים בלתי מנוצחים. משלוח מהיר גם כן!"
      },
      testimonial6: {
        name: "מירה ג'ושי",
        location: "פונה, הודו",
        purchase: "ספרים",
        text: "אוסף נפלא של ספרים ומשלוח מהיר מאוד. התכונה של המלצות מאוד מועילה. אוהבת את האתר הזה!"
      },
      
      // CTA section
      ctaTitle: "מוכן לחווית הקנייה הטובה ביותר?",
      ctaDescription: "גלה מבצעים בלתי מנוצחים, משלוח מהיר ומבחר עצום של מוצרים - הכל במקום אחד. קנה עכשיו ותיהנה מהצעות בלעדיות, תשלום מאובטח ותמיכת לקוחות מובילה. המציאה הבאה שלך נמצאת במרחק קליק אחד!",
      exploreMore: "חקור עוד",
      
      // Impact Metrics section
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

  // Helper function for translations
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

  // Scroll to top when component mounts
  useScrollToTop();

  // Language functionality
  useEffect(() => {
    // Load saved language preference
    const savedLangCode = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLangCode(savedLangCode);
    setIsRTL(savedLangCode === 'ar' || savedLangCode === 'he');
  }, []);

  useEffect(() => {
    const handleLanguageChange = (event) => {
      const { code, isRTL: rtl } = event.detail;
      setCurrentLangCode(code);
      setIsRTL(rtl);
    };
    
    window.addEventListener('languageChanged', handleLanguageChange);
    
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  // Dark mode functionality
  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(darkMode);
  }, []);

  useEffect(() => {
    const handleDarkModeChange = (event) => {
      setIsDarkMode(event.detail);
    };
    
    window.addEventListener('darkModeChanged', handleDarkModeChange);
    
    return () => {
      window.removeEventListener('darkModeChanged', handleDarkModeChange);
    };
  }, []);

  useEffect(() => {
  let currentUser = { firstName: '', lastName: '' };
  try {
    currentUser = JSON.parse(localStorage.getItem('currentUser')) || { firstName: '', lastName: '' };
  } catch (e) {}
    setInitials(
      `${currentUser.firstName?.[0] || ''}${currentUser.lastName?.[0] || ''}`.toUpperCase()
    );
  }, []);

  return (
    <div 
      className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-[#f6fffd]'}`}
      style={{ direction: isRTL ? 'rtl' : 'ltr' }}
    >
      <Header />
      <Hero isDarkMode={isDarkMode} t={t} isRTL={isRTL} />
      <WhoWeAre isDarkMode={isDarkMode} t={t} isRTL={isRTL} />
     
  <ProductsOverview isDarkMode={isDarkMode} t={t} isRTL={isRTL} />
      
  <ImpactMetrics t={t} isRTL={isRTL} />
       <Testimonials t={t} isRTL={isRTL} />
      <CallToActionBanner isDarkMode={isDarkMode} t={t} isRTL={isRTL} />
      <Footer />
    </div>
  );
}
