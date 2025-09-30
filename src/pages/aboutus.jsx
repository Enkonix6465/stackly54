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
`;

// Inject styles into document head
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = customStyles;
  document.head.appendChild(styleSheet);
}

function AboutHero() {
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
          <span className={`text-white transition-all duration-1000 ease-out delay-200 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
          }`}>About </span>
          <span className={`text-[#B16B6B] transition-all duration-1000 ease-out delay-400 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
          }`}>Us</span>
        </h1>
        <p className={`text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 ease-out delay-600 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          Welcome to our e-commerce platform—your destination for the best wellness products, exclusive combo deals, and unbeatable offers! Shop with confidence, enjoy fast delivery, and experience a seamless online shopping journey designed for your healthy lifestyle.
        </p>
      </div>
    </section>
  );
}

function OurGrowthThroughYears({ isDarkMode }) {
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
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-all duration-1000 ease-out delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'} ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>Our  Growth Journey</h2>
          <p className={`text-xl max-w-3xl transition-all duration-1000 ease-out delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'} ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            From humble beginnings to a thriving online marketplace, our e-commerce platform has revolutionized the way customers shop for wellness and lifestyle products. We are committed to providing a seamless, secure, and enjoyable shopping experience for everyone.
          </p>
          <ul className="list-disc pl-6 mt-6 text-xl text-gray-600">
            <li>Launched our online store to reach customers nationwide</li>
            <li>Expanded product categories to include health, fitness, and lifestyle essentials</li>
            <li>Introduced fast and reliable shipping options</li>
            <li>Implemented secure payment gateways for worry-free transactions</li>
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

function MissionVision({ isDarkMode }) {
  return (
    <section className="w-full py-0 px-0">
      <div className="w-full grid grid-cols-1 md:grid-cols-2">
        {/* Mission (Left) */}
        <div className="p-12 bg-[#E57373] text-white">
          <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg mb-6">To provide comprehensive, reliable, and innovative e-commerce solutions that transform how businesses and customers connect, shop, and grow in today's digital landscape.</p>
          <ul className="space-y-3">
            <li className="flex items-start"><span className="inline-block w-3 h-3 mt-2 mr-3 bg-white rounded-full"></span>Delivering seamless and secure online shopping experiences</li>
            <li className="flex items-start"><span className="inline-block w-3 h-3 mt-2 mr-3 bg-white rounded-full"></span>Ensuring accessibility and affordability for all customers</li>
            <li className="flex items-start"><span className="inline-block w-3 h-3 mt-2 mr-3 bg-white rounded-full"></span>Maintaining a diverse and high-quality product selection</li>
            <li className="flex items-start"><span className="inline-block w-3 h-3 mt-2 mr-3 bg-white rounded-full"></span>Fostering innovation and customer satisfaction</li>
          </ul>
        </div>
        {/* Vision (Right) */}
        <div className="p-12 bg-white text-[#0f223a]">
          <h2 className="text-4xl font-bold mb-6">Our Vision</h2>
          <p className="text-lg mb-6">To democratize digital commerce and make cutting-edge online shopping accessible to everyone, empowering businesses and customers to thrive in the digital age.</p>
          <ul className="space-y-3">
            <li className="flex items-start"><span className="inline-block w-3 h-3 mt-2 mr-3 bg-[#0f223a] rounded-full"></span>A future where every business and customer can benefit from e-commerce</li>
            <li className="flex items-start"><span className="inline-block w-3 h-3 mt-2 mr-3 bg-[#0f223a] rounded-full"></span>Solving complex challenges and unlocking new opportunities</li>
            <li className="flex items-start"><span className="inline-block w-3 h-3 mt-2 mr-3 bg-[#0f223a] rounded-full"></span>Empowering innovation, growth, and success for all</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function OurValues({ isDarkMode }) {
  // E-commerce focused values
  const values = [
    {
      title: "Customer Centricity",
      description: "We put our customers first, ensuring a seamless, enjoyable, and personalized shopping experience every time.",
      highlight: false
    },
    {
      title: "Trust & Transparency",
      description: "We build trust through honest communication, secure transactions, and clear policies for all our buyers and sellers.",
      highlight: true
    },
    {
      title: "Innovation",
      description: "We constantly improve our platform with the latest technology to offer unique features, exclusive deals, and a modern e-commerce experience.",
      highlight: true
    },
    {
      title: "Quality Assurance",
      description: "We are committed to providing only the best products and services, with strict quality checks and reliable delivery.",
      highlight: false
    }
  ];

  return (
    <section className={`w-full py-20 px-4 transition-colors duration-300 ${
      isDarkMode ? 'bg-black' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 scroll-animate-left ${
            isDarkMode ? 'text-white' : 'text-[#E57373]'
          }`}>
            Our Values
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

function WhatWeThink({ isDarkMode }) {
  return (
    <section className={`w-full py-12 px-4 transition-colors duration-300 ${
      isDarkMode ? 'bg-black' : 'bg-white'
    }`}>
      <div className="max-w-7xl text-justify mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left: Content */}
          <div className="flex flex-col justify-center space-y-4 scroll-animate-left">
            <div>
              <h2 className={`text-3xl md:text-4xl font-bold mb-3 leading-tight ${
                isDarkMode ? 'text-white' : 'text-[#E57373]'
              }`}>
                Awards & Recognition
              </h2>
              <p className={`text-base leading-relaxed ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                We are honored to be recognized by leading organizations for our commitment to quality, customer satisfaction, and innovation in e-commerce.
              </p>
              <ul className={`list-disc pl-6 mt-4 ${
                isDarkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <li>Best Emerging E-Commerce Brand 2023</li>
                <li>Customer Choice Award 2024</li>
                <li>Excellence in Online Shopping Experience 2024</li>
                <li>Green Commerce Award 2025</li>
                <li>Top 100 Fastest Growing E-Commerce Startups</li>
                <li>Outstanding Customer Support Award</li>
                <li>Innovation in Digital Retail 2025</li>
                <li>Best User Experience Design</li>
                <li>Trusted Brand in E-Commerce 2025</li>
                <li>Leader in Sustainable Business Practices</li>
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

function WhatMakesUsUnique({ isDarkMode }) {
  const uniqueFeatures = [
    {
      title: "Holistic Wellness Integration",
      description: "We seamlessly integrate physical, mental, and spiritual wellness practices, creating a comprehensive approach that addresses the complete person rather than isolated symptoms.",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      )
    },
    {
      title: "AI-Powered Personalization",
      description: "Our advanced AI technology creates truly personalized wellness plans that adapt to your progress, preferences, and lifestyle changes in real-time for optimal results.",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      )
    },
    {
      title: "Expert-Led Community",
      description: "Access to certified wellness experts, nutritionists, and fitness professionals who provide ongoing support and guidance throughout your wellness transformation journey.",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/>
        </svg>
      )
    }
  ];

}

function TestimonialsSection() {
  const testimonials = [
    {
      quote: "The wellness programs here have completely transformed my life. I've never felt more energized and balanced. The personalized approach made all the difference!",
      name: "Jennifer Martinez",
      role: "Wellness Enthusiast",
      image: user1,
      rating: 5
    },
    {
      quote: "After struggling with stress and poor sleep for years, the mindfulness training and sleep therapy sessions have given me back my quality of life. I'm so grateful!",
      name: "David Thompson",
      role: "Corporate Executive",
      image: user2,
      rating: 5
    },
    {
      quote: "The nutrition guidance and fitness programs are exceptional. I've achieved my health goals and learned sustainable habits that I'll carry with me forever.",
      name: "Sarah Williams",
      role: "Fitness Enthusiast",
      image: user3,
      rating: 5
    },
    {
      quote: "The holistic approach to wellness here is truly remarkable. They address mind, body, and spirit in a way that feels natural and effective. Highly recommended!",
      name: "Michael Rodriguez",
      role: "Yoga Practitioner",
      image: user1,
      rating: 5
    },
    {
      quote: "I was skeptical at first, but the results speak for themselves. My energy levels have improved dramatically, and I feel more confident than ever before.",
      name: "Lisa Chen",
      role: "Health Coach",
      image: user2,
      rating: 5
    },
    {
      quote: "The community here is incredible. Everyone is supportive and the expert guidance has helped me overcome challenges I thought were impossible.",
      name: "Robert Johnson",
      role: "Wellness Seeker",
      image: user3,
      rating: 5
    }
  ];

  return (
    <section className="w-full py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Our Users Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories from real people who have transformed their lives through our wellness programs.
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
              <blockquote className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </blockquote>
              
              {/* Author */}
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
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

function StatsSection() {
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
      label: "Happy Clients",
      description: "Individuals who have transformed their lives with us"
    },
    {
      number: counts.sessions,
      suffix: "+",
      label: "Wellness Sessions",
      description: "Personalized sessions delivered by our experts"
    },
    {
      number: counts.satisfaction,
      suffix: "%",
      label: "Client Satisfaction",
      description: "Rated excellent by our community members"
    },
    {
      number: counts.years,
      suffix: "+",
      label: "Years of Excellence",
      description: "Dedicated to wellness and community health"
    }
  ];

  return (
    <section ref={sectionRef} className="w-full py-20 px-4 bg-[#26A0A2]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 scroll-animate">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto scroll-animate">
            Real results from real people who have transformed their lives with our wellness programs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 scroll-animate-scale"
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

function CallToAction() {
  return (
    <section className="w-full py-20 px-4 bg-[#E57373]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 scroll-animate">
          Ready to Shop Smarter?
        </h2>
        <p className="text-xl text-white mb-8 leading-relaxed scroll-animate">
          Join thousands of happy customers who trust us for quality products, exclusive deals, and a seamless online shopping experience. Discover the best in health, wellness, and lifestyle essentials—all in one place!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center scroll-animate">
          <button className="bg-white text-[#E57373] font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Start Shopping
          </button>
          <button className="bg-transparent text-white font-semibold px-8 py-4 rounded-xl border-2 border-white hover:bg-white hover:text-[#E57373] transition-all duration-300">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  const [isDarkMode, setIsDarkMode] = useState(false);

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

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Header />
      <AboutHero />
      <OurGrowthThroughYears isDarkMode={isDarkMode} />
      <MissionVision isDarkMode={isDarkMode} />
      <WhatWeThink isDarkMode={isDarkMode} />
      <WhatMakesUsUnique isDarkMode={isDarkMode} />
      <OurValues isDarkMode={isDarkMode} />
      <CallToAction />
      <Footer />
    </div>
  );
} 