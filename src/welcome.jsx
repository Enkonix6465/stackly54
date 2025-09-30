import React, { useState, useEffect } from "react";
import background from './assets/welcome.jpg'; 
import logo from './assets/logo.png';
import { useNavigate } from "react-router-dom";
import { registerUser } from './utils/userRegistration.js';

// Hardcoded admin credentials
const ADMIN = {
  email: "admin@enkonix.in",
  password: "admin123",
  firstName: "Admin",
  lastName: "User"
};

export default function Welcome() {
  // Language states
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [currentLangCode, setCurrentLangCode] = useState("en");
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  // Helper functions
  const t = (key) => translations[currentLangCode][key] || translations.en[key];
  const isRTL = currentLangCode === 'ar' || currentLangCode === 'he';

  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang.name);
    setCurrentLangCode(lang.code);
    setShowLanguageDropdown(false);
  };
  
  // Language options
  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'he', name: 'עברית', flag: '🇮🇱' }
  ];

  // Translation objects
  const translations = {
    en: {
      welcomeBack: "Welcome back",
      enterDetails: "Please enter your details.",
      signUp: "Sign Up",
      createAccount: "Create your account.",
      firstName: "First Name",
      lastName: "Last Name",
      email: "E-mail",
      phoneNumber: "Phone Number",
      password: "Password",
      logIn: "Log in",
      forgotPassword: "Forgot password?",
      dontHaveAccount: "Don't have an account?",
      registerHere: "Register here",
      alreadyHaveAccount: "Already have an account?",
      enterFirstName: "Enter your first name",
      enterLastName: "Enter your last name",
      enterEmail: "Enter your e-mail",
      enterPhoneNumber: "Enter your phone number",
      enterPassword: "Enter your password",
      enterRegisteredEmail: "Enter your registered email",
      newPassword: "New Password",
      confirmPassword: "Confirm Password",
      resetPassword: "Reset Password",
      passwordUpdated: "Password updated!",
      backToLogin: "Back to Login",
      thanksForRegistering: "Thanks for registering!",
      close: "Close",
      next: "Next",
      emailNotFound: "Email not found",
      invalidCredentials: "Invalid credentials",
      fillAllFields: "Please fill all fields",
      passwordsDoNotMatch: "Passwords do not match",
      unexpectedError: "Unexpected error. Try again."
    },
    ar: {
      welcomeBack: "مرحباً بعودتك",
      enterDetails: "يرجى إدخال التفاصيل الخاصة بك.",
      signUp: "إنشاء حساب",
      createAccount: "أنشئ حسابك.",
      firstName: "الاسم الأول",
      lastName: "اسم العائلة",
      email: "البريد الإلكتروني",
      phoneNumber: "رقم الهاتف",
      password: "كلمة المرور",
      logIn: "تسجيل الدخول",
      forgotPassword: "نسيت كلمة المرور؟",
      dontHaveAccount: "ليس لديك حساب؟",
      registerHere: "سجل هنا",
      alreadyHaveAccount: "هل لديك حساب بالفعل؟",
      enterFirstName: "أدخل اسمك الأول",
      enterLastName: "أدخل اسم العائلة",
      enterEmail: "أدخل بريدك الإلكتروني",
      enterPhoneNumber: "أدخل رقم هاتفك",
      enterPassword: "أدخل كلمة المرور",
      enterRegisteredEmail: "أدخل بريدك الإلكتروني المسجل",
      newPassword: "كلمة المرور الجديدة",
      confirmPassword: "تأكيد كلمة المرور",
      resetPassword: "إعادة تعيين كلمة المرور",
      passwordUpdated: "تم تحديث كلمة المرور!",
      backToLogin: "العودة لتسجيل الدخول",
      thanksForRegistering: "شكراً لك على التسجيل!",
      close: "إغلاق",
      next: "التالي",
      emailNotFound: "البريد الإلكتروني غير موجود",
      invalidCredentials: "بيانات اعتماد غير صحيحة",
      fillAllFields: "يرجى ملء جميع الحقول",
      passwordsDoNotMatch: "كلمات المرور غير متطابقة",
      unexpectedError: "خطأ غير متوقع. حاول مرة أخرى."
    },
    he: {
      welcomeBack: "ברוכים השבים",
      enterDetails: "אנא הזן את הפרטים שלך.",
      signUp: "הרשמה",
      createAccount: "צור את החשבון שלך.",
      firstName: "שם פרטי",
      lastName: "שם משפחה",
      email: "דוא״ל",
      phoneNumber: "מספר טלפון",
      password: "סיסמה",
      logIn: "התחברות",
      forgotPassword: "שכחת סיסמה?",
      dontHaveAccount: "אין לך חשבון?",
      registerHere: "הירשם כאן",
      alreadyHaveAccount: "כבר יש לך חשבון?",
      enterFirstName: "הזן את שמך הפרטי",
      enterLastName: "הזן את שם המשפחה",
      enterEmail: "הזן את כתובת הדוא״ל שלך",
      enterPhoneNumber: "הזן את מספר הטלפון שלך",
      enterPassword: "הזן את הסיסמה שלך",
      enterRegisteredEmail: "הזן את כתובת הדוא״ל הרשומה שלך",
      newPassword: "סיסמה חדשה",
      confirmPassword: "אישור סיסמה",
      resetPassword: "איפוס סיסמה",
      passwordUpdated: "הסיסמה עודכנה!",
      backToLogin: "חזרה להתחברות",
      thanksForRegistering: "תודה על ההרשמה!",
      close: "סגור",
      next: "הבא",
      emailNotFound: "דוא״ל לא נמצא",
      invalidCredentials: "פרטי התחברות שגויים",
      fillAllFields: "אנא מלא את כל השדות",
      passwordsDoNotMatch: "הסיסמאות אינן תואמות",
      unexpectedError: "שגיאה לא צפויה. נסה שוב."
    }
  };
  
  // Forgot password states
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotStep, setForgotStep] = useState(0); // 0: ask email, 1: ask new pass
  const [forgotError, setForgotError] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [forgotSuccess, setForgotSuccess] = useState(false);
  // Set a default user for testing if not already set
  useEffect(() => {
    if (!localStorage.getItem("currentUser")) {
      localStorage.setItem("currentUser", JSON.stringify({ firstName: "John", lastName: "Doe" }));
    }
  }, []);

  // Close language dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showLanguageDropdown && !event.target.closest('.language-dropdown')) {
        setShowLanguageDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showLanguageDropdown]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showSignup, setShowSignup] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [showThanks, setShowThanks] = useState(false);
  const [loginError, setLoginError] = useState("");
  const navigate = useNavigate();
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  // Store signup details in localStorage and register user for admin dashboard
  function handleSignup(e) {
    e.preventDefault();
    
    // Store in existing users array for login functionality
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    users.push({ firstName, lastName, email, password, loginDate: new Date().toISOString() });
    localStorage.setItem("users", JSON.stringify(users));
    
    // Register user for admin dashboard
    const registrationResult = registerUser({
      name: `${firstName} ${lastName}`,
      email: email,
      phone: phone || '', // Include phone number if provided
      source: 'Welcome Page Registration',
      additionalInfo: {
        firstName: firstName,
        lastName: lastName,
        hasPassword: true
      }
    });
    
    if (registrationResult.success) {
      // Dispatch event to notify admin dashboard
      window.dispatchEvent(new CustomEvent('userRegistrationUpdated'));
      setShowSignup(false);
      setShowThanks(true);
    } else {
      // Handle registration error
      alert(registrationResult.message || 'Registration failed. Please try again.');
    }
  }

  // Handle login
  function handleLogin(e) {
    e.preventDefault();
    // Check admin
    if (email === ADMIN.email && password === ADMIN.password) {
      localStorage.setItem("currentUser", JSON.stringify(ADMIN));
      navigate("/admin-dashboard");
      return;
    }
    // Check users
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      navigate("/home1");
      return;
    }
    setLoginError(translations[currentLangCode].invalidCredentials);
  }

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-cover bg-center ${isRTL ? 'rtl' : 'ltr'}`}
      style={{ backgroundImage: `url(${background})`, direction: isRTL ? 'rtl' : 'ltr' }}
    >
      <div className={`w-full max-w-md mx-auto rounded-xl p-10 shadow-2xl relative ${theme === "dark" ? "bg-black" : "bg-white/10 backdrop-blur"}`}>
        {/* Logo at the top */}
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Logo" className="h-16 w-auto" />
        </div>
        {/* Language Dropdown */}
        <div className="absolute top-4 left-4 relative language-dropdown">
          <button
            onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
            className={`w-12 h-12 rounded-full border-2 transition-all duration-300 flex items-center justify-center
              ${theme === "dark" 
                ? "bg-gray-800 text-cyan-400 shadow-lg shadow-cyan-400/30 hover:shadow-cyan-400/50" 
                : "bg-white text-gray-600 hover:border-gray-400"}`}
            style={{ borderColor: '#B16B6B' }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
            </svg>
          </button>
          {showLanguageDropdown && (
            <div className={`absolute top-14 left-0 min-w-[150px] rounded-lg shadow-lg z-50 ${theme === "dark" ? "bg-gray-800 border border-gray-600" : "bg-white border border-gray-200"}`}>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang)}
                  className={`w-full px-4 py-2 text-left flex items-center space-x-2 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg transition-colors
                    ${selectedLanguage === lang.name 
                      ? (theme === "dark" ? "bg-gray-700 text-cyan-400" : "bg-gray-100 text-gray-900") 
                      : (theme === "dark" ? "text-white hover:bg-gray-700" : "text-gray-700 hover:bg-gray-100")}`}
                >
                  <span className="text-lg">{lang.flag}</span>
                  <span className="text-sm font-medium">{lang.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Toggle Button */}
        <button
          onClick={toggleTheme}
          className={`absolute top-4 right-4 w-12 h-12 rounded-full border-2 transition-all duration-300 flex items-center justify-center
            ${theme === "dark" 
              ? "bg-gray-800 text-cyan-400 shadow-lg shadow-cyan-400/30 hover:shadow-cyan-400/50" 
              : "bg-white text-gray-600 hover:border-gray-400"}`}
          style={{ borderColor: '#B16B6B' }}
        >
          {theme === "light" ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
        </button>
        {showSignup ? (
          <>
            <h2 className={`text-3xl font-bold mb-2 text-center ${theme === "dark" ? "text-white" : "text-white"}`}>{t('signUp')}</h2>
            <p className={`mb-8 text-center ${theme === "dark" ? "text-gray-300" : "text-gray-200"}`}>{t('createAccount')}</p>
            <form className="space-y-5" onSubmit={handleSignup}>
              {/* First Name */}
              <div>
                <label className={`block mb-1 font-medium ${theme === "dark" ? "text-white" : "text-black"}`}>{t('firstName')}</label>
                <input
                  type="text"
                  className={`w-full border rounded-lg px-4 py-3 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 ${theme === "dark" ? "bg-gray-800 text-white border-gray-600" : "bg-white/20 text-black border-white/30"}`}
                  placeholder={t('enterFirstName')}
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  required
                />
              </div>
              {/* Last Name */}
              <div>
                <label className={`block mb-1 font-medium ${theme === "dark" ? "text-white" : "text-black"}`}>{t('lastName')}</label>
                <input
                  type="text"
                  className={`w-full border rounded-lg px-4 py-3 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 ${theme === "dark" ? "bg-gray-800 text-white border-gray-600" : "bg-white/20 text-black border-white/30"}`}
                  placeholder={t('enterLastName')}
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  required
                />
              </div>
              {/* Email */}
              <div>
                <label className={`block mb-1 font-medium ${theme === "dark" ? "text-white" : "text-black"}`}>{t('email')}</label>
                <input
                  type="email"
                  className={`w-full border rounded-lg px-4 py-3 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 ${theme === "dark" ? "bg-gray-800 text-white border-gray-600" : "bg-white/20 text-white border-white/30"}`}
                  placeholder={t('enterEmail')}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
              {/* Phone Number */}
              <div>
                <label className={`block mb-1 font-medium ${theme === "dark" ? "text-white" : "text-black"}`}>{t('phoneNumber')}</label>
                <input
                  type="tel"
                  className={`w-full border rounded-lg px-4 py-3 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 ${theme === "dark" ? "bg-gray-800 text-white border-gray-600" : "bg-white/20 text-white border-white/30"}`}
                  placeholder={t('enterPhoneNumber')}
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>
              {/* Password */}
              <div>
                <label className={`block mb-1 font-medium ${theme === "dark" ? "text-white" : "text-black"}`}>{t('password')}</label>
                <input
                  type="password"
                  className={`w-full border rounded-lg px-4 py-3 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 ${theme === "dark" ? "bg-gray-800 text-white border-gray-600" : "bg-white/20 text-white border-white/30"}`}
                  placeholder={t('enterPassword')}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
              {/* Signup button */}
              <button
                type="submit"
                className={`w-full py-3 rounded-lg font-semibold text-lg transition ${theme === "dark" ? "bg-[#B16B6B] text-white hover:bg-black" : "bg-black text-white hover:bg-gray-900"}`}
              >
                {t('signUp')}
              </button>
            </form>
            <p className={`text-center text-sm mt-8 ${theme === "dark" ? "text-white" : "black"}`}>
              {t('alreadyHaveAccount')}{" "}
              <a href="#" className="text-[#B16B6B] font-medium hover:underline" onClick={e => { e.preventDefault(); setShowSignup(false); }}>
                {t('logIn')}
              </a>
            </p>
          </>
        ) : (
          <>
            <h2 className={`text-3xl font-bold mb-2 text-center ${theme === "dark" ? "text-white" : "text-white"}`}>{t('welcomeBack')}</h2>
            <p className={`mb-8 text-center ${theme === "dark" ? "text-gray-300" : "text-gray-200"}`}>{t('enterDetails')}</p>
            {!showForgot ? (
              <>
                <form className="space-y-5" onSubmit={handleLogin}>
                  {/* Email */}
                  <div>
                    <label className={`block mb-1 font-medium ${theme === "dark" ? "text-white" : "text-black"}`}>{t('email')}</label>
                    <input
                      type="email"
                      className={`w-full border rounded-lg px-4 py-3 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 ${theme === "dark" ? "bg-gray-800 text-white border-gray-600" : "bg-white/20 text-black border-white/30"}`}
                      placeholder={t('enterEmail')}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  {/* Password */}
                  <div>
                    <label className={`block mb-1 font-medium ${theme === "dark" ? "text-white" : "text-black"}`}>{t('password')}</label>
                    <input
                      type="password"
                      className={`w-full border rounded-lg px-4 py-3 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 ${theme === "dark" ? "bg-gray-800 text-white border-gray-600" : "bg-white/20 text-black border-white/30"}`}
                      placeholder={t('enterPassword')}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  {/* Login button */}
                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg font-semibold text-lg transition text-white"
                    style={{ background: 'rgb(177, 107, 107)' }}
                  >
                    {t('logIn')}
                  </button>
                  {/* Forgot password button below login button */}
                  <button
                    type="button"
                    className={`w-full mt-2 py-2 rounded-lg font-medium bg-transparent hover:underline text-sm ${theme === 'dark' ? 'text-white' : 'text-[#000]'}`}
                    onClick={() => { setShowForgot(true); setForgotStep(0); setForgotError(""); setForgotSuccess(false); }}
                  >
                    {t('forgotPassword')}
                  </button>
                </form>
                {loginError && <p className="text-red-400 text-center mt-2">{t('invalidCredentials')}</p>}
                <div className="flex justify-end mt-4">
                  <span className={`text-sm ${theme === "dark" ? "text-gray-300" : "text-black"}`}>
                    {t('dontHaveAccount')}{" "}
                    <a href="#" className="text-[#000] font-medium hover:underline" onClick={e => { e.preventDefault(); setShowSignup(true); }}>
                      <span className={theme === 'dark' ? 'text-white' : 'text-[#000]'}>{t('registerHere')}</span>
                    </a>
                  </span>
                </div>
              </>
            ) : (
              <>
                {/* Forgot password flow */}
                {forgotStep === 0 && !forgotSuccess && (
                  <form className="space-y-5" onSubmit={e => {
                    e.preventDefault();
                    setForgotError("");
                    const users = JSON.parse(localStorage.getItem("users") || "[]");
                    const user = users.find(u => u.email === forgotEmail);
                    if (!user) {
                      setForgotError(translations[currentLangCode].emailNotFound);
                    } else {
                      setForgotStep(1);
                    }
                  }}>
                    <div>
                      <label className={`block mb-1 font-medium ${theme === "dark" ? "text-white" : "text-black"}`}>{t('enterRegisteredEmail')}</label>
                      <input
                        type="email"
                        className={`w-full border rounded-lg px-4 py-3 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 ${theme === "dark" ? "bg-gray-800 text-white border-gray-600" : "bg-white/20 text-black border-white/30"}`}
                        placeholder={t('email')}
                        value={forgotEmail}
                        onChange={e => setForgotEmail(e.target.value)}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-lg font-semibold text-lg transition text-white"
                      style={{ background: 'rgb(177, 107, 107)' }}
                    >
                      {t('next')}
                    </button>
                    {forgotError && <p className="text-red-400 text-center mt-2">{forgotError === "Email not found" ? t('emailNotFound') : forgotError}</p>}
                  </form>
                )}
                {forgotStep === 1 && !forgotSuccess && (
                  <form className="space-y-5" onSubmit={e => {
                    e.preventDefault();
                    setForgotError("");
                    if (!newPass || !confirmPass) {
                      setForgotError(translations[currentLangCode].fillAllFields);
                      return;
                    }
                    if (newPass !== confirmPass) {
                      setForgotError(translations[currentLangCode].passwordsDoNotMatch);
                      return;
                    }
                    // Update password in localStorage
                    const users = JSON.parse(localStorage.getItem("users") || "[]");
                    const idx = users.findIndex(u => u.email === forgotEmail);
                    if (idx !== -1) {
                      users[idx].password = newPass;
                      localStorage.setItem("users", JSON.stringify(users));
                      setForgotSuccess(true);
                    } else {
                      setForgotError(translations[currentLangCode].unexpectedError);
                    }
                  }}>
                    <div>
                      <label className={`block mb-1 font-medium ${theme === "dark" ? "text-white" : "text-black"}`}>{t('newPassword')}</label>
                      <input
                        type="password"
                        className={`w-full border rounded-lg px-4 py-3 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 ${theme === "dark" ? "bg-gray-800 text-white border-gray-600" : "bg-white/20 text-black border-white/30"}`}
                        placeholder={t('newPassword')}
                        value={newPass}
                        onChange={e => setNewPass(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className={`block mb-1 font-medium ${theme === "dark" ? "text-white" : "text-black"}`}>{t('confirmPassword')}</label>
                      <input
                        type="password"
                        className={`w-full border rounded-lg px-4 py-3 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 ${theme === "dark" ? "bg-gray-800 text-white border-gray-600" : "bg-white/20 text-black border-white/30"}`}
                        placeholder={t('confirmPassword')}
                        value={confirmPass}
                        onChange={e => setConfirmPass(e.target.value)}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-lg font-semibold text-lg transition text-white"
                      style={{ background: 'rgb(177, 107, 107)' }}
                    >
                      {t('resetPassword')}
                    </button>
                    {forgotError && <p className="text-red-400 text-center mt-2">{
                      forgotError === "Please fill all fields" ? t('fillAllFields') :
                      forgotError === "Passwords do not match" ? t('passwordsDoNotMatch') :
                      forgotError === "Unexpected error. Try again." ? t('unexpectedError') : forgotError
                    }</p>}
                  </form>
                )}
                {forgotSuccess && (
                  <div className="text-center py-8">
                    <h3 className="text-2xl font-bold mb-4 text-[#B16B6B]">{t('passwordUpdated')}</h3>
                    <button
                      className="mt-4 px-6 py-2 bg-[#B16B6B] text-white rounded hover:bg-[#a05c5c] transition"
                      onClick={() => { setShowForgot(false); setForgotStep(0); setForgotEmail(""); setNewPass(""); setConfirmPass(""); setForgotSuccess(false); }}
                    >
                      {t('backToLogin')}
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
        {showThanks && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className={`bg-white rounded-lg shadow-lg p-8 text-center ${isRTL ? 'rtl' : 'ltr'}`} style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
              <h3 className="text-2xl font-bold mb-4 text-[#B16B6B]">{t('thanksForRegistering')}</h3>
              <button
                className="mt-4 px-6 py-2 bg-[#B16B6B] text-white rounded hover:bg-[#a05c5c] transition"
                onClick={() => setShowThanks(false)}
              >
                {t('close')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

