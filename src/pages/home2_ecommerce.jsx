// import ctaBgImg from '../assets/homecta.png';
import ctaLeftImg from '../assets/fitserve.jpg';
import ctaRightImg from '../assets/lifecoach.jpg';
import comboBgImg from '../assets/Fitness Programs.jpg';
import nike1Img from '../assets/fitness.jpeg';
import nike2Img from '../assets/fitserve.jpg';
import adidas1Img from '../assets/fitsteps.jpg';
import adidas2Img from '../assets/fitsbenefits.jpg';
import puma1Img from '../assets/mental.jpg';
import puma2Img from '../assets/mentalserve.jpg';
import apple1Img from '../assets/formSection.jpg';
import apple2Img from '../assets/insights.png';
import samsung1Img from '../assets/quiz.jpg';
import samsung2Img from '../assets/ourvalues.jpg';
import sony1Img from '../assets/mentalbenefits.jpg';
import sony2Img from '../assets/mentalsteps.jpg';
import dell1Img from '../assets/whoweare.jpg';
import dell2Img from '../assets/why1.jpg';
import levis1Img from '../assets/life.jpg';
import levis2Img from '../assets/lifecoach.jpg';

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
  // Sample products for each brand
  const brandProducts = {
    Nike: [
      { img: nike1Img, title: 'Nike Air Max 270', desc: 'Comfortable running shoes with Max Air cushioning.', price: 129.99, originalPrice: 159.99 },
      { img: nike2Img, title: 'Nike Dri-FIT Shorts', desc: 'Breathable sports shorts with moisture-wicking technology.', price: 34.99, originalPrice: 44.99 }
    ],
    Adidas: [
      { img: adidas1Img, title: 'Adidas Ultraboost 22', desc: 'High-performance running shoes with responsive cushioning.', price: 179.99, originalPrice: 199.99 },
      { img: adidas2Img, title: 'Adidas Essentials Tee', desc: 'Classic cotton t-shirt with comfortable fit.', price: 24.99, originalPrice: 29.99 }
    ],
    Puma: [
      { img: puma1Img, title: 'Puma Essential Hoodie', desc: 'Warm and stylish hoodie for everyday comfort.', price: 54.99, originalPrice: 69.99 },
      { img: puma2Img, title: 'Puma Baseball Cap', desc: 'Sporty cap with adjustable fit for all weather.', price: 19.99, originalPrice: 24.99 }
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
  };

  const [selectedBrand, setSelectedBrand] = useState('Nike');
  const [initials, setInitials] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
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

  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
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
            Shop the Best{' '}
            <span className="text-[#B16B6B] bg-gradient-to-r from-[#B16B6B] to-[#E57373] bg-clip-text text-transparent">
              E-Commerce
            </span>{' '}
            Experience
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-8 max-w-4xl mx-auto leading-relaxed" data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000">
            Discover top brands, unbeatable deals, and seamless shopping across all categories
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="400" data-aos-duration="1000">
            <button className="bg-[#B16B6B] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#914848] transition duration-300 transform hover:scale-105 text-lg shadow-xl">
              Shop Now
            </button>
            <button className="bg-transparent border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-[#B16B6B] transition duration-300 text-lg">
              View Collections
            </button>
          </div>
        </div>
      </section>

      {/* Product Collections Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#B16B6B] mb-4">Our Product Collections</h2>
          <p className="text-lg text-gray-700 mb-12">Explore our curated selection of premium products</p>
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
            {Object.keys(brandProducts).map((brand) => (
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

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
            {brandProducts[selectedBrand]?.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
              >
                {/* Product Image */}
                <div className="relative w-full h-48 overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#B16B6B] text-white text-xs font-bold px-2 py-1 rounded-full">
                      {selectedBrand}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <button className="bg-white/80 hover:bg-white text-gray-600 hover:text-red-500 p-2 rounded-full shadow-md transition-all">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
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
                          className={`w-4 h-4 ${i < 4 ? 'text-yellow-400' : 'text-gray-300'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-gray-500 ml-1">(4.0)</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[#B16B6B] font-bold text-lg">
                      ${product.price}
                    </span>
                    <span className="text-gray-400 line-through text-sm">
                      ${product.originalPrice}
                    </span>
                  </div>

                  {/* Add to Cart Button */}
                  <button className="w-full bg-[#B16B6B] hover:bg-[#914848] text-white px-4 py-2.5 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* View All Products Button */}
          <div className="mt-10">
            <button className="bg-transparent border-2 border-[#B16B6B] text-[#B16B6B] hover:bg-[#B16B6B] hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300">
              View All {selectedBrand} Products
            </button>
          </div>
        </div>
      </section>

      {/* Limited Offers Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 items-stretch">
          {/* Left: Info */}
          <div className="flex-1 flex flex-col justify-center mb-8 md:mb-0">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#B16B6B] mb-4 md:mb-8 text-left md:text-left">Limited Offers</h2>
            <p className="text-lg text-gray-700 mb-6 md:mb-10 max-w-md">Grab these exclusive deals before they're gone! Enjoy special discounts on our top products for a limited time only. Shop now and save big on your favorites.</p>
            <button className="w-fit bg-[#B16B6B] text-white px-8 py-3 rounded-full font-semibold shadow hover:bg-[#914848] transition text-base">Shop Limited Offers</button>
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
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 items-stretch">
          {/* Left: 2x2 Image Grid */}
          <div className="flex-[2] grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden shadow-lg relative">
              <span className="absolute top-4 right-4 bg-[#B16B6B] text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow">Combo Deal</span>
              <img src={nike1Img} alt="Combo Deal 1" className="w-full h-64 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg relative">
              <span className="absolute top-4 right-4 bg-[#B16B6B] text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow">Combo Deal</span>
              <img src={nike2Img} alt="Combo Deal 2" className="w-full h-64 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg relative">
              <span className="absolute top-4 right-4 bg-[#B16B6B] text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow">Combo Deal</span>
              <img src={adidas1Img} alt="Combo Deal 3" className="w-full h-64 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg relative">
              <span className="absolute top-4 right-4 bg-[#B16B6B] text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow">Combo Deal</span>
              <img src={adidas2Img} alt="Combo Deal 4" className="w-full h-64 object-cover" />
            </div>
          </div>
          {/* Right: Info */}
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#B16B6B] mb-4 md:mb-8 text-right">Combo Deals</h2>
            <p className="text-lg text-gray-700 mb-6 md:mb-10 max-w-md ml-auto text-right">Get more for less with our specially curated combo deals! Perfect pairings at unbeatable prices. Mix and match your favorites and save up to 30% on bundled purchases.</p>
            <button className="w-fit bg-[#B16B6B] text-white px-8 py-3 rounded-full font-semibold shadow hover:bg-[#914848] transition text-base ml-auto">Explore Combos</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home2;