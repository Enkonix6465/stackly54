import React, { useState, useEffect } from 'react';
import Header from '../../Header.jsx';
import AOS from 'aos';
import '../../aos-custom.css';
import mentalHeroVideo from '../../assets/furniturehero.mp4';
import mentalBenefitsBg from '../../assets/mentalbenefits.jpg';
import mentalSteps from '../../assets/mentalsteps.jpg';
import mentalServe from '../../assets/mentalserve.jpg';
import f1 from '../../assets/armchair.jpg';
import f2 from '../../assets/recliner.jpg';
import f3 from '../../assets/modernchair.jpg';
import f4 from '../../assets/furniture.jpg';
import f5 from '../../assets/desk.jpg';
import Footer from '../../footer.jsx';
import camchair from '../../assets/camchair.jpg';
import percolator from '../../assets/percolator.png';
import oven from '../../assets/oven.jpg';
import toaster from '../../assets/toaster.jpg';
import kettle from '../../assets/kitchen.jpg';
const MentalWellness = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedDarkMode);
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

  const benefits = [
    "Reduces stress and anxiety levels",
    "Improves emotional regulation",
    "Enhances cognitive function and focus",
    "Promotes better sleep quality",
    "Supports mental clarity and awareness",
    "Boosts overall psychological well-being"
  ];

  const programs = [
    {
      title: "Stress Management Therapy",
      description: "Learn effective techniques to manage and reduce daily stress"
    },
    {
      title: "Anxiety Relief Programs",
      description: "Comprehensive approaches to overcome anxiety and worry"
    },
    {
      title: "Mindfulness & Meditation",
      description: "Develop mindfulness practices for mental clarity and peace"
    },
    {
      title: "Cognitive Behavioral Therapy",
      description: "Evidence-based therapy for thought pattern improvement"
    },
    {
      title: "Emotional Wellness Workshops",
      description: "Group sessions for emotional intelligence and resilience"
    },
    {
      title: "Sleep Improvement Programs",
      description: "Specialized techniques for better sleep and rest"
    }
  ];

  const howItWorks = [
  "Browse our wide range of electronic gadgets",
  "Add your favorite products to the cart",
  "Securely checkout with multiple payment options",
  "Get fast and reliable delivery to your doorstep",
  "Enjoy after-sales support and warranty services"
  ];

  const features = [
    "Personalized therapy sessions",
    "Mental health tracking tools",
    "Guided meditation library",
    "Expert consultation support"
  ];

  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Header />
      

      {/* Hero Section - Home & Kitchen Theme */}
      <section className="w-full h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 relative overflow-hidden max-w-full">
        {/* Video Background */}
        <video 
          autoPlay 
          muted 
          loop 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={mentalHeroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center max-w-4xl px-4 w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 sm:mb-8 leading-tight text-center" data-aos="fade-up">
            Explore <span className='text-green-300'>Home & Kitchen Essentials</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white mb-8 sm:mb-10 max-w-4xl mx-auto leading-relaxed" data-aos="fade-up" data-aos-delay="200">
            Transform your living space with our curated selection of home and kitchen products.  
          </p>
          <button className="bg-white text-green-700 font-semibold px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full shadow-lg hover:bg-gray-100 transition text-base sm:text-lg md:text-xl transform hover:scale-105" data-aos="fade-up" data-aos-delay="400">
            Shop Home & Kitchen
          </button>
        </div>
      </section>

  {/* Products Section - Mental Wellness Gadgets Style */}
  <section id="key-benefits" className={`w-full text-justify py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up" data-aos-duration="1000" data-aos-once="false">
        <div className="max-w-7xl mx-auto w-full overflow-hidden">
          <div className="text-center mb-16" data-aos="fade-up" data-aos-delay="200" data-aos-once="false">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
 Explore <span style={{ color: '#F06292', fontWeight: 700 }}>Our Home & Furniture</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-2xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Transform your living space with stylish, comfortable, and functional home and furniture products.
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
                    src={f1}
                    alt="Therapy Tracker"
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
                  src={f2}
                  alt="Mindfulness Coach"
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
                  src={f3}
                  alt="Mental Wellness Benefits"
                  className="w-full h-full object-cover"
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $499
                </div>
              </div>
              <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                Elevate Your Home
              </h3>
              <p className={`text-lg max-w-md ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Discover the latest in home and furniture essentials designed to bring comfort, style, and functionality to your space. Upgrade your home with our curated selection of sofas, beds, decor, and smart living solutions.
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
                  src={f4}
                  alt="Mental Wellness Video Preview"
                  className="w-full h-full object-cover"
                  style={{ minHeight: '200px', minWidth: '100%' }}
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  $999
                </div>
              </div>

              <div
                className={`p-4 sm:p-6 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-auto min-h-[200px] sm:min-h-[256px] ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}
                data-aos="fade-left"
                data-aos-delay="500"
                data-aos-once="false"
              >
                <img
                  src={f5}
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
     {/* Programs Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-pink-300">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-10">Warranty & Guarantee Guarantee</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="text-pink-500 font-bold text-xl mb-2">01</div>
              <div className="font-bold text-lg mb-1">Comprehensive Warranty</div>
              <div className="text-gray-700">All our products come with a standard 1-year warranty covering manufacturing defects and hardware failures.</div>
            </div>
            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="text-pink-500 font-bold text-xl mb-2">02</div>
              <div className="font-bold text-lg mb-1">Extended Protection Plans</div>
              <div className="text-gray-700">Choose from a range of extended warranty options for up to 3 years of additional peace of mind.</div>
            </div>
            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="text-pink-500 font-bold text-xl mb-2">03</div>
              <div className="font-bold text-lg mb-1">Easy Claim Process</div>
              <div className="text-gray-700">Register your product online and file warranty claims quickly with our hassle-free digital process.</div>
            </div>
            {/* Card 4 */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="text-pink-500 font-bold text-xl mb-2">04</div>
              <div className="font-bold text-lg mb-1">Replacement & Repairs</div>
              <div className="text-gray-700">Enjoy free repairs or product replacement for eligible warranty claims, subject to terms and conditions.</div>
            </div>
            {/* Card 5 */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="text-pink-500 font-bold text-xl mb-2">05</div>
              <div className="font-bold text-lg mb-1">Customer Support</div>
              <div className="text-gray-700">Our dedicated support team is available 24/7 to assist you with warranty questions and claim status.</div>
            </div>
            {/* Card 6 */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="text-pink-500 font-bold text-xl mb-2">06</div>
              <div className="font-bold text-lg mb-1">Satisfaction Guarantee</div>
              <div className="text-gray-700">If you are not satisfied with your purchase, take advantage of our 7-day return and refund policy.</div>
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
                            <div className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`} style={{ backgroundColor: '#E57373' }}>
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h3 className="text-base sm:text-lg font-bold mb-1" style={{ color: '#E57373' }}>
                                Step {index + 1}
                              </h3>
                              <p className="text-base sm:text-lg text-gray-700">
                                {step}
                              </p>
                            </div>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <button className="bg-[#E57373] text-white font-semibold py-3 px-8 rounded-lg hover:bg-[#ef9a9a] transition-colors duration-300 transform hover:scale-105">
                  Start Your Journey
                </button>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="flex justify-center lg:justify-end items-start" data-aos="fade-left" data-aos-once="false">
              <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl">
                <div className="relative">
                  <img 
                    src={camchair} 
                    alt="Mental Wellness Steps" 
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
                                         name: 'ArmChair',
                                         price: '$399.99',
                                         image: f1,
                                         reviews: '4.8 (2.5k Reviews)'
                                       },
                                       {
                                         name: 'Recliner',
                                         price: '$799.99',
                                         image: f2,
                                         reviews: '4.7 (1.8k Reviews)'
                                       },
                                       {
                                         name: 'Sofaset',
                                         price: '$599.99',
                                         image: f3,
                                         reviews: '4.6 (1.2k Reviews)'
                                       },
                                       {
                                         name: 'Sofaset',
                                         price: '$999.99',
                                         image: f4,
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
                                     name: 'Percolator',
                                     price: '$39.99',
                                     image: percolator,
                                     reviews: '4.8 (2.5k Reviews)'
                                   },
                                   {
                                     name: 'MircrowOven',
                                     price: '$79.99',
                                     image: oven,
                                     reviews: '4.7 (1.8k Reviews)'
                                   },
                                   {
                                     name: 'kettle',
                                     price: '$59.99',
                                     image: kettle,
                                     reviews: '4.6 (1.2k Reviews)'
                                   },
                                   {
                                     name: 'Toaster',
                                     price: '$999.99',
                                     image: toaster,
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

      {/* Home & Kitchen CTA Section */}
      <section className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto text-center w-full overflow-hidden">
          <div className={`rounded-3xl p-8 sm:p-12 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-black'}`}
              data-aos="fade-down"
              data-aos-delay="50"
              data-aos-once="false"
            >
              Transform Your Home & Kitchen
            </h2>
            <p
              className={`text-lg sm:text-xl mb-12 max-w-2xl mx-auto ${isDarkMode ? 'text-white' : 'text-black'}`}
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-once="false"
            >
              Explore our curated collection of home and kitchen essentials. Upgrade your living space with stylish decor, smart appliances, and innovative cookware. Shop now for comfort, convenience, and exclusive offers!
            </p>

            <div className="flex justify-center">
              <a href="#" className="bg-[#E57373] hover:bg-[#E57373] text-white font-bold py-4 px-10 rounded-full text-xl shadow-lg transition-all duration-300 transform hover:scale-105" data-aos="zoom-in" data-aos-delay="200" data-aos-once="false">
                Shop Home & Kitchen
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MentalWellness;