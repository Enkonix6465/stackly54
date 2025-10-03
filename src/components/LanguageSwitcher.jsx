import React, { useState, useEffect } from 'react';

const LanguageSwitcher = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'he', name: 'עברית', flag: '🇮🇱' }
  ];

  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('selectedLanguage', languageCode);
    
    // Dispatch custom event to notify other components
    const event = new CustomEvent('languageChanged', {
      detail: { code: languageCode }
    });
    window.dispatchEvent(event);
    
    // Reload the page to apply language changes
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  const isRTL = currentLanguage === 'ar' || currentLanguage === 'he';

  return (
    <div className={`language-switcher ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Mobile Language Switcher */}
      <div className="md:hidden">
        <select
          value={currentLanguage}
          onChange={(e) => handleLanguageChange(e.target.value)}
          className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.flag} {lang.name}
            </option>
          ))}
        </select>
      </div>

      {/* Desktop Language Switcher */}
      <div className="hidden md:flex space-x-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105 ${
              currentLanguage === lang.code
                ? 'bg-blue-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
            dir={lang.code === 'ar' || lang.code === 'he' ? 'rtl' : 'ltr'}
          >
            <span className="text-lg">{lang.flag}</span>
            <span>{lang.name}</span>
          </button>
        ))}
      </div>

      {/* Floating Language Button */}
      <div className="fixed top-4 right-4 z-50 md:hidden">
        <div className="relative">
          <button
            onClick={() => document.getElementById('language-dropdown').classList.toggle('hidden')}
            className="bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition-colors"
          >
            🌍
          </button>
          <div id="language-dropdown" className="hidden absolute top-12 right-0 bg-white rounded-lg shadow-xl border border-gray-200 min-w-[150px] z-50">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  handleLanguageChange(lang.code);
                  document.getElementById('language-dropdown').classList.add('hidden');
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-100 transition-colors ${
                  currentLanguage === lang.code ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                } ${lang.code === languages.length - 1 ? '' : 'border-b border-gray-100'}`}
                dir={lang.code === 'ar' || lang.code === 'he' ? 'rtl' : 'ltr'}
              >
                <span className="text-lg">{lang.flag}</span>
                <span className="font-medium">{lang.name}</span>
                {currentLanguage === lang.code && <span className="ml-auto text-blue-500">✓</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSwitcher;