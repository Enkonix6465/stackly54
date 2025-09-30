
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

    window.addEventListener('darkModeChanged', handleDarkModeChange);
    return () => window.removeEventListener('darkModeChanged', handleDarkModeChange);
  }, []);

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

  const quizQuestions = [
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
  ];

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

  const shoppingTips = [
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
  ];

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
    <div className={`min-h-screen ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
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
            E-Commerce Blog
          </h1>
          <p className={`text-xl md:text-2xl max-w-3xl mx-auto transition-all duration-1000 ease-out delay-300 animate-fade-in-up-delay-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Explore shopping tips, product reviews, deals, and the latest trends to make your online shopping experience smarter and more enjoyable.
          </p>
        </div>
                 {/* Customer Testimonials Section */}
                 <div className="mt-20">
                   <h2 className={`text-3xl font-bold text-center mb-12 ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>Latest Deals & Offers</h2>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                     {/* Deal 1 */}
                     <div className={`rounded-xl shadow-lg bg-white p-8 flex flex-col items-center ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                       <img src="https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?auto=format&fit=crop&w=400&q=80" alt="Flash Sale" className="w-full h-32 object-cover rounded-lg mb-4" />
                       <h3 className="font-semibold text-[#E57373] mb-2">Flash Sale: Up to 50% Off</h3>
                       <p className="text-gray-600 text-center mb-2">Hurry! Limited-time discounts on electronics, fashion, and more. Shop your favorites before they're gone.</p>
                       <span className="inline-block bg-[#E57373]/10 text-[#E57373] px-3 py-1 rounded-full text-xs font-medium mb-2">Ends in 12h</span>
                       <a href="#" className="text-[#E57373] font-medium mt-2">Shop Now &rarr;</a>
                     </div>
                     {/* Deal 2 */}
                     <div className={`rounded-xl shadow-lg bg-white p-8 flex flex-col items-center ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                       <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" alt="Bundle Offer" className="w-full h-32 object-cover rounded-lg mb-4" />
                       <h3 className="font-semibold text-[#E57373] mb-2">Bundle & Save</h3>
                       <p className="text-gray-600 text-center mb-2">Buy 2 or more select products and get an extra 20% off. Perfect for gifting or stocking up!</p>
                       <span className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium mb-2">Online Exclusive</span>
                       <a href="#" className="text-[#E57373] font-medium mt-2">View Bundles &rarr;</a>
                     </div>
                     {/* Deal 3 */}
                     <div className={`rounded-xl shadow-lg bg-white p-8 flex flex-col items-center ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                       <img src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80" alt="Free Shipping" className="w-full h-32 object-cover rounded-lg mb-4" />
                       <h3 className="font-semibold text-[#E57373] mb-2">Free Shipping Weekend</h3>
                       <p className="text-gray-600 text-center mb-2">Enjoy free shipping on all orders this weekend only. No minimum purchase required!</p>
                       <span className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-medium mb-2">This Weekend</span>
                       <a href="#" className="text-[#E57373] font-medium mt-2">Learn More &rarr;</a>
                     </div>
                   </div>
                 </div>
      </section>
      

      {/* Section 2 - Featured Articles */}
      <section className={`w-full py-16 px-4 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-3xl font-bold text-center mb-12 transition-all duration-1000 ease-out animate-fade-in-up ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>
            Featured Articles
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
                  5 Must-Have Products from Our Latest Arrivals
                </h3>
                <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Discover the hottest new products in our store and why customers are loving them!
                </p>
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-[#E57373]/10 rounded-full flex items-center justify-center mr-3">
                    <span className="text-[#E57373] text-sm font-bold">E</span>
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Ecom Team</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>2d ago • 4 min read</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/article/new-arrivals')}
                  className="text-[#E57373] font-semibold hover:text-[#E57373]/80 transition-colors"
                >
                  Read More →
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
                  The Ultimate Guide to Smart Online Shopping
                </h3>
                <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Tips and tricks to help you save money, find the best deals, and shop with confidence.
                </p>
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-purple-600 text-sm font-bold">A</span>
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Alex Smith</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>1d ago • 6 min read</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/article/shopping-guide')}
                  className="text-[#E57373] font-semibold hover:text-[#E57373]/80 transition-colors"
                >
                  Read More →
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
                  Top 10 Best Sellers: What Everyone is Buying Right Now
                </h3>
                <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  See which products are trending and why they’re customer favorites this month.
                </p>
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-orange-600 text-sm font-bold">C</span>
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Customer Care</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>3d ago • 5 min read</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/article/best-sellers')}
                  className="text-[#E57373] font-semibold hover:text-[#E57373]/80 transition-colors"
                >
                  Read More →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* Section 3 - Workout Comparison */}
      <section className={`w-full py-16 px-4 ${isDarkMode ? 'bg-[#E57373]' : 'bg-[#E57373]/10'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-3xl font-bold text-center mb-12 ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>Compare Popular Products</h2>
          <p className={`text-lg text-center mb-12 max-w-3xl mx-auto ${isDarkMode ? 'text-gray-200' : 'text-[#E57373]/80'}`}>See how our best-selling products stack up to help you choose the right one for your needs.</p>
          <div className="overflow-x-auto">
            <div className={`rounded-xl shadow-lg overflow-hidden ${isDarkMode ? 'bg-black' : 'bg-white'}`}> 
              <div className="min-w-full">
                {/* Table Header */}
                <div className={`grid grid-cols-4 gap-4 p-6 border-b-2 ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-[#E57373]/10 border-[#E57373]/20'}`}>
                  <div className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>Product</div>
                  <div className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>Price</div>
                  <div className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>Features</div>
                  <div className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>Rating</div>
                </div>
                {/* Table Rows */}
                <div className="divide-y divide-gray-200">
                  {/* Product 1 */}
                  <div className={`grid grid-cols-4 gap-4 p-6 hover:bg-[#E57373]/5 transition-colors ${isDarkMode ? 'hover:bg-gray-700' : ''}`}>
                    <div className="flex items-center">
                      <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Wireless Earbuds</span>
                    </div>
                    <div className="flex items-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>$59</span>
                    </div>
                    <div className={`${isDarkMode ? 'text-white' : 'text-black'}`}>Noise cancellation, 24h battery, water resistant</div>
                    <div className={`${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>★★★★☆</div>
                  </div>
                  {/* Product 2 */}
                  <div className={`grid grid-cols-4 gap-4 p-6 hover:bg-[#E57373]/5 transition-colors ${isDarkMode ? 'hover:bg-gray-700' : ''}`}>
                    <div className="flex items-center">
                      <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Smart Watch</span>
                    </div>
                    <div className="flex items-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>$129</span>
                    </div>
                    <div className={`${isDarkMode ? 'text-white' : 'text-black'}`}>Heart rate, GPS, notifications, swimproof</div>
                    <div className={`${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>★★★★★</div>
                  </div>
                  {/* Product 3 */}
                  <div className={`grid grid-cols-4 gap-4 p-6 hover:bg-[#E57373]/5 transition-colors ${isDarkMode ? 'hover:bg-gray-700' : ''}`}>
                    <div className="flex items-center">
                      <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Blender Pro 900</span>
                    </div>
                    <div className="flex items-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>$89</span>
                    </div>
                    <div className={`${isDarkMode ? 'text-white' : 'text-black'}`}>900W power, 3 speeds, easy clean</div>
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
              Smart Shopping Tips
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Master the art of smart shopping with budget-friendly strategies and expert tips
            </p>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[600px]">
              {/* Left Column: Budget Tips */}
              <div className="bg-gradient-to-b from-[#E57373] to-[#E57373]/80 p-12 flex flex-col justify-center">
                <h3 className="text-4xl font-bold text-white mb-6">Budget Tips</h3>
                <p className="text-white text-lg mb-8 leading-relaxed">
                  Essential money-saving strategies that help you get the most value from every purchase while staying within your budget.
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
                <h3 className="text-4xl font-bold text-[#E57373] mb-6">Smart Tips</h3>
                <p className="text-[#E57373] text-lg mb-8 leading-relaxed">
                  Expert advice for making informed purchasing decisions that ensure quality, value, and satisfaction with your shopping choices.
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
            Smart Shopper Quiz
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
                        Question {currentQuestion + 1} of {quizQuestions.length}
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
                      ← Previous
                    </button>
                    <button
                      onClick={handleNext}
                      className="px-6 py-3 bg-[#E57373] text-white rounded-lg font-semibold hover:bg-[#E57373]/90 transition-colors"
                    >
                      {currentQuestion === quizQuestions.length - 1 ? 'See Results' : 'Next →'}
                    </button>
                  </div>
                </div>
              ) : (
                /* Results Section */
                <div className={`rounded-xl shadow-lg p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                  <h3 className={`text-2xl font-bold text-center mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                    Quiz Results
                  </h3>
                  
                  <div className="text-center mb-8">
                    <div className={`text-6xl font-bold mb-4 ${isDarkMode ? 'text-[#E57373]' : 'text-[#E57373]'}`}>
                      {calculateScore()}/{quizQuestions.length}
                    </div>
                    <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {calculateScore() >= 8 ? 'Excellent! You are a smart shopping expert!' :
                       calculateScore() >= 6 ? 'Good job! You know how to shop wisely!' :
                       calculateScore() >= 4 ? 'Not bad! Keep learning smart shopping tips!' :
                       'Keep exploring! Smart shopping saves money and time!'}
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
                      Take Quiz Again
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
          <h2 className={`text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-[#E57373]'}`}>Don't Miss Out on Exclusive Offers!</h2>
          <p className={`text-lg mb-8 ${isDarkMode ? 'text-gray-200' : 'text-[#E57373]'}`}>Subscribe to our newsletter for the latest deals, shopping tips, and product updates delivered straight to your inbox.</p>
          <form className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#E57373] w-full sm:w-auto"
              required
            />
            <button
              type="submit"
              className={`px-8 py-3 rounded-lg font-semibold transition-colors ${isDarkMode ? 'bg-[#E57373] text-white hover:bg-[#E57373]/90' : 'bg-[#E57373] text-white hover:bg-[#E57373]/80'}`}
            >
              Subscribe Now
            </button>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Blog;