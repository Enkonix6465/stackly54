import React, { useState, useEffect } from 'react';
import Header from '../../Header.jsx';
import AOS from 'aos';
import '../../aos-custom.css';
import dietHeroVideo from '../../assets/fashion.mp4';
import dietBenefitsBg from '../../assets/f.jpg';
import dietSteps from '../../assets/f2.jpg';
import fashion1 from '../../assets/fashion1.jpg';
import fashion2 from '../../assets/fashion2.jpg';
import fashion3 from '../../assets/fashion3.jpg';
import fashion4 from '../../assets/fashion4.jpg';
import fashion5 from '../../assets/fashion5.jpg';
import Footer from '../../footer.jsx';
import jacket from '../../assets/jacket.jpg';
import churidar from '../../assets/churidar.jpg';
import jeans from '../../assets/jeans.jpg';
import shirt from '../../assets/shirts.jpg';

const DietNutrition = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedDarkMode);
  }, []);

  const scrollToBenefits = () => {
    const benefitsSection = document.getElementById('key-benefits');
    if (benefitsSection) {
      benefitsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing-section');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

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

  const benefits = [
    "Improves energy levels and vitality",
    "Helps maintain healthy weight",
    "Enhances mental clarity and focus",
    "Promotes better digestion",
    "Supports immune system function",
    "Boosts metabolism and performance"
  ];

  const programs = [
    {
      title: "Trendy Apparel Selection",
      description: "All products come with a 1-year warranty for manufacturing defects. Shop the latest styles with confidence."
    },
    {
      title: "Premium Fabric Guarantee",
      description: "Enjoy a 6-month color and fabric warranty on all fashion items. Quality you can trust."
    },
    {
      title: "Size & Fit Assurance",
      description: "Free exchanges within 30 days and warranty on stitching for 1 year. Perfect fit, guaranteed."
    },
    {
      title: "Designer Collections",
      description: "Exclusive pieces with a 1-year warranty on zippers, buttons, and embellishments. Shop worry-free."
    },
    {
      title: "Sustainable Fashion",
      description: "Eco-friendly materials with a 1-year durability warranty. Style that lasts and cares for the planet."
    },
    {
      title: "Accessories & More",
      description: "Bags, belts, and more—all with a 6-month warranty. Complete your look with peace of mind."
    }
  ];

  const howItWorks = [
    "Browse our wide range of electronic gadgets",
    "Add your favorite products to the cart",
    "Securely checkout with multiple payment options",
    "Get fast and reliable delivery to your doorstep",
    "Enjoy after-sales support and warranty services"
  ];



  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Header />

      {/* Hero Section */}
      <section className="w-full h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 relative overflow-hidden max-w-full">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={dietHeroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="relative z-1 text-center max-w-4xl px-4 w-full pt-20 sm:pt-24 md:pt-28">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight text-center" data-aos="fade-up">
            Shop the Latest Fashion
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-white mb-8 sm:mb-10 max-w-3xl mx-auto leading-relaxed" data-aos="fade-up" data-aos-delay="200">
            Discover trending styles and premium quality apparel. Refresh your wardrobe with our exclusive collections for every occasion.
          </p>
          <button
            onClick={scrollToBenefits}
            className="bg-white text-[#E57373] font-semibold px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full shadow-lg hover:bg-gray-100 transition text-base sm:text-lg md:text-xl transform hover:scale-105" data-aos="fade-up" data-aos-delay="400">
            Shop Now
          </button>
        </div>
      </section>

      {/* Products Section (from YogaMeditation.jsx) */}
      <section className={`w-full text-justify py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up" data-aos-duration="1000" data-aos-once="false">
        <div className="max-w-7xl mx-auto w-full overflow-hidden">
          <div className="text-center mb-16" data-aos="fade-up" data-aos-delay="200" data-aos-once="false">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              Explore <span style={{ color: '#F06292', fontWeight: 700 }}>Our Fashion Products</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-2xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Discover the latest trends, premium fabrics, and exclusive collections. Shop our curated selection of fashion and apparel products for every occasion and elevate your style with confidence.
            </p>
          </div>


          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-center">
            {/* Left Cards */}
            <div className="space-y-4 sm:space-y-6" data-aos="fade-right" data-aos-delay="300" data-aos-once="false">
              {/* Card 1 */}
              <div
                className={`relative p-0 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-56 sm:h-64 overflow-hidden bg-white ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}
                data-aos="fade-right"
                data-aos-delay="400"
                data-aos-once="false"
              >
                <img
                  src={fashion2}
                  alt="Balanced Meals"
                  className="w-full h-full object-cover rounded-2xl"
                />
                {/* Price Tag */}
                <div className="absolute top-3 right-3 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg z-10">
                  $99
                </div>
              </div>
              {/* Card 2 */}
              <div
                className={`relative p-0 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-56 sm:h-64 overflow-hidden bg-white ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}
                data-aos="fade-right"
                data-aos-delay="500"
                data-aos-once="false"
              >
                <img
                  src={fashion3}
                  alt="Meal Prep"
                  className="w-full h-full object-cover rounded-2xl"
                />
                {/* Price Tag */}
                <div className="absolute top-3 right-3 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg z-10">
                  $59
                </div>
              </div>
            </div>

            {/* Center Image */}
            <div className="flex flex-col items-center text-center" data-aos="zoom-in" data-aos-delay="600" data-aos-once="false">
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl mb-4 sm:mb-6">
                <img
                  src={fashion1}
                  alt="Diet Benefits"
                  className="w-full h-full object-cover rounded-2xl"
                />
                {/* Price Tag */}
                <div className="absolute top-3 right-3 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg z-10">
                  $49
                </div>
              </div>
              <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                Elevate Your Style
              </h3>
              <p className={`text-lg max-w-md ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Explore our exclusive fashion collection featuring the latest trends, premium fabrics, and unique designs. Refresh your wardrobe and express your individuality with confidence.
              </p>
            </div>

            {/* Right Cards */}
            <div className="space-y-4 sm:space-y-6" data-aos="fade-left" data-aos-delay="300" data-aos-once="false">
              {/* Card 3 */}
              <div
                className="relative p-0 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-56 sm:h-64 overflow-hidden bg-white flex items-center justify-center"
                data-aos="fade-left"
                data-aos-delay="400"
                data-aos-once="false"
              >
                <img
                  src={fashion4}
                  alt="Healthy Snacks"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              {/* Price Tag */}
              <div className="absolute top-0 right-1 bg-[#E57373] text-white px-2 py-1 rounded-full text-sm font-semibold shadow-lg z-10">
                $129
              </div>
              {/* Card 4 */}
              <div
                className={`relative p-0 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-56 sm:h-64 overflow-hidden bg-white ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}
                data-aos="fade-left"
                data-aos-delay="500"
                data-aos-once="false"
              >
                <img
                  src={fashion5}
                  alt="Superfoods"
                  className="w-full h-full object-cover rounded-2xl"
                />
                {/* Price Tag */}
                <div className="absolute top-3 right-3 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg z-10">
                  $199
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* waranty Section */}
      <section className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 relative overflow-hidden`}>
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/f.jpg"
            alt="Diet Programs Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#E57373] bg-opacity-70"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-1 w-full overflow-hidden">
          <div className="mb-12" data-aos="fade-up">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white`}>
              Warranty and  <span className="text-white">Guarantee </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`transform transition-all duration-300 hover:scale-105 rounded-2xl p-6 shadow-lg ${isDarkMode ? 'bg-gray-800 bg-opacity-90 backdrop-blur-sm' : 'bg-white bg-opacity-90 backdrop-blur-sm'}`}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                data-aos-once="false"
              >
                <div className="mb-4">
                  <span className="text-2xl font-bold text-[#E57373]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                  {program.title}
                </h3>
                <p className={`text-base leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {program.description}
                </p>
              </div>
            ))}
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
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8" style={{ color: '#E57373' }}>
                  Find Your Perfect Product, Effortlessly
                </h2>
              </div>

              {/* Steps */}
              <div className="space-y-6">
                {howItWorks.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4"
                    data-aos="fade-right"
                    data-aos-delay={index * 100}
                    data-aos-once="false"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg" style={{ backgroundColor: '#E57373' }}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-lg font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                        Step {index + 1}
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
                <button
                  onClick={scrollToPricing}
                  className="bg-[#E57373] text-white font-semibold py-3 px-8 rounded-lg hover:bg-[#ef9a9a] transition-colors duration-300 transform hover:scale-105">
                  Start Your Journey
                </button>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="flex justify-center lg:justify-end items-start" data-aos="fade-left" data-aos-once="false">
              <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl">
                <div className="relative">
                  <img
                    src={dietSteps}
                    alt="Diet Steps"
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
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-white">
                  <span className='text-black'>Our recommendations !!!</span>
                </h2>
                <p className="text-lg sm:text-xl mb-2 text-white">
                  Discover trending gadgets handpicked for you.
                </p>
                <p className="text-lg sm:text-xl mb-8 text-white">
                  Shop the best deals and exclusive offers now!
                </p>
              </div>

              <div className="space-y-6">
                {/* Horizontal Scrollable Recommendations */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6" data-aos="fade-left" data-aos-once="false">
                  {/* Feature cards with product images */}
                  {/* Feature cards as product cards with name, price, and deal */}
                  {[
                    {
                      name: 'Blush Pink Suit',
                      price: '$39.99',
                      image: fashion1,
                      reviews: '4.8 (2.5k Reviews)'
                    },
                    {
                      name: 'Classic White Shirt',
                      price: '$79.99',
                      image: fashion2,
                      reviews: '4.7 (1.8k Reviews)'
                    },
                    {
                      name: 'Grey Slim Fit Suit',
                      price: '$59.99',
                      image: fashion3,
                      reviews: '4.6 (1.2k Reviews)'
                    },
                    {
                      name: 'Plaid Casual Shirt',
                      price: '$99.99',
                      image: fashion4,
                      reviews: '4.9 (3.1k Reviews)'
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
                      <div className="flex-1 flex flex-col justify-center p-4">
                        <div className="font-semibold text-gray-800 mb-1 text-lg">{product.name}</div>
                        <div className="text-xs text-gray-500 mb-2">{product.reviews}</div>
                        <div className="flex items-center justify-between w-full mb-2">
                          <span className="font-bold text-lg">{product.price}</span>
                          <span className="bg-[#E57373] text-white text-xs px-2 py-1 rounded-full">Deal</span>
                        </div>
                        <button className="bg-black text-white rounded-full px-4 py-2 text-sm font-semibold w-full mt-2">Buy now</button>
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
                  name: 'Denim jacket',
                  price: '$39.99',
                  image: jacket,
                  reviews: '4.8 (2.5k Reviews)'
                },
                {
                  name: 'Churidar',
                  price: '$79.99',
                  image: churidar,
                  reviews: '4.7 (1.8k Reviews)'
                },
                {
                  name: 'Blue Jeans',
                  price: '$59.99',
                  image: jeans,
                  reviews: '4.6 (1.2k Reviews)'
                },
                {
                  name: 'Shirt',
                  price: '$99.99',
                  image: shirt,
                  reviews: '4.9 (3.1k Reviews)'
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
                  <div className="flex-1 flex flex-col justify-center p-4">
                    <div className="font-semibold text-gray-800 mb-1 text-lg">{product.name}</div>
                    <div className="text-xs text-gray-500 mb-2">{product.reviews}</div>
                    <div className="flex items-center justify-between w-full mb-2">
                      <span className="font-bold text-lg">{product.price}</span>
                      <span className="bg-[#E57373] text-white text-xs px-2 py-1 rounded-full">Deal</span>
                    </div>
                    <button className="bg-black text-white rounded-full px-4 py-2 text-sm font-semibold w-full mt-2">Buy now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fashion CTA Section */}
      <section className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto text-center w-full overflow-hidden">
          <div className={`rounded-3xl p-8 sm:p-12 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-black'}`}
              data-aos="fade-down"
              data-aos-delay="50"
              data-aos-once="false"
            >
              Ready to Refresh Your Wardrobe?
            </h2>
            <p
              className={`text-lg sm:text-xl mb-12 max-w-2xl mx-auto ${isDarkMode ? 'text-white' : 'text-black'}`}
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-once="false"
            >
              Discover the best deals on the latest fashion trends, premium fabrics, and exclusive collections. Shop now and enjoy exclusive offers, fast shipping, and top-notch customer support!
            </p>

            <div className="flex justify-center">
              <a href="#" className="bg-[#E57373] hover:bg-[#E57373] text-white font-bold py-4 px-10 rounded-full text-xl shadow-lg transition-all duration-300 transform hover:scale-105" data-aos="zoom-in" data-aos-delay="200" data-aos-once="false">
                Shop Fashion Now
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />

    </div>
  );

}
export default DietNutrition;