import React, { useState, useEffect } from "react";
import Header from "../Header";
import Footer from "../footer";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useScrollToTop } from "../hooks/useScrollToTop";
import formSection from "../assets/formSection.jpg";
import getInTouchVideo from "../assets/getInTouch.mp4";
import globe from "../assets/globe.jpeg";

// Translation objects
const translations = {
  en: {
    // Hero section
    heroTitle: "Contact Customer Support",
    heroSubtitle: "Need help with your order, have a question about our products, or want to get in touch with our e-commerce team? We're here to help you 7 days a week.",
    
    // Contact cards
    customerSupport: "Customer Support",
    customerSupportDesc: "Call us for help with orders, returns, shipping, or product questions. Our support team is available 7 days a week, 8 AM to 10 PM EST.",
    emailUs: "Email Us",
    emailUsDesc: "Email us for order support, business inquiries, or partnership opportunities. We respond within 24 hours.",
    headOffice: "Head Office",
    headOfficeDesc: "Visit our headquarters for business meetings or to learn more about our company. Please schedule an appointment in advance.",
    headOfficeLocation: "EcomShop HQ, New York",
    
    // Get in touch form
    getInTouch: "Get In Touch",
    name: "Name",
    orderNumber: "Order Number (optional)",
    email: "Email",
    phone: "Phone (optional)",
    message: "Message",
    enterYourName: "Enter your name",
    ifContactingAboutOrder: "If contacting about an order",
    enterYourEmail: "Enter your email address",
    enterYourPhone: "Enter your phone number",
    howCanWeHelp: "How can we help you? (e.g. order issue, return, product question, business inquiry)",
    sendMessage: "Send Message",
    messageSentSuccess: "Message sent successfully! We'll get back to you soon.",
    
    // Find us section
    findUs: "Find Us",
    businessHours: "Business Hours",
    mondayFriday: "Monday - Friday",
    saturday: "Saturday",
    sunday: "Sunday",
    closed: "Closed",
    gettingHere: "Getting Here",
    subwayTrains: "Subway: 4, 5, 6 trains",
    busRoutes: "Bus: M1, M2, M3",
    parkingAvailable: "Parking available",
    contactInfo: "Contact Info",
    wellnessCenterNYC: "Wellness Center NYC",
    
    // FAQ section
    faqTitle: "Frequently Asked Questions",
    faq1Question: "How can I check my order status?",
    faq1Answer: "You can track your order status by logging into your account and visiting the \"My Orders\" section. You'll also receive email updates as your order is processed and shipped.",
    faq2Question: "What are your shipping options and delivery times?",
    faq2Answer: "{t('faq2Answer')}",
    faq3Question: "How do I return an item or get a refund?",
    faq3Answer: "You can start a return or request a refund within 30 days of delivery. Visit our Returns Center or contact support for step-by-step instructions. Refunds are processed within 3-5 business days after we receive your return.",
    faq4Question: "What payment methods do you accept? Is my information secure?",
    faq4Answer: "We accept all major credit/debit cards, PayPal, and other secure payment options. Your information is encrypted and protected by industry-standard security protocols.",
    faq5Question: "How do I create an account or subscribe to your newsletter?",
    faq5Answer: "You can create an account during checkout or by clicking \"Sign Up\" at the top of our site. To get exclusive deals and updates, subscribe to our newsletter at the bottom of any page.",
    
    // Newsletter section
    stayConnectedTitle: "Stay Connected & Save",
    stayConnectedDesc: "Join our e-commerce community for exclusive discounts, product launches, and shopping tips delivered straight to your inbox. Sign up and get 10% off your first order!",
    fullName: "Full Name",
    emailAddress: "Email Address",
    agreeToReceive: "I agree to receive wellness updates and special offers",
    subscribeToNewsletter: "Subscribe to Newsletter",
    messageSent: "Message sent!",
    
    // Contact details
    phoneNumber: "(+1) 800-555-ECOM",
    emailSupport: "support@ecomshop.com",
    phoneContact: "(+1) 555-123-4567",
    emailContact: "hello@wellness.com",
    
    // Business hours
    mondayFridayHours: "9:00 AM - 6:00 PM",
    saturdayHours: "10:00 AM - 4:00 PM",
    
    // Accessibility
    altContactForm: "Contact Form Section",
    altWellnessGlobe: "Wellness Globe",
    altMapLocation: "Wellness Center NYC Location"
  },
  
  ar: {
    // Hero section
    heroTitle: "اتصل بخدمة العملاء",
    heroSubtitle: "هل تحتاج مساعدة في طلبك، أو لديك سؤال حول منتجاتنا، أو تريد التواصل مع فريق التجارة الإلكترونية لدينا؟ نحن هنا لمساعدتك 7 أيام في الأسبوع.",
    
    // Contact cards
    customerSupport: "خدمة العملاء",
    customerSupportDesc: "اتصل بنا للحصول على المساعدة في الطلبات والمرتجعات والشحن أو أسئلة المنتجات. فريق الدعم متاح 7 أيام في الأسبوع، من 8 صباحاً إلى 10 مساءً بالتوقيت الشرقي.",
    emailUs: "راسلنا بالبريد الإلكتروني",
    emailUsDesc: "راسلنا بالبريد الإلكتروني للحصول على دعم الطلبات أو استفسارات العمل أو فرص الشراكة. نحن نرد خلال 24 ساعة.",
    headOffice: "المكتب الرئيسي",
    headOfficeDesc: "قم بزيارة مقرنا الرئيسي للاجتماعات التجارية أو لمعرفة المزيد عن شركتنا. يرجى تحديد موعد مسبقاً.",
    headOfficeLocation: "مقر متجر إي كوم، نيويورك",
    
    // Get in touch form
    getInTouch: "تواصل معنا",
    name: "الاسم",
    orderNumber: "رقم الطلب (اختياري)",
    email: "البريد الإلكتروني",
    phone: "الهاتف (اختياري)",
    message: "الرسالة",
    enterYourName: "أدخل اسمك",
    ifContactingAboutOrder: "إذا كنت تتواصل بخصوص طلب",
    enterYourEmail: "أدخل عنوان بريدك الإلكتروني",
    enterYourPhone: "أدخل رقم هاتفك",
    howCanWeHelp: "كيف يمكننا مساعدتك؟ (مثال: مشكلة في الطلب، إرجاع، سؤال عن منتج، استفسار تجاري)",
    sendMessage: "إرسال الرسالة",
    messageSentSuccess: "تم إرسال الرسالة بنجاح! سنتواصل معك قريباً.",
    
    // Find us section
    findUs: "اعثر علينا",
    businessHours: "ساعات العمل",
    mondayFriday: "الإثنين - الجمعة",
    saturday: "السبت",
    sunday: "الأحد",
    closed: "مغلق",
    gettingHere: "الوصول إلينا",
    subwayTrains: "المترو: خطوط 4، 5، 6",
    busRoutes: "الحافلة: M1، M2، M3",
    parkingAvailable: "موقف سيارات متاح",
    contactInfo: "معلومات الاتصال",
    wellnessCenterNYC: "مركز العافية نيويورك",
    
    // FAQ section
    faqTitle: "الأسئلة الشائعة",
    faq1Question: "كيف يمكنني التحقق من حالة طلبي؟",
    faq1Answer: "يمكنك تتبع حالة طلبك عن طريق تسجيل الدخول إلى حسابك وزيارة قسم \"طلباتي\". ستتلقى أيضاً تحديثات بالبريد الإلكتروني أثناء معالجة وشحن طلبك.",
    faq2Question: "ما هي خيارات الشحن وأوقات التسليم؟",
    faq2Answer: "نقدم الشحن العادي والسريع والسريع جداً. تختلف أوقات التسليم حسب الموقع وطريقة الشحن، لكن معظم الطلبات تصل خلال 2-7 أيام عمل. ستشاهد جميع الخيارات عند الدفع.",
    faq3Question: "كيف يمكنني إرجاع عنصر أو الحصول على استرداد؟",
    faq3Answer: "يمكنك بدء عملية إرجاع أو طلب استرداد خلال 30 يوماً من التسليم. قم بزيارة مركز الإرجاع أو اتصل بالدعم للحصول على تعليمات خطوة بخطوة. يتم معالجة الاسترداد خلال 3-5 أيام عمل بعد استلام إرجاعك.",
    faq4Question: "ما طرق الدفع التي تقبلونها؟ هل معلوماتي آمنة؟",
    faq4Answer: "نقبل جميع بطاقات الائتمان/الخصم الرئيسية وPayPal وخيارات الدفع الآمنة الأخرى. معلوماتك مشفرة ومحمية ببروتوكولات الأمان المعيارية في الصناعة.",
    faq5Question: "كيف يمكنني إنشاء حساب أو الاشتراك في النشرة الإخبارية؟",
    faq5Answer: "يمكنك إنشاء حساب أثناء الدفع أو بالنقر على \"تسجيل\" في أعلى موقعنا. للحصول على صفقات وتحديثات حصرية، اشترك في نشرتنا الإخبارية في أسفل أي صفحة.",
    
    // Newsletter section
    stayConnectedTitle: "ابق متصلاً ووفر",
    stayConnectedDesc: "انضم إلى مجتمع التجارة الإلكترونية للحصول على خصومات حصرية وإطلاق المنتجات ونصائح التسوق التي تُسلم مباشرة إلى صندوق بريدك. سجل واحصل على خصم 10% على طلبك الأول!",
    fullName: "الاسم الكامل",
    emailAddress: "عنوان البريد الإلكتروني",
    agreeToReceive: "أوافق على تلقي تحديثات العافية والعروض الخاصة",
    subscribeToNewsletter: "اشترك في النشرة الإخبارية",
    messageSent: "تم إرسال الرسالة!",
    
    // Contact details
    phoneNumber: "(+1) 800-555-ECOM",
    emailSupport: "support@ecomshop.com",
    phoneContact: "(+1) 555-123-4567",
    emailContact: "hello@wellness.com",
    
    // Business hours
    mondayFridayHours: "9:00 ص - 6:00 م",
    saturdayHours: "10:00 ص - 4:00 م",
    
    // Accessibility
    altContactForm: "قسم نموذج الاتصال",
    altWellnessGlobe: "كرة العافية الأرضية",
    altMapLocation: "موقع مركز العافية نيويورك"
  },
  
  he: {
    // Hero section
    heroTitle: "צור קשר עם שירות הלקוחות",
    heroSubtitle: "זקוק לעזרה עם ההזמנה, יש לך שאלה על המוצרים שלנו, או רוצה ליצור קשר עם צוות המסחר האלקטרוני שלנו? אנחנו כאן לעזור לך 7 ימים בשבוע.",
    
    // Contact cards
    customerSupport: "שירות לקוחות",
    customerSupportDesc: "התקשר אלינו לעזרה עם הזמנות, החזרות, משלוח או שאלות על מוצרים. צוות התמיכה שלנו זמין 7 ימים בשבוע, 8 בבוקר עד 10 בערב EST.",
    emailUs: "שלח לנו אימייל",
    emailUsDesc: "שלח לנו אימייל לתמיכה בהזמנות, פניות עסקיות או הזדמנויות שותפות. אנו מגיבים תוך 24 שעות.",
    headOffice: "המשרד הראשי",
    headOfficeDesc: "בקר במטה שלנו לפגישות עסקיות או כדי ללמוד עוד על החברה שלנו. אנא קבע פגישה מראש.",
    headOfficeLocation: "מטה אי-קום שופ, ניו יורק",
    
    // Get in touch form
    getInTouch: "צור קשר",
    name: "שם",
    orderNumber: "מספר הזמנה (אופציונלי)",
    email: "אימייל",
    phone: "טלפון (אופציונלי)",
    message: "הודעה",
    enterYourName: "הזן את שמך",
    ifContactingAboutOrder: "אם פונה בקשר להזמנה",
    enterYourEmail: "הזן את כתובת האימייל שלך",
    enterYourPhone: "הזן את מספר הטלפון שלך",
    howCanWeHelp: "איך נוכל לעזור לך? (לדוגמה: בעיה בהזמנה, החזרה, שאלה על מוצר, פנייה עסקית)",
    sendMessage: "שלח הודעה",
    messageSentSuccess: "ההודעה נשלחה בהצלחה! ניצור איתך קשר בקרוב.",
    
    // Find us section
    findUs: "מצא אותנו",
    businessHours: "שעות פעילות",
    mondayFriday: "יום ב' - יום ו'",
    saturday: "יום שבת",
    sunday: "יום ראשון",
    closed: "סגור",
    gettingHere: "הגעה אלינו",
    subwayTrains: "רכבת תחתית: קווים 4, 5, 6",
    busRoutes: "אוטובוס: M1, M2, M3",
    parkingAvailable: "חניה זמינה",
    contactInfo: "פרטי התקשרות",
    wellnessCenterNYC: "מרכז בריאות ניו יורק",
    
    // FAQ section
    faqTitle: "שאלות נפוצות",
    faq1Question: "איך אני יכול לבדוק את סטטוס ההזמנה שלי?",
    faq1Answer: "תוכל לעקוב אחר סטטוס ההזמנה על ידי התחברות לחשבון שלך וביקור בקטע \"ההזמנות שלי\". תקבל גם עדכונים באימייל כשההזמנה שלך מעובדת ונשלחת.",
    faq2Question: "מה האפשרויות למשלוח וזמני המסירה?",
    faq2Answer: "אנו מציעים משלוח רגיל, מהיר ומהיר במיוחד. זמני המסירה משתנים לפי מיקום ושיטת משלוח, אך רוב ההזמנות מגיעות תוך 2-7 ימי עסקים. תראה את כל האפשרויות בתשלום.",
    faq3Question: "איך אני יכול להחזיר פריט או לקבל החזר?",
    faq3Answer: "תוכל להתחיל החזרה או לבקש החזר תוך 30 יום מהמסירה. בקר במרכז ההחזרות שלנו או צור קשר עם התמיכה להוראות צעד אחר צעד. החזרים מעובדים תוך 3-5 ימי עסקים אחרי שאנו מקבלים את ההחזרה שלך.",
    faq4Question: "אילו אמצעי תשלום אתם מקבלים? האם המידע שלי מאובטח?",
    faq4Answer: "אנו מקבלים את כל כרטיסי האשראי/החיוב הגדולים, PayPal ואפשרויות תשלום מאובטחות אחרות. המידע שלך מוצפן ומוגן על ידי פרוטוקולי אבטחה סטנדרטיים בתעשייה.",
    faq5Question: "איך אני יכול ליצור חשבון או להירשם לניוזלטר?",
    faq5Answer: "תוכל ליצור חשבון במהלך התשלום או על ידי לחיצה על \"הרשמה\" בראש האתר שלנו. כדי לקבל מבצעים ועדכונים בלעדיים, הירשם לניוזלטר שלנו בתחתית כל עמוד.",
    
    // Newsletter section
    stayConnectedTitle: "הישאר מחובר וחסוך",
    stayConnectedDesc: "הצטרף לקהילת המסחר האלקטרוני שלנו להנחות בלעדיות, השקות מוצרים וטיפים לקניות שמגיעים ישירות לתיבת הדואר שלך. הירשם וקבל 10% הנחה על ההזמנה הראשונה שלך!",
    fullName: "שם מלא",
    emailAddress: "כתובת אימייל",
    agreeToReceive: "אני מסכים לקבל עדכוני בריאות והצעות מיוחדות",
    subscribeToNewsletter: "הירשם לניוזלטר",
    messageSent: "ההודעה נשלחה!",
    
    // Contact details
    phoneNumber: "(+1) 800-555-ECOM",
    emailSupport: "support@ecomshop.com",
    phoneContact: "(+1) 555-123-4567",
    emailContact: "hello@wellness.com",
    
    // Business hours
    mondayFridayHours: "9:00 בבוקר - 6:00 בערב",
    saturdayHours: "10:00 בבוקר - 4:00 בערב",
    
    // Accessibility
    altContactForm: "קטע טופס יצירת קשר",
    altWellnessGlobe: "כדור הארץ לבריאות",
    altMapLocation: "מיקום מרכז בריאות ניו יורק"
  }
};

function ContactUs() {
  const [messageSent, setMessageSent] = useState(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Language states
  const [currentLangCode, setCurrentLangCode] = useState('en');
  
  // Helper functions
  const t = (key) => {
    try {
      // Check if translations exist
      if (!translations || typeof translations !== 'object') {
        console.warn('Translations object not found, using key as fallback');
        return key;
      }
      
      // Check if current language exists
      if (!translations[currentLangCode]) {
        console.warn(`Language '${currentLangCode}' not found, falling back to English`);
        return translations.en?.[key] || key;
      }
      
      // Get translation for current language or fall back to English or key
      const translation = translations[currentLangCode][key] || translations.en?.[key] || key;
      
      // Log missing translations in development
      if (translation === key && process.env.NODE_ENV === 'development') {
        console.warn(`Missing translation for key '${key}' in language '${currentLangCode}'`);
      }
      
      return translation;
    } catch (error) {
      console.error('Translation error:', error);
      return key;
    }
  };
  
  const isRTL = currentLangCode === 'ar' || currentLangCode === 'he';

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

  // Language change handling
  useEffect(() => {
    const handleLanguageChange = (event) => {
      if (event.detail && event.detail.code) {
        setCurrentLangCode(event.detail.code);
        // Update document language attribute
        document.documentElement.lang = event.detail.code;
        // Save preference
        localStorage.setItem('selectedLanguage', event.detail.code);
      }
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    
    // Load saved language preference with validation
    const savedLangCode = localStorage.getItem('selectedLanguage');
    const validLanguages = ['en', 'ar', 'he'];
    const defaultLang = validLanguages.includes(savedLangCode) ? savedLangCode : 'en';
    
    setCurrentLangCode(defaultLang);
    document.documentElement.lang = defaultLang;

    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessageSent(true);
    // Reset the notification after 3 seconds
    setTimeout(() => {
      setMessageSent(false);
    }, 3000);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setNewsletterSubscribed(true);
    // Reset the notification after 3 seconds
    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 3000);
  };

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? -1 : index);
  };

  return (
    <div 
      className={`min-h-screen ${isDarkMode ? 'bg-black' : 'bg-white'} ${isRTL ? 'rtl' : 'ltr'}`}
      style={{ direction: isRTL ? 'rtl' : 'ltr' }}
      lang={currentLangCode}
    >
      <Header />
      {/* Section 1 */}
      <section className="w-full h-screen flex flex-col items-center justify-center relative overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={getInTouchVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 text-center">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4 transition-all duration-1000 ease-out animate-fade-in-up"
            style={{ color: "#E57373" }}
          >
            {t('heroTitle')}
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-white/90 transition-all duration-1000 ease-out delay-300 animate-fade-in-up-delay-1">
            {t('heroSubtitle')}
          </p>
        </div>
      </section>

             {/* Section 2 */}
      <section className={`w-full py-16 px-4 ${isDarkMode ? 'bg-black' : 'bg-white'} text-white flex flex-col items-center justify-center`}>
        <div className="text-center max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Phone Card */}
            <div 
              className="bg-[#E57373] rounded-xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 animate-fade-in-up" 
              style={{ animationDelay: '0s', animationDuration: '1s', direction: isRTL ? 'rtl' : 'ltr' }}
            >
              <div className={`flex items-start mb-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-12 h-12 bg-white/20 rounded-full flex items-center justify-center ${isRTL ? 'ml-4' : 'mr-4'}`}>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
                </div>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h3 className="text-xl font-bold mb-2">{t('customerSupport')}</h3>
                  <p className="text-lg font-semibold">{t('phoneNumber')}</p>
                </div>
              </div>
              <p className={`text-white/80 text-sm ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('customerSupportDesc')}
              </p>
            </div>

            {/* Email Card */}
            <div 
              className="bg-[#E57373] rounded-xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 animate-fade-in-up" 
              style={{ animationDelay: '0.3s', animationDuration: '1s', direction: isRTL ? 'rtl' : 'ltr' }}
            >
              <div className={`flex items-start mb-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-12 h-12 bg-[#E57373]/20 rounded-full flex items-center justify-center ${isRTL ? 'ml-4' : 'mr-4'}`}>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                </div>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h3 className="text-xl font-bold mb-2">{t('emailUs')}</h3>
                  <p className="text-lg font-semibold">{t('emailSupport')}</p>
                </div>
              </div>
              <p className={`text-white text-sm ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('emailUsDesc')}
              </p>
            </div>

            {/* Location Card */}
            <div 
              className="bg-[#E57373] rounded-xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 animate-fade-in-up" 
              style={{ animationDelay: '0.6s', animationDuration: '1s', direction: isRTL ? 'rtl' : 'ltr' }}
            >
              <div className={`flex items-start mb-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-12 h-12 bg-white/20 rounded-full flex items-center justify-center ${isRTL ? 'ml-4' : 'mr-4'}`}>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
                </div>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h3 className="text-xl font-bold mb-2">{t('headOffice')}</h3>
                  <p className="text-lg font-semibold">{t('headOfficeLocation')}</p>
                </div>
              </div>
              <p className={`text-white/80 text-sm ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('headOfficeDesc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="w-full py-16 px-4 bg-[#E57373]">
        <div className="max-w-7xl mx-auto">
            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl font-bold text-center text-white leading-tight mb-8">
                {t('getInTouch')}
              </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 h-[600px]">
            {/* Left Column - Image */}
            <div className="flex flex-col">
              {/* Image - fills remaining height */}
              <div className="flex-1 rounded-xl overflow-hidden">
                <img
                  src={formSection}
                  alt={t('altContactForm')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

                                                   {/* Right Column - Contact Form */}
              <div 
                className={`${isDarkMode ? 'bg-black' : 'bg-[#E57373]/10'} rounded-xl p-8 shadow-lg`}
                style={{ direction: isRTL ? 'rtl' : 'ltr' }}
              >
               <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium text-[#E57373] mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                      {t('name')}
                    </label>
                    <input
                      required
                      type="text"
                      className={`w-full px-4 py-3 border border-[#E57373]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E57373] focus:border-transparent ${isDarkMode ? 'text-black placeholder-black' : ''} ${isRTL ? 'text-right' : 'text-left'}`}
                      placeholder={t('enterYourName')}
                      dir={isRTL ? 'rtl' : 'ltr'}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium text-[#E57373] mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                      {t('orderNumber')}
                    </label>
                    <input
                      type="text"
                      className={`w-full px-4 py-3 border border-[#E57373]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E57373] focus:border-transparent ${isDarkMode ? 'text-black placeholder-black' : ''} ${isRTL ? 'text-right' : 'text-left'}`}
                      placeholder={t('ifContactingAboutOrder')}
                      dir={isRTL ? 'rtl' : 'ltr'}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium text-[#E57373] mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('email')}
                  </label>
                  <input
                    required
                    type="email"
                    className={`w-full px-4 py-3 border border-[#E57373]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E57373] focus:border-transparent ${isDarkMode ? 'text-black placeholder-black' : ''} ${isRTL ? 'text-right' : 'text-left'}`}
                    placeholder={t('enterYourEmail')}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium text-[#E57373] mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('phone')}
                  </label>
                  <input
                    type="tel"
                    className={`w-full px-4 py-3 border border-[#E57373]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E57373] focus:border-transparent ${isDarkMode ? 'text-black placeholder-black' : ''} ${isRTL ? 'text-right' : 'text-left'}`}
                    placeholder={t('enterYourPhone')}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium text-[#E57373] mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('message')}
                  </label>
                  <textarea
                    required
                    rows="4"
                    className={`w-full px-4 py-3 border border-[#E57373]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E57373] focus:border-transparent ${isDarkMode ? 'text-black placeholder-black' : ''} ${isRTL ? 'text-right' : 'text-left'}`}
                    placeholder={t('howCanWeHelp')}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#E57373] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#E57373]/90 transition-colors"
                >
                  {t('sendMessage')}
                </button>
                {/* Success Notification */}
                {messageSent && (
                  <div className="mt-2 p-1 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">{t('messageSentSuccess')}</span>
                  </div>
                )}
              </form>
             </div>
          </div>
        </div>
      </section>

             {/* Section 4 */}
       <section className={`w-full py-16 px-4 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#E57373] mb-4">{t('findUs')}</h2>
          </div>

          {/* Three Cards on Top */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Business Hours Card */}
            <div className="bg-[#E57373]/10 border-2 border-[#E57373] rounded-xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className={`w-10 h-10 bg-[#E57373] rounded-full flex items-center justify-center ${isRTL ? 'ml-3' : 'mr-3'}`}>
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
                <h4 className="text-lg font-bold text-[#E57373]">
                  {t('businessHours')}
                </h4>
              </div>
              <div className="space-y-2 text-[#E57373]/80">
                <div className="flex justify-between">
                  <span>{t('mondayFriday')}</span>
                  <span>{t('mondayFridayHours')}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('saturday')}</span>
                  <span>{t('saturdayHours')}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('sunday')}</span>
                  <span>{t('closed')}</span>
                </div>
              </div>
            </div>

            {/* Getting Here Card */}
            <div className="bg-[#E57373]/10 border-2 border-[#E57373] rounded-xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className={`w-10 h-10 bg-[#E57373] rounded-full flex items-center justify-center ${isRTL ? 'ml-3' : 'mr-3'}`}>
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2c-4.42 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20v1h2.23l2-2H14l2 2h2v-1l-1.5-1c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-3.58-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-7H6V6h5v4zm5.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-7h-5V6h5v4z" />
                  </svg>
                </div>
                <h4 className="text-lg font-bold text-[#E57373]">
                  {t('gettingHere')}
                </h4>
              </div>
              <div className="space-y-3 text-[#E57373]/80">
                <div className="flex items-center">
                  <svg
                    className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2c-4.42 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20v1h2.23l2-2H14l2 2h2v-1l-1.5-1c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-3.58-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-7H6V6h5v4zm5.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-7h-5V6h5v4z" />
                  </svg>
                  <span>{t('subwayTrains')}</span>
                </div>
                <div className="flex items-center">
                  <svg
                    className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2c-4.42 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20v1h2.23l2-2H14l2 2h2v-1l-1.5-1c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-3.58-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-7H6V6h5v4zm5.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-7h-5V6h5v4z" />
                  </svg>
                  <span>{t('busRoutes')}</span>
                </div>
                <div className="flex items-center">
                  <svg
                    className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2c-4.42 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20v1h2.23l2-2H14l2 2h2v-1l-1.5-1c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-3.58-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-7H6V6h5v4zm5.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-7h-5V6h5v4z" />
                  </svg>
                  <span>{t('parkingAvailable')}</span>
                </div>
              </div>
            </div>

            {/* Contact Info Card */}
            <div className="bg-[#E57373]/10 border-2 border-[#E57373] rounded-xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className={`w-10 h-10 bg-[#E57373] rounded-full flex items-center justify-center ${isRTL ? 'ml-3' : 'mr-3'}`}>
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <h4 className="text-lg font-bold text-[#E57373]">
                  {t('contactInfo')}
                </h4>
              </div>
              <div className="space-y-3 text-[#E57373]/80">
                <div className="flex items-center">
                  <svg
                    className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  <span>{t('phoneContact')}</span>
                </div>
                <div className="flex items-center">
                  <svg
                    className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <span>{t('emailContact')}</span>
                </div>
                <div className="flex items-center">
                  <svg
                    className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  <span>{t('wellnessCenterNYC')}</span>
                </div>
              </div>
            </div>
          </div>

                     {/* Full Width Map */}
           <div className="bg-[#E57373]/10 border-2 border-[#E57373] rounded-xl shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425882353772!3d40.74076297144166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b30eac9f%3A0x2595e5b0b5b0b5b0!2sManhattan%2C%20New%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1703123456789!5m2!1sen!2sus"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: "8px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t('altMapLocation')}
            ></iframe>
          </div>
        </div>
      </section>

      {/* Section 5 */}
      <section className="w-full py-16 px-4 bg-[#E57373]">
        <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-center text-white mb-12">
              {t('faqTitle')}
            </h1>
                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
 
             {/* Right Column - Image */}
             <div className="flex items-center justify-center h-full">
               <div className="relative w-full h-full">
                 <img
                   src={globe}
                   alt={t('altWellnessGlobe')}
                   className="w-full h-full object-cover rounded-xl shadow-2xl"
                 />
                 <div className="absolute inset-0 bg-[#E57373]/10 rounded-xl"></div>
               </div>
             </div>
 
             {/* Left Column - FAQ Items */}
             <div className="space-y-4 h-full text-justify">
                             {/* FAQ Item 1: Order Status */}
                             <div className={`${isDarkMode ? 'bg-black' : 'bg-white'} rounded-xl shadow-lg overflow-hidden`}>
                               <button
                                 onClick={() => toggleFAQ(0)}
                                 className={`w-full px-6 py-4 text-left flex items-center justify-between transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-[#E57373]/10'}`}
                               >
                                 <h3 className="text-lg font-bold text-[#E57373]">
                                   {t('faq1Question')}
                                 </h3>
                                 <svg className={`w-5 h-5 text-[#E57373] transition-transform duration-300 ${openFAQ === 0 ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z" /></svg>
                               </button>
                               <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openFAQ === 0 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                 <div className="px-6 pb-4">
                                   <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>
                                     {t('faq1Answer')}
                                   </p>
                                 </div>
                               </div>
                             </div>

                             {/* FAQ Item 2: Shipping */}
                             <div className={`${isDarkMode ? 'bg-black' : 'bg-white'} rounded-xl shadow-lg overflow-hidden`}>
                               <button
                                 onClick={() => toggleFAQ(1)}
                                 className={`w-full px-6 py-4 text-left flex items-center justify-between transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-[#E57373]/10'}`}
                               >
                                 <h3 className="text-lg font-bold text-[#E57373]">
                                   {t('faq2Question')}
                                 </h3>
                                 <svg className={`w-5 h-5 text-[#E57373] transition-transform duration-300 ${openFAQ === 1 ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z" /></svg>
                               </button>
                               <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openFAQ === 1 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                 <div className="px-6 pb-4">
                                   <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>
                                     {t('faq2Answer')}
                                   </p>
                                 </div>
                               </div>
                             </div>

                             {/* FAQ Item 3: Returns & Refunds */}
                             <div className={`${isDarkMode ? 'bg-black' : 'bg-white'} rounded-xl shadow-lg overflow-hidden`}>
                               <button
                                 onClick={() => toggleFAQ(2)}
                                 className={`w-full px-6 py-4 text-left flex items-center justify-between transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-[#E57373]/10'}`}
                               >
                                 <h3 className="text-lg font-bold text-[#E57373]">
                                   {t('faq3Question')}
                                 </h3>
                                 <svg className={`w-5 h-5 text-[#E57373] transition-transform duration-300 ${openFAQ === 2 ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z" /></svg>
                               </button>
                               <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openFAQ === 2 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                 <div className="px-6 pb-4">
                                   <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>
                                     {t('faq3Answer')}
                                   </p>
                                 </div>
                               </div>
                             </div>

                             {/* FAQ Item 4: Payment & Security */}
                             <div className={`${isDarkMode ? 'bg-black' : 'bg-white'} rounded-xl shadow-lg overflow-hidden`}>
                               <button
                                 onClick={() => toggleFAQ(3)}
                                 className={`w-full px-6 py-4 text-left flex items-center justify-between transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-[#E57373]/10'}`}
                               >
                                 <h3 className="text-lg font-bold text-[#E57373]">
                                   {t('faq4Question')}
                                 </h3>
                                 <svg className={`w-5 h-5 text-[#E57373] transition-transform duration-300 ${openFAQ === 3 ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z" /></svg>
                               </button>
                               <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openFAQ === 3 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                 <div className="px-6 pb-4">
                                   <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>
                                     {t('faq4Answer')}
                                   </p>
                                 </div>
                               </div>
                             </div>

                             {/* FAQ Item 5: Account & Newsletter */}
                             <div className={`${isDarkMode ? 'bg-black' : 'bg-white'} rounded-xl shadow-lg overflow-hidden`}>
                               <button
                                 onClick={() => toggleFAQ(4)}
                                 className={`w-full px-6 py-4 text-left flex items-center justify-between transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-[#E57373]/10'}`}
                               >
                                 <h3 className="text-lg font-bold text-[#E57373]">
                                   {t('faq5Question')}
                                 </h3>
                                 <svg className={`w-5 h-5 text-[#E57373] transition-transform duration-300 ${openFAQ === 4 ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z" /></svg>
                               </button>
                               <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openFAQ === 4 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                 <div className="px-6 pb-4">
                                   <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>
                                     {t('faq5Answer')}
                                   </p>
                                 </div>
                               </div>
                             </div>
            </div>

          </div>
        </div>
      </section>

             {/* Section 6 */}
       <section className={`w-full py-16 px-4 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#E57373] mb-4">
              {t('stayConnectedTitle')}
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${isDarkMode ? 'text-white' : 'text-black'}`}>
              {t('stayConnectedDesc')}
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleNewsletterSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                required
                  type="text"
                  placeholder={t('fullName')}
                  className="w-full px-6 py-4 border-2 border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-black placeholder-black"
                />
              </div>
              <div>
                <input
                required
                  type="email"
                  placeholder={t('emailAddress')}
                  className="w-full px-6 py-4 border-2 border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-black placeholder-black"
                />
              </div>
            </div>

            <div className={`flex items-center justify-center ${isRTL ? 'space-x-reverse' : ''} space-x-4`}>
              <label className={`flex items-center cursor-pointer ${isRTL ? 'space-x-reverse space-x-3' : 'space-x-3'}`}>
                <input
                required
                  type="checkbox"
                  className="w-5 h-5 text-[#E57373] border-2 border-[#E57373]/30 rounded focus:ring-[#E57373]"
                />
                                 <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-black'}`}>
                   {t('agreeToReceive')}
                 </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full md:w-auto bg-[#E57373] text-white py-4 px-8 rounded-xl font-semibold text-lg hover:bg-[#E57373]/90 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              {t('subscribeToNewsletter')}
            </button>
            
            {/* Newsletter Subscription Notification */}
            {newsletterSubscribed && (
              <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center justify-center">
                <svg className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">{t('messageSent')}</span>
              </div>
            )}
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default ContactUs;
