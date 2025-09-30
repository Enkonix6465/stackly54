import React, { useState, useEffect } from 'react';
import Header from '../../Header.jsx';
import AOS from 'aos';
import '../../aos-custom.css';
import sleepHeroVideo from '../../assets/sportshero.mp4';
import sleepBenefitsBg from '../../assets/sleepbenefits.jpg';
import sleepSteps from '../../assets/sleepsteps.jpg';
import sleepserve from '../../assets/sleepserves.jpg';
import fashion1 from '../../assets/s1.jpg';
import fashion2 from '../../assets/s2.jpg';
import fashion3 from '../../assets/s3.jpg';
import fashion4 from '../../assets/s4.jpg';
import fashion5 from '../../assets/s5.jpg';
import Footer from '../../footer.jsx';
import dumbbell from '../../assets/dumbbells.jpg';
import boxing from '../../assets/boxing gloves.jpg';
import boxing2 from '../../assets/boxing-gloves.jpg';
import kettlebells from '../../assets/kettle bells.jpg';

const SleepTherapy = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedDarkMode);
  }, []);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const benefits = [
    "Improves sleep quality and duration",
    "Reduces insomnia and sleep disorders",
    "Enhances daytime energy and focus",
    "Promotes deep, restorative sleep",
    "Supports mental and physical recovery",
    "Boosts overall health and well-being"
  ];

  const programs = [
    {
      title: "Sleep Assessment & Analysis",
      description: "Comprehensive evaluation of your sleep patterns and habits"
    },
    {
      title: "Insomnia Treatment Programs",
      description: "Evidence-based therapies to overcome sleep difficulties"
    },
    {
      title: "Sleep Hygiene Education",
      description: "Learn optimal sleep environment and routine practices"
    },
    {
      title: "Relaxation & Meditation Techniques",
      description: "Mindfulness practices to prepare mind and body for sleep"
    },
    {
      title: "Cognitive Behavioral Therapy for Sleep",
      description: "CBT techniques to address sleep-related thoughts and behaviors"
    },
    {
      title: "Sleep Environment Optimization",
      description: "Create the perfect sleep sanctuary for better rest"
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
    "Personalized sleep therapy plans",
    "Sleep tracking and monitoring tools",
    "Guided relaxation audio library",
    "Expert sleep consultation support"
  ];

  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Header />

      {/* Hero Section - Sports & Fitness Theme */}
      <section className="w-full h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 relative overflow-hidden max-w-full">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={sleepHeroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="relative z-10 text-center max-w-4xl px-4 w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 sm:mb-8 leading-tight text-center" data-aos="fade-up">
            Explore <span style={{ color: '#E57373' }}>Sports & Fitness equipment</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white mb-8 sm:mb-10 max-w-4xl mx-auto leading-relaxed" data-aos="fade-up" data-aos-delay="200">
            Transform your active lifestyle with top sports gear and fitness equipment for every level and goal.
          </p>
          <button className="bg-white text-[#E57373] font-semibold px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full shadow-lg hover:bg-gray-100 transition text-base sm:text-lg md:text-xl transform hover:scale-105" data-aos="fade-up" data-aos-delay="400">
            Start Your Journey
          </button>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className={`w-full text-justify py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up" data-aos-duration="1000" data-aos-once="false">

        {/* Products Section - Sleep Therapy Gadgets Style */}
        <section className={`w-full text-justify py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`} data-aos="fade-up" data-aos-duration="1000" data-aos-once="false">
          <div className="max-w-7xl mx-auto w-full overflow-hidden">
            <div className="text-center mb-16" data-aos="fade-up" data-aos-delay="200" data-aos-once="false">
              <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                Explore <span style={{ color: '#F06292', fontWeight: 700 }}>Our Sports & Fitness equipment</span>
              </h2>
              <p className={`text-base sm:text-lg max-w-2xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Transform your active lifestyle with the latest sports gear, fitness equipment, and performance essentials.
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
                      src={fashion1}
                      alt="Sleep Tracker"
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
                    src={fashion2}
                    alt="Relaxation Coach"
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
                    src={fashion3}
                    alt="Sleep Therapy Benefits"
                    className="w-full h-full object-cover"
                  />
                  {/* Price Tag */}
                  <div className="absolute top-4 right-4 bg-[#E57373] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    $499
                  </div>
                </div>
                <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                  Elevate Your Performance
                </h3>
                <p className={`text-lg max-w-md ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Explore the latest in sports and fitness products designed to boost your strength, endurance, and motivation. Upgrade your training with our curated selection of activewear, equipment, and accessories for every athlete.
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
                    src={fashion4}
                    alt="Sleep Therapy Video Preview"
                    className="w-full h-full object-cover"
                    style={{ minHeight: '200px', minWidth: '100%' }}
                  />
                </div>

                <div
                  className={`p-4 sm:p-6 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 h-auto min-h-[200px] sm:min-h-[256px] ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}
                  data-aos="fade-left"
                  data-aos-delay="500"
                  data-aos-once="false"
                >
                  <img
                    src={fashion5}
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
      </section>

      {/* Programs Section */}
      <section className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 relative overflow-hidden`}>
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={fashion5}
            alt="Sports Products Warranty Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#E57373] bg-opacity-70"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full overflow-hidden">
          <div className="mb-12" data-aos="fade-up">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white`}>
              Warranty & Guarantee for Sports Products
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {/* Card 1 */}
            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="text-pink-500 font-bold text-xl mb-2">01</div>
              <div className="font-bold text-lg mb-1">Performance Guarantee</div>
              <div className="text-gray-700">All sports products are tested for quality and performance to ensure you get the best results in your training and activities.</div>
            </div>
            {/* Card 2 */}
            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="text-pink-500 font-bold text-xl mb-2">02</div>
              <div className="font-bold text-lg mb-1">Manufacturer Warranty</div>
              <div className="text-gray-700">Enjoy a standard 1-year warranty covering manufacturing defects and hardware failures on all sports equipment.</div>
            </div>
            {/* Card 3 */}
            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="text-pink-500 font-bold text-xl mb-2">03</div>
              <div className="font-bold text-lg mb-1">Easy Claim Process</div>
              <div className="text-gray-700">Register your product online and file warranty claims quickly with our hassle-free digital process.</div>
            </div>
            {/* Card 4 */}
            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="text-pink-500 font-bold text-xl mb-2">04</div>
              <div className="font-bold text-lg mb-1">Replacement & Repairs</div>
              <div className="text-gray-700">Eligible warranty claims include free repairs or product replacement, subject to terms and conditions.</div>
            </div>
            {/* Card 5 */}
            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="text-pink-500 font-bold text-xl mb-2">05</div>
              <div className="font-bold text-lg mb-1">Customer Support</div>
              <div className="text-gray-700">Our dedicated support team is available 24/7 to assist you with warranty questions and claim status.</div>
            </div>
            {/* Card 6 */}
            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="text-pink-500 font-bold text-xl mb-2">06</div>
              <div className="font-bold text-lg mb-1">Satisfaction Guarantee</div>
              <div className="text-gray-700">If you are not satisfied with your sports product, take advantage of our 7-day return and refund policy.</div>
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
                <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                  Find Your Perfect Product, <span style={{ color: '#E57373' }}>Effortlessly </span>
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
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`} style={{ backgroundColor: '#E57373' }}>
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
                    src={fashion3}
                    alt="Sleep Therapy Steps"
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
                      name: 'Tennis Ball',
                      price: '$39.99',
                      image: fashion1,
                      reviews: '4.8 (2.5k Reviews)'
                    },
                    {
                      name: '',
                      price: '$79.99',
                      image: fashion2,
                      reviews: '4.7 (1.8k Reviews)'
                    },
                    {
                      name: 'Football',
                      price: '$59.99',
                      image: fashion3,
                      reviews: '4.6 (1.2k Reviews)'
                    },
                    {
                      name: 'Dumbbells Set',
                      price: '$999.99',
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
                  name: 'kettlebells Set',
                  price: '$39.99',
                  image: kettlebells,
                  reviews: '4.8 (2.5k Reviews)'
                },
                {
                  name: 'boxing gloves',
                  price: '$79.99',
                  image: boxing,
                  reviews: '4.7 (1.8k Reviews)'
                },
                {
                  name: 'Dumbbells Set',
                  price: '$59.99',
                  image: dumbbell,
                  reviews: '4.6 (1.2k Reviews)'
                },
                {
                  name: 'Boxing gloves',
                  price: '$999.99',
                  image: boxing2,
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
       {/* Sports & Fitness CTA Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-wihite flex justify-center items-center">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-Black mb-6">
            Ready to Level Up Your <span className="text-pink-500">Sports & Fitness?</span>
          </h2>
          <p className="text-lg sm:text-xl text-black mb-8">
            Explore our exclusive range of sports gear, fitness equipment, and activewear to boost your performance and well-being. Start your fitness journey with the best products and offers!
          </p>
          <button className="bg-pink-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-black-400 transition-colors duration-300 text-lg transform hover:scale-105">
            Shop Sports & Fitness
          </button>
        </div>
      </section>
      <Footer />
    </div>
    );
};

export default SleepTherapy;
// Sports & Fitness CTA Section

// Add this section just before the export

// ...existing code...

// Sports & Fitness CTA Section
// Place this above export default SleepTherapy;

// Insert CTA section at the end of the return in the main component

// ...existing code...
// Insert before the final </div> in the return statement

// Find the end of the last section and add:

     