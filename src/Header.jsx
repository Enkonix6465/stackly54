import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const [homeDropdown, setHomeDropdown] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [initials, setInitials] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [servicesTimeout, setServicesTimeout] = useState(null);

  useEffect(() => {
    let currentUser = { firstName: '', lastName: '' };
    try {
      currentUser = JSON.parse(localStorage.getItem('currentUser')) || { firstName: '', lastName: '' };
    } catch (e) {}
    setInitials(
      `${currentUser.firstName?.[0] || ''}${currentUser.lastName?.[0] || ''}`.toUpperCase()
    );
  }, []);

  // Dark mode functionality
  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(darkMode);
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('darkModeChanged', { detail: newDarkMode }));
  };

  const handleServicesMouseEnter = () => {
    if (servicesTimeout) {
      clearTimeout(servicesTimeout);
      setServicesTimeout(null);
    }
    setServicesDropdown(true);
  };

  const handleServicesMouseLeave = () => {
    const timeout = setTimeout(() => {
      setServicesDropdown(false);
    }, 300); // 300ms delay before closing
    setServicesTimeout(timeout);
  };

  return (
    <header className={`w-full shadow-md transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between" style={{ maxHeight: '75px' }}>
        <div className="flex items-center">
          <img src="/src/assets/logo.png" alt="Logo" className="h-12" />
        </div>
        <nav className="flex items-center space-x-10">
          <div className="relative">
            <button
              className={`text-lg font-semibold hover:text-teal flex items-center gap-1 focus:outline-none transition-colors duration-200 ${isDarkMode ? 'text-white' : 'text-black'}`}
              onClick={() => setHomeDropdown((open) => !open)}
            >
              Home
              <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </button>
            {homeDropdown && (
              <div
                className={`absolute left-0 mt-2 w-48 border rounded shadow-lg z-50 transition-colors duration-200 ${isDarkMode ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'}`}
              >
                <Link to="/home1" className={`block px-4 py-3 text-base hover:bg-ice transition-colors duration-200 ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'}`} onClick={() => setHomeDropdown(false)}>Home1</Link>
                <Link to="/home2" className={`block px-4 py-3 text-base hover:bg-blue-100 transition-colors duration-200 ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'}`} onClick={() => setHomeDropdown(false)}>Home2</Link>
              </div>
            )}
          </div>
          <Link to="/about" className={`text-lg font-semibold hover:text-teal transition-colors duration-200 ${isDarkMode ? 'text-white' : 'text-black'}`}>About Us</Link>
          <div className="relative">
            <button
              className={`text-lg font-semibold hover:text-teal flex items-center gap-1 focus:outline-none transition-colors duration-200 ${isDarkMode ? 'text-white' : 'text-black'}`}
              onMouseEnter={handleServicesMouseEnter}
              onMouseLeave={handleServicesMouseLeave}
              onFocus={() => setServicesDropdown(true)}
              onBlur={() => setServicesDropdown(false)}
            >
              Services
              <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </button>
            {servicesDropdown && (
              <div
                className={`absolute left-0 mt-2 w-56 border rounded shadow-lg z-50 transition-colors duration-200 ${isDarkMode ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'}`}
                onMouseEnter={handleServicesMouseEnter}
                onMouseLeave={handleServicesMouseLeave}
              >
                <div 
                  className={`block px-4 py-3 text-base hover:bg-ice transition-colors duration-200 cursor-pointer ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'}`} 
                  onClick={() => { 
                    setServicesDropdown(false); 
                    console.log('Navigating to Yoga & Meditation'); 
                    navigate('/yoga');
                  }}
                >
                  Yoga & Meditation
                </div>
                <div 
                  className={`block px-4 py-3 text-base hover:bg-ice transition-colors duration-200 cursor-pointer ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'}`} 
                  onClick={() => { 
                    setServicesDropdown(false); 
                    console.log('Navigating to Diet & Nutrition'); 
                    navigate('/diet-nutrition');
                  }}
                >
                  Diet & Nutrition
                </div>
                <div 
                  className={`block px-4 py-3 text-base hover:bg-ice transition-colors duration-200 cursor-pointer ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'}`} 
                  onClick={() => { 
                    setServicesDropdown(false); 
                    console.log('Navigating to Mental Wellness'); 
                    navigate('/mental-wellness');
                  }}
                >
                  Mental Wellness
                </div>
                <div 
                  className={`block px-4 py-3 text-base hover:bg-ice transition-colors duration-200 cursor-pointer ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'}`} 
                  onClick={() => { 
                    setServicesDropdown(false); 
                    console.log('Navigating to Fitness Programs'); 
                    navigate('/fitness-programs');
                  }}
                >
                  Fitness Programs
                </div>
                <div 
                  className={`block px-4 py-3 text-base hover:bg-ice transition-colors duration-200 cursor-pointer ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'}`} 
                  onClick={() => { 
                    setServicesDropdown(false); 
                    console.log('Navigating to Sleep Therapy'); 
                    navigate('/sleep-therapy');
                  }}
                >
                  Sleep Therapy
                </div>
                <div 
                  className={`block px-4 py-3 text-base hover:bg-ice transition-colors duration-200 cursor-pointer ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'}`} 
                  onClick={() => { 
                    setServicesDropdown(false); 
                    console.log('Navigating to Lifestyle Coaching'); 
                    navigate('/lifestyle-coaching');
                  }}
                >
                  Lifestyle Coaching
                </div>
              </div>
            )}
          </div>
          <a href="#" className={`text-lg font-semibold hover:text-teal transition-colors duration-200 ${isDarkMode ? 'text-white' : 'text-black'}`}>Blog</a>
          <a href="#" className={`text-lg font-semibold hover:text-teal transition-colors duration-200 ${isDarkMode ? 'text-white' : 'text-black'}`}>Contact Us</a>
          
          {/* Dark Mode Toggle Button */}
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-lg transition-colors duration-200 ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? (
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>
          
          <div className="w-10 h-10 bg-teal rounded-full flex items-center justify-center text-white font-bold text-base cursor-pointer">{initials}</div>
        </nav>
      </div>
    </header>
  );
} 