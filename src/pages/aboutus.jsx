import React, { useState, useEffect } from "react";
import Header from "../Header";
import Footer from "../footer";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useScrollToTop } from "../hooks/useScrollToTop";
import missionImg from "../assets/mission.jpeg";
import whoweareImg from "../assets/awards.jpg";
import whatwethinkImg from "../assets/awards2.jpg";
import aboutusVideo from "../assets/aboutus.mp4";
import ourvaluesImg from "../assets/ourvalues.jpg";
import user1 from "../assets/user1.jpeg";
import user2 from "../assets/user2.jpeg";
import user3 from "../assets/user3.jpeg";

// Add custom CSS animations
const customStyles = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeInLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes fadeInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  .animate-fade-in-up {
    animation: fadeInUp 1s ease-out forwards;
  }

  .animate-fade-in-up-delay {
    animation: fadeInUp 1s ease-out 0.3s forwards;
    opacity: 0;
  }

  .animate-fade-in-up-delay-1 {
    animation: fadeInUp 1s ease-out 0.2s forwards;
    opacity: 0;
  }

  .animate-fade-in-up-delay-2 {
    animation: fadeInUp 1s ease-out 0.4s forwards;
    opacity: 0;
  }

  .animate-fade-in-up-delay-3 {
    animation: fadeInUp 1s ease-out 0.6s forwards;
    opacity: 0;
  }

  .animate-fade-in-left {
    animation: fadeInLeft 1s ease-out forwards;
  }

  .animate-fade-in-left-delay {
    animation: fadeInLeft 1s ease-out 0.3s forwards;
    opacity: 0;
  }

  .animate-fade-in-left-delay-2 {
    animation: fadeInLeft 1s ease-out 0.4s forwards;
    opacity: 0;
  }

  .animate-fade-in-left-delay-3 {
    animation: fadeInLeft 1s ease-out 0.6s forwards;
    opacity: 0;
  }

  .animate-fade-in-left-delay-4 {
    animation: fadeInLeft 1s ease-out 0.8s forwards;
    opacity: 0;
  }

  .animate-fade-in-right {
    animation: fadeInRight 1s ease-out 0.5s forwards;
    opacity: 0;
  }

  .animate-slide-in-left {
    animation: slideInLeft 1.2s ease-out forwards;
  }

  .animate-slide-in-right {
    animation: slideInRight 1.2s ease-out 0.3s forwards;
    opacity: 0;
  }

  .animate-scale-in {
    animation: scaleIn 0.8s ease-out forwards;
  }

  .scroll-animate {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s ease-out;
  }

  .scroll-animate.animate {
    opacity: 1;
    transform: translateY(0);
  }

  .scroll-animate-left {
    opacity: 0;
    transform: translateX(-30px);
    transition: all 0.8s ease-out;
  }

  .scroll-animate-left.animate {
    opacity: 1;
    transform: translateX(0);
  }

  .scroll-animate-right {
    opacity: 0;
    transform: translateX(30px);
    transition: all 0.8s ease-out;
  }

  .scroll-animate-right.animate {
    opacity: 1;
    transform: translateX(0);
  }

  .scroll-animate-scale {
    opacity: 0;
    transform: scale(0.8);
    transition: all 0.8s ease-out;
  }

  .scroll-animate-scale.animate {
    opacity: 1;
    transform: scale(1);
  }

  .hover\\:scale-105:hover {
    transform: scale(1.05);
  }

  .hover\\:scale-110:hover {
    transform: scale(1.1);
  }

  .hover\\:-translate-y-2:hover {
    transform: translateY(-8px);
  }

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

  .rtl .pr-6 {
    padding-right: 1.5rem;
    padding-left: 0;
  }

  .rtl .pl-6 {
    padding-left: 1.5rem;
    padding-right: 0;
  }
`;

// Inject styles into document head
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = customStyles;
  document.head.appendChild(styleSheet);
}

function AboutHero({ t, isRTL }) {
  const { elementRef, isVisible } = useScrollAnimation(0.1, 0);

  return (
    <section ref={elementRef} className="w-full h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Video */}
      <video 
        autoPlay 
        muted 
        loop 
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={aboutusVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className={`text-5xl md:text-7xl font-bold mb-6 leading-tight transition-all duration-1000 ease-out ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          <span className={`text-[#B16B6B] transition-all duration-1000 ease-out delay-400 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
          }`}>{t('heroTitle')}</span>
        </h1>
        <p className={`text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 ease-out delay-600 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          {t('heroSubtitle')}
        </p>
      </div>
    </section>
  );
}

function OurGrowthThroughYears({ isDarkMode, t, isRTL }) {
  const { elementRef, isVisible } = useScrollAnimation(0.3, 200);
  
  const milestones = [
    {
      step: "01",
      title: "Launch (2016)",
      color: "bg-[#E57373]"
    },
    {
      step: "02",
      title: "Online (2018)",
      color: "bg-[#E57373]"
    },
    {
      step: "03",
      title: "Growth (2020)",
      color: "bg-[#E57373]"
    },
    {
      step: "04",
      title: "Marketplace (2022)",
      color: "bg-[#E57373]"
    },
    {
      step: "05",
      title: "Innovation (2024)",
      color: "bg-[#E57373]"
    },
    {
      step: "06",
      title: "Global (2025)",
      color: "bg-[#E57373]"
    }
  ];

  return (
    <section ref={elementRef} className={`w-full py-20 px-4 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-gray-100'}`}>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-start">
        {/* Left: Heading and Description */}
        <div className="lg:w-1/2 w-full mb-10 lg:mb-0">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-all duration-1000 ease-out delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'} ${isDarkMode ? 'text-white' : 'text-[#E57373]'} ${isRTL ? 'text-right' : 'text-left'}`}>{t('growthTitle')}</h2>
          <p className={`text-xl max-w-3xl transition-all duration-1000 ease-out delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'} ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('growthDescription')}
          </p>
          <ul className={`list-disc mt-6 text-xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${isRTL ? 'pr-6 text-right' : 'pl-6 text-left'}`}>
            {t('growthPoints').map((point, index) => (
              <li key={index}>{point}</li>
            ))}
            </ul>
        </div>
        {/* Right: 6 Milestone Cards in Grid */}
          <div className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {milestones.map((milestone, index) => {
              const year = milestone.title.match(/\((.*?)\)/)?.[1];
              // Use first word, or special for 10,000+ and E-Commerce
              const oneWord = milestone.title.split('(')[0].trim();
              return (
                <div
                  key={index}
                  className="w-[260px] h-[180px] bg-[#E57373] border-2 border-white rounded-xl flex flex-col items-center justify-center mx-auto"
                >
                  <div className="text-2xl font-bold text-white mb-3 text-center">{oneWord}</div>
                  <div className="text-lg font-semibold text-white text-center">{year}</div>
                </div>
              );
            })}
          </div>
      </div>
    </section>
  );
}

function MissionVision({ isDarkMode, t, isRTL }) {
  return (
    <section className="w-full py-0 px-0">
      <div className="w-full grid grid-cols-1 md:grid-cols-2">
        {/* Mission (Left) */}
        <div className="p-12 bg-[#E57373] text-white">
          <h2 className={`text-4xl font-bold mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>{t('ourMission')}</h2>
          <p className={`text-lg mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>{t('missionText')}</p>
          <ul className="space-y-3">
            {t('missionPoints').map((point, index) => (
              <li key={index} className={`flex items-start ${isRTL ? 'flex-row-reverse' : ''}`}>
                <span className={`inline-block w-3 h-3 mt-2 bg-white rounded-full ${isRTL ? 'ml-3' : 'mr-3'}`}></span>
                <span className={isRTL ? 'text-right' : 'text-left'}>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* Vision (Right) */}
        <div className="p-12 bg-white text-[#0f223a]">
          <h2 className={`text-4xl font-bold mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>{t('ourVision')}</h2>
          <p className={`text-lg mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>{t('visionText')}</p>
          <ul className="space-y-3">
            {t('visionPoints').map((point, index) => (
              <li key={index} className={`flex items-start ${isRTL ? 'flex-row-reverse' : ''}`}>
                <span className={`inline-block w-3 h-3 mt-2 bg-[#0f223a] rounded-full ${isRTL ? 'ml-3' : 'mr-3'}`}></span>
                <span className={isRTL ? 'text-right' : 'text-left'}>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function OurValues({ isDarkMode, t, isRTL }) {
  // E-commerce focused values
  const values = [
    {
      title: t('customerCentricity'),
      description: t('customerCentricityDesc'),
      highlight: false
    },
    {
      title: t('trustTransparency'),
      description: t('trustTransparencyDesc'),
      highlight: true
    },
    {
      title: t('innovation'),
      description: t('innovationDesc'),
      highlight: true
    },
    {
      title: t('qualityAssurance'),
      description: t('qualityAssuranceDesc'),
      highlight: false
    }
  ];

  return (
    <section className={`w-full py-20 px-4 transition-colors duration-300 ${
      isDarkMode ? 'bg-black' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto">
        <div className={`mb-16 ${isRTL ? 'text-right' : 'text-center'}`}>
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 scroll-animate-left ${
            isDarkMode ? 'text-white' : 'text-[#E57373]'
          }`}>
            {t('valuesTitle')}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
          {/* Left: Large Image Card */}
          <div className="scroll-animate-left">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden h-full">
              <img 
                src={ourvaluesImg} 
                alt="Our Values" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: 2x2 Grid of Value Cards */}
          <div className="grid text-justify grid-cols-2 gap-6 scroll-animate-right h-full">
            {values.map((value, index) => (
              <div
                key={index}
                className={`p-6 shadow-md scroll-animate-scale flex flex-col justify-center ${
                  value.highlight
                    ? 'bg-[#E57373] text-white'
                    : 'bg-white text-gray-900'
                }`}
                style={{
                  borderTopLeftRadius: '35px',
                  borderBottomRightRadius: '35px'
                }}
              >
                <h3 className={`text-xl font-bold mb-3 ${
                  value.highlight ? 'text-white' : 'text-[#E57373]'
                }`}>
                  {value.title}
                </h3>
                <p className={`text-sm leading-relaxed ${
                  value.highlight ? 'text-white/90' : 'text-gray-900'
                }`}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatWeThink({ isDarkMode, t, isRTL }) {
  return (
    <section className={`w-full py-12 px-4 transition-colors duration-300 ${
      isDarkMode ? 'bg-black' : 'bg-white'
    }`}>
      <div className={`max-w-7xl mx-auto ${isRTL ? 'text-right' : 'text-justify'}`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left: Content */}
          <div className="flex flex-col justify-center space-y-4 scroll-animate-left">
            <div>
              <h2 className={`text-3xl md:text-4xl font-bold mb-3 leading-tight ${
                isDarkMode ? 'text-white' : 'text-[#E57373]'
              } ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('awardsTitle')}
              </h2>
              <p className={`text-base leading-relaxed ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              } ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('awardsDescription')}
              </p>
              <ul className={`list-disc mt-4 ${
                isDarkMode ? 'text-gray-300' : 'text-gray-700'
              } ${isRTL ? 'pr-6 text-right' : 'pl-6 text-left'}`}>
                {t('awardsList').map((award, index) => (
                  <li key={index}>{award}</li>
                ))}
              </ul>
            </div>
            
            {/* Removed awards and certifications cards as requested */}
          </div>

          {/* Right: Image */}
          <div className="relative w-full h-full rounded-2xl shadow-2xl overflow-hidden scroll-animate-right">
            <img 
              src={whatwethinkImg} 
              alt="What We Think" 
              className="w-full h-full object-fill hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}



function TestimonialsSection({ t, isRTL }) {
  const testimonials = [
    {
      quote: t('testimonial1Quote'),
      name: t('testimonial1Name'),
      role: t('testimonial1Role'),
      image: user1,
      rating: 5
    },
    {
      quote: t('testimonial2Quote'),
      name: t('testimonial2Name'),
      role: t('testimonial2Role'),
      image: user2,
      rating: 5
    },
    {
      quote: t('testimonial3Quote'),
      name: t('testimonial3Name'),
      role: t('testimonial3Role'),
      image: user3,
      rating: 5
    },
    {
      quote: t('testimonial4Quote'),
      name: t('testimonial4Name'),
      role: t('testimonial4Role'),
      image: user1,
      rating: 5
    },
    {
      quote: t('testimonial5Quote'),
      name: t('testimonial5Name'),
      role: t('testimonial5Role'),
      image: user2,
      rating: 5
    },
    {
      quote: t('testimonial6Quote'),
      name: t('testimonial6Name'),
      role: t('testimonial6Role'),
      image: user3,
      rating: 5
    }
  ];

  return (
    <section className="w-full py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className={`mb-16 ${isRTL ? 'text-right' : 'text-center'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('testimonialsTitle')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('testimonialsSubtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Rating Stars */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              {/* Quote */}
              <blockquote className={`text-gray-700 mb-6 leading-relaxed italic ${isRTL ? 'text-right' : 'text-left'}`}>
                "{testimonial.quote}"
              </blockquote>
              
              {/* Author */}
              <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className={`w-12 h-12 rounded-full object-cover ${isRTL ? 'ml-4' : 'mr-4'}`}
                />
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-[#26A0A2] text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection({ t, isRTL }) {
  const [counts, setCounts] = useState({
    clients: 0,
    sessions: 0,
    satisfaction: 0,
    years: 0
  });
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = React.useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            
            const duration = 2000;
            const steps = 60;
            const stepDuration = duration / steps;

            const targets = {
              clients: 5000,
              sessions: 15000,
              satisfaction: 98,
              years: 8
            };

            const intervals = {};

            Object.keys(targets).forEach(key => {
              let current = 0;
              const target = targets[key];
              const increment = target / steps;

              intervals[key] = setInterval(() => {
                current += increment;
                if (current >= target) {
                  current = target;
                  clearInterval(intervals[key]);
                }
                
                setCounts(prev => ({
                  ...prev,
                  [key]: Math.floor(current)
                }));
              }, stepDuration);
            });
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
  }, [hasAnimated]);

  const stats = [
    {
      number: counts.clients,
      suffix: "+",
      label: t('happyClients'),
      description: t('happyClientsDesc')
    },
    {
      number: counts.sessions,
      suffix: "+",
      label: t('wellnessSessions'),
      description: t('wellnessSessionsDesc')
    },
    {
      number: counts.satisfaction,
      suffix: "%",
      label: t('clientSatisfaction'),
      description: t('clientSatisfactionDesc')
    },
    {
      number: counts.years,
      suffix: "+",
      label: t('yearsExcellence'),
      description: t('yearsExcellenceDesc')
    }
  ];

  return (
    <section ref={sectionRef} className="w-full py-20 px-4 bg-[#26A0A2]">
      <div className="max-w-7xl mx-auto">
        <div className={`mb-16 ${isRTL ? 'text-right' : 'text-center'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 scroll-animate">
            {t('statsTitle')}
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto scroll-animate">
            {t('statsSubtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className={`bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 scroll-animate-scale ${isRTL ? 'text-right' : 'text-center'}`}
            >
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.number}{stat.suffix}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{stat.label}</h3>
              <p className="text-white/80 text-sm">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction({ t, isRTL }) {
  return (
    <section className="w-full py-20 px-4 bg-[#E57373]">
      <div className={`max-w-4xl mx-auto ${isRTL ? 'text-right' : 'text-center'}`}>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 scroll-animate">
          {t('ctaTitle')}
        </h2>
        <p className="text-xl text-white mb-8 leading-relaxed scroll-animate">
          {t('ctaSubtitle')}
        </p>
        <div className={`flex flex-col sm:flex-row gap-4 scroll-animate ${isRTL ? 'justify-end' : 'justify-center'}`}>
          <button className="bg-white text-[#E57373] font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            {t('ctaButton1')}
          </button>
          <button className="bg-transparent text-white font-semibold px-8 py-4 rounded-xl border-2 border-white hover:bg-white hover:text-[#E57373] transition-all duration-300">
            {t('ctaButton2')}
          </button>
        </div>
      </div>
    </section>
  );
}

// Translation objects
const translations = {
  en: {
    // Hero section
    heroTitle: "About Us",
    heroSubtitle: "Discover our journey, values, and commitment to excellence",
    
    // Growth section
    growthTitle: "Our Growth Journey",
    growthDescription: "From humble beginnings to a thriving online marketplace, our e-commerce platform has revolutionized the way customers shop for wellness and lifestyle products. We are committed to providing a seamless, secure, and enjoyable shopping experience for everyone.",
    growthPoints: [
      "Launched our online store to reach customers nationwide",
      "Expanded product categories to include health, fitness, and lifestyle essentials", 
      "Introduced fast and reliable shipping options",
      "Implemented secure payment gateways for worry-free transactions"
    ],
    
    // Mission Vision section
    ourMission: "Our Mission",
    missionText: "To provide comprehensive, reliable, and innovative e-commerce solutions that transform how businesses and customers connect, shop, and grow in today's digital landscape.",
    missionPoints: [
      "Delivering seamless and secure online shopping experiences",
      "Ensuring accessibility and affordability for all customers", 
      "Maintaining a diverse and high-quality product selection",
      "Fostering innovation and customer satisfaction"
    ],
    ourVision: "Our Vision", 
    visionText: "To democratize digital commerce and make cutting-edge online shopping accessible to everyone, empowering businesses and customers to thrive in the digital age.",
    visionPoints: [
      "A future where every business and customer can benefit from e-commerce",
      "Solving complex challenges and unlocking new opportunities",
      "Empowering innovation, growth, and success for all"
    ],
    
    // What We Think section (Awards)
    awardsTitle: "Awards & Recognition",
    awardsDescription: "We are honored to be recognized by leading organizations for our commitment to quality, customer satisfaction, and innovation in e-commerce.",
    awardsList: [
      "Best Emerging E-Commerce Brand 2023",
      "Customer Choice Award 2024", 
      "Excellence in Online Shopping Experience 2024",
      "Green Commerce Award 2025",
      "Top 100 Fastest Growing E-Commerce Startups",
      "Outstanding Customer Support Award",
      "Innovation in Digital Retail 2025", 
      "Best User Experience Design",
      "Trusted Brand in E-Commerce 2025",
      "Leader in Sustainable Business Practices"
    ],
    
    // Our Values section
    valuesTitle: "Our Values",
    customerCentricity: "Customer Centricity",
    customerCentricityDesc: "We put our customers first, ensuring a seamless, enjoyable, and personalized shopping experience every time.",
    trustTransparency: "Trust & Transparency", 
    trustTransparencyDesc: "We build trust through honest communication, secure transactions, and clear policies for all our buyers and sellers.",
    innovation: "Innovation",
    innovationDesc: "We constantly improve our platform with the latest technology to offer unique features, exclusive deals, and a modern e-commerce experience.",
    qualityAssurance: "Quality Assurance",
    qualityAssuranceDesc: "We are committed to providing only the best products and services, with strict quality checks and reliable delivery.",
    
    // Testimonials section
    testimonialsTitle: "What Our Users Say",
    testimonialsSubtitle: "Real stories from real people who have transformed their lives through our wellness programs.",
    testimonial1Quote: "The wellness programs here have completely transformed my life. I've never felt more energized and balanced. The personalized approach made all the difference!",
    testimonial1Name: "Jennifer Martinez",
    testimonial1Role: "Wellness Enthusiast",
    testimonial2Quote: "After struggling with stress and poor sleep for years, the mindfulness training and sleep therapy sessions have given me back my quality of life. I'm so grateful!",
    testimonial2Name: "David Thompson", 
    testimonial2Role: "Corporate Executive",
    testimonial3Quote: "The nutrition guidance and fitness programs are exceptional. I've achieved my health goals and learned sustainable habits that I'll carry with me forever.",
    testimonial3Name: "Sarah Williams",
    testimonial3Role: "Fitness Enthusiast",
    testimonial4Quote: "The holistic approach to wellness here is truly remarkable. They address mind, body, and spirit in a way that feels natural and effective. Highly recommended!",
    testimonial4Name: "Michael Rodriguez",
    testimonial4Role: "Yoga Practitioner",
    testimonial5Quote: "I was skeptical at first, but the results speak for themselves. My energy levels have improved dramatically, and I feel more confident than ever before.",
    testimonial5Name: "Lisa Chen",
    testimonial5Role: "Health Coach", 
    testimonial6Quote: "The community here is incredible. Everyone is supportive and the expert guidance has helped me overcome challenges I thought were impossible.",
    testimonial6Name: "Robert Johnson",
    testimonial6Role: "Wellness Seeker",
    
    // Stats section
    statsTitle: "Our Impact in Numbers",
    statsSubtitle: "Real results from real people who have transformed their lives with our wellness programs.",
    happyClients: "Happy Clients",
    happyClientsDesc: "Individuals who have transformed their lives with us",
    wellnessSessions: "Wellness Sessions", 
    wellnessSessionsDesc: "Personalized sessions delivered by our experts",
    clientSatisfaction: "Client Satisfaction",
    clientSatisfactionDesc: "Rated excellent by our community members", 
    yearsExcellence: "Years of Excellence",
    yearsExcellenceDesc: "Dedicated to wellness and community health",
    
    // Call to Action section
    ctaTitle: "Ready to Shop Smarter?",
    ctaSubtitle: "Join thousands of happy customers who trust us for quality products, exclusive deals, and a seamless online shopping experience. Discover the best in health, wellness, and lifestyle essentials—all in one place!",
    ctaButton1: "Start Shopping",
    ctaButton2: "Contact Support"
  },
  ar: {
    // Hero section
    heroTitle: "من نحن",
    heroSubtitle: "اكتشف رحلتنا وقيمنا والتزامنا بالتميز",
    
    // Growth section
    growthTitle: "رحلة نمونا",
    growthDescription: "من البدايات المتواضعة إلى سوق مزدهر عبر الإنترنت، أحدثت منصة التجارة الإلكترونية لدينا ثورة في طريقة تسوق العملاء للمنتجات الصحية ومنتجات نمط الحياة. نحن ملتزمون بتوفير تجربة تسوق سلسة وآمنة وممتعة للجميع.",
    growthPoints: [
      "أطلقنا متجرنا عبر الإنترنت للوصول إلى العملاء في جميع أنحاء البلاد",
      "وسعنا فئات المنتجات لتشمل أساسيات الصحة واللياقة البدنية ونمط الحياة",
      "قدمنا خيارات شحن سريعة وموثوقة", 
      "نفذنا بوابات دفع آمنة للمعاملات الخالية من القلق"
    ],
    
    // Mission Vision section
    ourMission: "مهمتنا",
    missionText: "تقديم حلول تجارة إلكترونية شاملة وموثوقة ومبتكرة تحول طريقة تواصل الشركات والعملاء والتسوق والنمو في المشهد الرقمي اليوم.",
    missionPoints: [
      "تقديم تجارب تسوق سلسة وآمنة عبر الإنترنت",
      "ضمان إمكانية الوصول والقدرة على تحمل التكلفة لجميع العملاء",
      "الحفاظ على مجموعة متنوعة وعالية الجودة من المنتجات",
      "تعزيز الابتكار ورضا العملاء"
    ],
    ourVision: "رؤيتنا",
    visionText: "لإضفاء الطابع الديمقراطي على التجارة الرقمية وجعل التسوق المتطور عبر الإنترنت في متناول الجميع، وتمكين الشركات والعملاء من الازدهار في العصر الرقمي.",
    visionPoints: [
      "مستقبل حيث يمكن لكل شركة وعميل الاستفادة من التجارة الإلكترونية",
      "حل التحديات المعقدة وفتح فرص جديدة", 
      "تمكين الابتكار والنمو والنجاح للجميع"
    ],
    
    // What We Think section (Awards)
    awardsTitle: "الجوائز والتقدير",
    awardsDescription: "نتشرف بالاعتراف من قبل المنظمات الرائدة لالتزامنا بالجودة ورضا العملاء والابتكار في التجارة الإلكترونية.",
    awardsList: [
      "أفضل علامة تجارية إلكترونية ناشئة 2023",
      "جائزة اختيار العملاء 2024",
      "التميز في تجربة التسوق عبر الإنترنت 2024", 
      "جائزة التجارة الخضراء 2025",
      "أفضل 100 شركة ناشئة في التجارة الإلكترونية الأسرع نمواً",
      "جائزة دعم العملاء المتميز",
      "الابتكار في التجارة الرقمية 2025",
      "أفضل تصميم تجربة المستخدم", 
      "علامة تجارية موثوقة في التجارة الإلكترونية 2025",
      "رائد في الممارسات التجارية المستدامة"
    ],
    
    // Our Values section
    valuesTitle: "قيمنا",
    customerCentricity: "التركيز على العملاء",
    customerCentricityDesc: "نضع عملاءنا في المقدمة، مما يضمن تجربة تسوق سلسة وممتعة وشخصية في كل مرة.",
    trustTransparency: "الثقة والشفافية",
    trustTransparencyDesc: "نبني الثقة من خلال التواصل الصادق والمعاملات الآمنة والسياسات الواضحة لجميع المشترين والبائعين لدينا.",
    innovation: "الابتكار", 
    innovationDesc: "نحسن منصتنا باستمرار بأحدث التقنيات لتقديم ميزات فريدة وصفقات حصرية وتجربة تجارة إلكترونية حديثة.",
    qualityAssurance: "ضمان الجودة",
    qualityAssuranceDesc: "نحن ملتزمون بتقديم أفضل المنتجات والخدمات فقط، مع فحوصات جودة صارمة وتسليم موثوق.",
    
    // Testimonials section
    testimonialsTitle: "ما يقوله مستخدمونا",
    testimonialsSubtitle: "قصص حقيقية من أشخاص حقيقيين غيروا حياتهم من خلال برامج العافية لدينا.",
    testimonial1Quote: "لقد غيرت برامج العافية هنا حياتي بالكامل. لم أشعر قط بمزيد من الطاقة والتوازن. النهج الشخصي أحدث كل الفرق!",
    testimonial1Name: "جينيفر مارتينيز", 
    testimonial1Role: "متحمس للعافية",
    testimonial2Quote: "بعد صراعي مع الإجهاد وضعف النوم لسنوات، أعطتني جلسات التدريب على اليقظة الذهنية والعلاج بالنوم جودة حياتي مرة أخرى. أنا ممتن جداً!",
    testimonial2Name: "ديفيد تومسون",
    testimonial2Role: "مدير تنفيذي للشركة",
    testimonial3Quote: "إرشادات التغذية وبرامج اللياقة البدنية استثنائية. لقد حققت أهدافي الصحية وتعلمت عادات مستدامة سأحملها معي إلى الأبد.",
    testimonial3Name: "سارة ويليامز",
    testimonial3Role: "متحمس للياقة البدنية",
    testimonial4Quote: "النهج الشمولي للعافية هنا رائع حقاً. يتعاملون مع العقل والجسد والروح بطريقة تبدو طبيعية وفعالة. أوصي به بشدة!",
    testimonial4Name: "مايكل رودريجيز",
    testimonial4Role: "ممارس يوغا",
    testimonial5Quote: "كنت متشككاً في البداية، لكن النتائج تتحدث عن نفسها. تحسنت مستويات طاقتي بشكل كبير، وأشعر بثقة أكثر من أي وقت مضى.",
    testimonial5Name: "ليزا تشين",
    testimonial5Role: "مدرب صحي",
    testimonial6Quote: "المجتمع هنا لا يصدق. الجميع داعم والإرشاد المتخصص ساعدني في التغلب على تحديات اعتقدت أنها مستحيلة.",
    testimonial6Name: "روبرت جونسون",
    testimonial6Role: "باحث عن العافية",
    
    // Stats section
    statsTitle: "تأثيرنا بالأرقام",
    statsSubtitle: "نتائج حقيقية من أشخاص حقيقيين غيروا حياتهم ببرامج العافية لدينا.",
    happyClients: "عملاء سعداء",
    happyClientsDesc: "أفراد غيروا حياتهم معنا",
    wellnessSessions: "جلسات العافية",
    wellnessSessionsDesc: "جلسات شخصية يقدمها خبراؤنا",
    clientSatisfaction: "رضا العملاء", 
    clientSatisfactionDesc: "مصنف كممتاز من قبل أعضاء مجتمعنا",
    yearsExcellence: "سنوات من التميز",
    yearsExcellenceDesc: "مكرسة للعافية وصحة المجتمع",
    
    // Call to Action section
    ctaTitle: "مستعد للتسوق الذكي؟",
    ctaSubtitle: "انضم إلى آلاف العملاء السعداء الذين يثقون بنا للحصول على منتجات عالية الجودة وصفقات حصرية وتجربة تسوق سلسة عبر الإنترنت. اكتشف الأفضل في الصحة والعافية وأساسيات نمط الحياة - كل ذلك في مكان واحد!",
    ctaButton1: "ابدأ التسوق",
    ctaButton2: "اتصل بالدعم"
  },
  he: {
    // Hero section
    heroTitle: "אודותינו",
    heroSubtitle: "גלו את המסע, הערכים והמחויבות למצוינות שלנו",
    
    // Growth section  
    growthTitle: "מסע הצמיחה שלנו",
    growthDescription: "מהתחלות צנועות לשוק מקוון משגשג, פלטפורמת המסחר האלקטרוני שלנו חוללה מהפכה באופן שבו לקוחות קונים מוצרי בריאות ואורח חיים. אנו מחויבים לספק חוויית קנייה חלקה, בטוחה ומהנה לכולם.",
    growthPoints: [
      "השקנו את החנות המקוונת שלנו כדי להגיע ללקוחות בכל הארץ",
      "הרחבנו קטגוריות מוצרים כך שיכללו יסודות בריאות, כושר ואורח חיים",
      "הצגנו אפשרויות משלוח מהירות ואמינות", 
      "יישמנו שערי תשלום מאובטחים למען עסקאות ללא דאגות"
    ],
    
    // Mission Vision section
    ourMission: "המשימה שלנו", 
    missionText: "לספק פתרונות מסחר אלקטרוני מקיפים, אמינים וחדשניים המשנים את האופן שבו עסקים ולקוחות מתחברים, קונים וצומחים בנוף הדיגיטלי של היום.",
    missionPoints: [
      "מתן חוויות קנייה חלקות ובטוחות ברשת",
      "הבטחת נגישות ויכולת העמידה בעלויות לכל הלקוחים",
      "שמירה על מבחר מוצרים מגוון ואיכותי", 
      "טיפוח חדשנות ושביעות רצון לקוחות"
    ],
    ourVision: "החזון שלנו",
    visionText: "לדמוקרטיזציה של המסחר הדיגיטלי ולהפוך קנייה מתקדמת ברשת לנגישה לכולם, להעצים עסקים ולקוחות לשגשג בעידן הדיגיטלי.",
    visionPoints: [
      "עתיד שבו כל עסק ולקוח יכול להפיק תועלת ממסחר אלקטרוני",
      "פתרון אתגרים מורכבים ופתיחת הזדמנויות חדשות",
      "העצמת חדשנות, צמיחה והצלחה לכולם"
    ],
    
    // What We Think section (Awards)
    awardsTitle: "פרסים והכרה", 
    awardsDescription: "אנו מתכבדים להיות מוכרים על ידי ארגונים מובילים על המחויבות שלנו לאיכות, שביעות רצון לקוחות וחדשנות במסחר אלקטרוני.",
    awardsList: [
      "מותג המסחר האלקטרוני הצומח הטוב ביותר 2023",
      "פרס בחירת הלקוחות 2024",
      "מצוינות בחוויית קנייה מקוונת 2024",
      "פרס המסחר הירוק 2025", 
      "100 הסטארט-אפים הצומחים ביותר במסחר אלקטרוני",
      "פרס תמיכת לקוחות מצוינת",
      "חדשנות במסחר דיגיטלי 2025",
      "עיצוב חוויית משתמש הטוב ביותר",
      "מותג אמין במסחר אלקטרוני 2025",
      "מוביל בשיטות עסקיות ברות-קיימא"
    ],
    
    // Our Values section
    valuesTitle: "הערכים שלנו",
    customerCentricity: "מיקוד בלקוח",
    customerCentricityDesc: "אנחנו שמים את הלקוחות שלנו במקום הראשון, מבטיחים חוויית קנייה חלקה, מהנה ומותאמת אישית בכל פעם.",
    trustTransparency: "אמון ושקיפות",
    trustTransparencyDesc: "אנו בונים אמון באמצעות תקשורת כנה, עסקאות בטוחות ומדיניות ברורה לכל הקונים והמוכרים שלנו.",
    innovation: "חדשנות",
    innovationDesc: "אנו משפרים את הפלטפורמה שלנו באופן תמידי עם הטכנולוגיה החדישה ביותר כדי להציע תכונות ייחודיות, מבצעים בלעדיים וחוויית מסחר אלקטרוני מודרנית.",
    qualityAssurance: "הבטחת איכות", 
    qualityAssuranceDesc: "אנו מחויבים לספק רק את המוצרים והשירותים הטובים ביותר, עם בדיקות איכות קפדניות ומשלוח אמין.",
    
    // Testimonials section
    testimonialsTitle: "מה המשתמשים שלנו אומרים",
    testimonialsSubtitle: "סיפורים אמיתיים מאנשים אמיתיים ששינו את חייהם באמצעות תוכניות הבריאות שלנו.",
    testimonial1Quote: "תוכניות הבריאות כאן שינו את חיי לחלוטין. מעולם לא הרגשתי יותר אנרגטי ומאוזן. הגישה האישית עשתה את כל ההבדל!",
    testimonial1Name: "ג'ניפר מרטינז",
    testimonial1Role: "חובב בריאות", 
    testimonial2Quote: "אחרי שנים של מאבק עם מתח ושינה לקויה, מפגשי האימון לתשומת לב והטיפול בשינה החזירו לי את איכות החיים. אני כל כך אסיר תודה!",
    testimonial2Name: "דיוויד תומפסון",
    testimonial2Role: "מנהל חברה",
    testimonial3Quote: "ההדרכה התזונתית ותוכניות הכושר יוצאות דופן. השגתי את יעדי הבריאות שלי ולמדתי הרגלים ברי-קיימא שאישא איתי לנצח.",
    testimonial3Name: "שרה וויליאמס",
    testimonial3Role: "חובב כושר",
    testimonial4Quote: "הגישה ההוליסטית לבריאות כאן באמת יוצאת דופן. הם מטפלים בנפש, גוף ורוח באופן שמרגיש טבעי ויעיל. מומלץ בחום!",
    testimonial4Name: "מייקל רודריגז",
    testimonial4Role: "מתרגל יוגה",
    testimonial5Quote: "הייתי ספקן בהתחלה, אבל התוצאות מדברות בעד עצמן. רמות האנרגיה שלי השתפרו באופן דרמטי, ואני מרגיש בטוח יותר מאי פעם.",
    testimonial5Name: "ליזה צ'ן",
    testimonial5Role: "מאמן בריאות",
    testimonial6Quote: "הקהילה כאן מדהימה. כולם תומכים וההדרכה המומחית עזרה לי להתגבר על אתגרים שחשבתי שהם בלתי אפשריים.", 
    testimonial6Name: "רוברט ג'ונסון",
    testimonial6Role: "מחפש בריאות",
    
    // Stats section
    statsTitle: "ההשפעה שלנו במספרים",
    statsSubtitle: "תוצאות אמיתיות מאנשים אמיתיים ששינו את חייהם עם תוכניות הבריאות שלנו.",
    happyClients: "לקוחות מרוצים",
    happyClientsDesc: "אנשים ששינו את חייהם איתנו", 
    wellnessSessions: "מפגשי בריאות",
    wellnessSessionsDesc: "מפגשים אישיים הניתנים על ידי המומחים שלנו",
    clientSatisfaction: "שביעות רצון לקוחות",
    clientSatisfactionDesc: "מדורג מצוין על ידי חברי הקהילה שלנו",
    yearsExcellence: "שנים של מצוינות", 
    yearsExcellenceDesc: "מוקדש לבריאות ובריאות הקהילה",
    
    // Call to Action section  
    ctaTitle: "מוכנים לקנות חכם יותר?",
    ctaSubtitle: "הצטרפו לאלפי לקוחות מרוצים שסומכים עלינו למוצרים איכותיים, מבצעים בלעדיים וחוויית קנייה חלקה ברשת. גלו את הטוב ביותר בבריאות, רווחה ויסודות אורח חיים - הכל במקום אחד!",
    ctaButton1: "התחל קנייה", 
    ctaButton2: "צור קשר עם תמיכה"
  }
};

export default function About() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  // Language and RTL state
  const [currentLangCode, setCurrentLangCode] = useState('en');
  const [isRTL, setIsRTL] = useState(false);

  // Scroll to top when component mounts
  useScrollToTop();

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
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    // Observe all elements with scroll animation classes
    const animatedElements = document.querySelectorAll(
      '.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale'
    );
    
    animatedElements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      animatedElements.forEach((el) => {
        observer.unobserve(el);
      });
    };
  }, []);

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

  const containerClasses = "min-h-screen transition-colors duration-300 " + 
    (isDarkMode ? 'bg-gray-900' : 'bg-white') + " " + 
    (isRTL ? 'rtl' : 'ltr');

  return (
    <div 
      className={containerClasses}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Header />
      <AboutHero t={t} isRTL={isRTL} />
      <OurGrowthThroughYears isDarkMode={isDarkMode} t={t} isRTL={isRTL} />
      <MissionVision isDarkMode={isDarkMode} t={t} isRTL={isRTL} />
      <WhatWeThink isDarkMode={isDarkMode} t={t} isRTL={isRTL} />

      <OurValues isDarkMode={isDarkMode} t={t} isRTL={isRTL} />
       <CallToAction t={t} isRTL={isRTL} />
      <Footer />
    </div>
  );
} 