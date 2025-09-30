import React, { useState } from "react";
import howitworks from '../assets/howitworks1.mov';
import assistantImg from '../assets/assistant.png';
function ShoppingAssistantSection({ isDarkMode }) {
  const questions = [
    {
      id: 'style',
      question: 'What is your preferred style?',
      options: ['Modern', 'Classic', 'Trendy', 'Minimal']
    },
    {
      id: 'budget',
      question: 'What is your budget range?',
      options: ['Under $50', '$50-$200', '$200-$500', 'No Limit']
    },
    {
      id: 'need',
      question: 'What are you shopping for today?',
      options: ['Electronics', 'Fashion', 'Beauty', 'Furniture', 'Sports', 'Books']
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
        <div>
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{color: '#E57373'}}>
              Your Personal Shopping Assistant
            </h2>
            <p className={`text-xl max-w-2xl ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Not sure what to buy? Our smart assistant recommends products tailored just for you — based on your style, preferences, and browsing history.</p>
          </div>
          {!showSuggestions ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              {questions.map(q => (
                <div key={q.id}>
                  <div className="text-lg font-semibold mb-4" style={{color: isDarkMode ? '#fff' : '#222'}}>{q.question}</div>
                  <div className="flex flex-wrap gap-4">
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
              <div className="text-center pt-4">
                <button
                  type="submit"
                  className="bg-[#E57373] text-white font-semibold px-8 py-3 rounded-xl shadow hover:bg-[#d45d5d] transition-all duration-300"
                  disabled={Object.keys(answers).length < questions.length}
                >
                  Show My Recommendations
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-6" style={{color: '#E57373'}}>Your Personalized Picks</h3>
              <ul className="list-disc list-inside flex flex-col items-center gap-4 mb-8">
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
                Start Over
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

function ServicesHero() {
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
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className={`text-5xl md:text-7xl font-bold mb-6 leading-tight text-white transition-all duration-1000 ease-out ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          Discover Our Products
        </h1>
        <p className={`text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-8 transition-all duration-1000 ease-out delay-300 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          Shop a wide range of quality products, enjoy exclusive deals, and experience fast, secure delivery—all in one place.
        </p>
        <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 ease-out delay-500 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          <button 
            onClick={scrollToServices}
            className="bg-white text-[#E57373] font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Explore Products
          </button>
          <button 
            onClick={navigateToContact}
            className="bg-transparent text-white font-semibold px-8 py-4 rounded-xl border-2 border-white hover:bg-white hover:text-[#E57373] transition-all duration-300">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}

// Our Products Section (E-commerce)
function OurProducts({ isDarkMode }) {
  const { elementRef, isVisible } = useScrollAnimation(0.3, 200);
  // Example images, replace with your own assets if available
  const products = [
    {
      title: 'Electronics',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
      description: 'Latest gadgets, smartphones, laptops, and more.'
    },
    {
      title: 'Fashion',
      image: fashion,
      description: 'Trendy clothing, shoes, and accessories for all.'
    },
    {
      title: 'Beauty',
      image:  beauty,
      description: 'Cosmetics, skincare, and personal care essentials.'
    },
    {
      title: 'Furniture',
      image: furniture,
      description: 'Modern and classic furniture for every space.'
    },
    {
      title: 'Sport',
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=80',
      description: 'Sportswear, equipment, and accessories.'
    },
    {
      title: 'Books',
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80',
      description: 'Bestsellers, classics, and educational books.'
    },
  ];

  return (
    <section ref={elementRef} id="our-products" className={`w-full py-20 px-4 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}> 
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>Our Products</h2>
          <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Browse our top categories and discover something for everyone.</p>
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
                <div className="relative z-10 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{product.title}</h3>
                  <p className="text-white text-base mb-4">{product.description}</p>
                  <button className="bg-white text-[#E57373] font-semibold px-5 py-2 rounded-lg shadow hover:bg-[#E57373] hover:text-white transition">View More</button>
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
function WhyChooseUs({ isDarkMode }) {
  const reasons = [
    {
      title: "Wide Product Selection",
      description: "Shop from a huge variety of categories including electronics, fashion, beauty, furniture, sports, and books—all in one place."
    },
    {
      title: "Best Prices & Deals",
      description: "Enjoy competitive pricing, exclusive discounts, and regular sales to get the best value for your money."
    },
    {
      title: "Fast & Secure Delivery",
      description: "Experience quick, reliable shipping and secure packaging, ensuring your orders arrive safely and on time."
    },
    {
      title: "Trusted by Thousands",
      description: "Join a growing community of happy customers who love our quality products and excellent customer service."
    }
  ];
  return (
    <section className={`w-full py-20 px-4 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#E57373' }}>Why Choose Us</h2>
          <p className={`text-xl max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Discover what sets us apart and why our clients trust us for their health and wellness journey.</p>
        </div>
        <div className="grid grid-cols-1 text-justify md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div key={index} className={`rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
              <div className="p-6">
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

function CTASection({ isDarkMode }) {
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
      <div className="max-w-7xl mx-auto text-center">
        <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
          isDarkMode ? 'text-white' : 'text-[#E57373]'
        }`}>
          Ready to Shop Amazing Deals?
        </h2>
        <p className={`text-xl max-w-3xl mx-auto mb-8 ${
          isDarkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          Discover exclusive offers, top brands, and fast delivery on thousands of products. Start your seamless shopping experience now!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={scrollToServices}
            className="bg-[#E57373] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#d45d5d] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Browse Products
          </button>
          <button 
            onClick={navigateToContact}
            className="bg-transparent text-[#E57373] font-semibold px-8 py-4 rounded-xl border-2 border-[#E57373] hover:bg-[#E57373] hover:text-white transition-all duration-300">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  // Scroll to top when component mounts
  useScrollToTop();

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

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Header />
      <ServicesHero />
  <OurProducts isDarkMode={isDarkMode} />
   <ProcessOverview isDarkMode={isDarkMode} />
    <WhyChooseUs isDarkMode={isDarkMode} />

  <ShoppingAssistantSection isDarkMode={isDarkMode} />
  <CTASection isDarkMode={isDarkMode} />
      <Footer />
    </div>
  );
} 