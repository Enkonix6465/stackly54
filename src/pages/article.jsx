

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../Header';
import Footer from '../footer';
import morningWellness from '../assets/a1.jpg';
import mindfulMeditation from '../assets/a2.jpg';
import nutrition from '../assets/a3.jpg';

const Article = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);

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

  // Article data based on the featured articles
  const articles = {
    'new-arrivals': {
      title: "5 Must-Have Products from Our Latest Arrivals",
      author: "Ecom Team",
      authorInitial: "E",
      readTime: "6 min read",
      publishDate: "2d ago",
      category: "Shopping",
      image: morningWellness,
      content: `
        <p>Discover the hottest new products in our store and why customers are loving them! Our latest arrivals feature innovative designs, top-rated quality, and exclusive deals you won't find anywhere else.</p>
        <h2>Featured Products</h2>
        <ul>
          <li><strong>Smart Home Speaker</strong> – Voice control, premium sound, and seamless integration with your devices. <em>Customer review:</em> "The sound quality is amazing and it makes my life so much easier!"</li>
          <li><strong>Eco-Friendly Water Bottle</strong> – Keeps drinks cold for 24 hours, made from recycled materials. <em>Customer review:</em> "I love the design and the fact that it's good for the planet."</li>
          <li><strong>Wireless Earbuds</strong> – Noise cancellation, long battery life, and a comfortable fit for all-day use. <em>Customer review:</em> "Perfect for workouts and calls, battery lasts forever!"</li>
          <li><strong>Fitness Tracker</strong> – Track your steps, heart rate, and sleep with a sleek, waterproof design. <em>Customer review:</em> "Keeps me motivated and on track with my goals."</li>
          <li><strong>Portable Blender</strong> – Make smoothies on the go with this USB-rechargeable, easy-to-clean blender. <em>Customer review:</em> "So convenient for my busy mornings!"</li>
        </ul>
        <h2>How to Choose the Right Product</h2>
        <ul>
          <li>Read customer reviews and ratings for honest feedback</li>
          <li>Compare features and prices with similar products</li>
          <li>Check for warranty and return policy</li>
        </ul>
        <h2>Exclusive Launch Offers</h2>
        <p>For a limited time, enjoy up to <strong>20% off</strong> on select new arrivals. Use code <code>NEW20</code> at checkout. Free shipping on orders over $50!</p>
        <h2>FAQs</h2>
        <ul>
          <li><strong>Q:</strong> Are these products available in-store?<br/><strong>A:</strong> Yes, all featured products are available both online and in our retail locations.</li>
          <li><strong>Q:</strong> Can I return a product if I’m not satisfied?<br/><strong>A:</strong> Absolutely! We offer a 30-day hassle-free return policy.</li>
        </ul>
        <p>Shop now and experience the best our store has to offer!</p>
      `,
    },
    'shopping-guide': {
      title: "The Ultimate Guide to Smart Online Shopping",
      author: "Alex Smith",
      authorInitial: "A",
      readTime: "8 min read",
      publishDate: "1d ago",
      category: "Shopping",
      image: mindfulMeditation,
      content: `
        <p>Tips and tricks to help you save money, find the best deals, and shop with confidence. Learn how to compare prices, use coupons, and avoid common online shopping pitfalls.</p>
        <h2>Smart Shopping Tips</h2>
        <ul>
          <li>Compare prices on multiple websites before buying</li>
          <li>Look for coupon codes and cashback offers</li>
          <li>Read product reviews and ratings from other customers</li>
          <li>Check return policies and shipping costs</li>
          <li>Sign up for store newsletters for exclusive deals</li>
        </ul>
        <h2>How to Spot the Best Deals</h2>
        <ul>
          <li>Use price tracking tools to monitor discounts</li>
          <li>Shop during seasonal sales and special events</li>
          <li>Bundle products for extra savings</li>
        </ul>
        <h2>Customer Success Story</h2>
        <blockquote>“I saved over $100 on my last order by stacking coupons and shopping during the flash sale. The checkout process was smooth and delivery was fast!”</blockquote>
        <h2>Staying Safe Online</h2>
        <ul>
          <li>Shop only on secure, reputable websites</li>
          <li>Use strong, unique passwords for your accounts</li>
          <li>Be cautious with deals that seem too good to be true</li>
          <li>Never share your payment info over email or chat</li>
        </ul>
        <h2>Frequently Asked Questions</h2>
        <ul>
          <li><strong>Q:</strong> How do I know if a deal is real?<br/><strong>A:</strong> Check the seller’s reputation, read reviews, and compare prices on multiple sites.</li>
          <li><strong>Q:</strong> What payment methods are safest?<br/><strong>A:</strong> Credit cards and trusted payment gateways like PayPal offer buyer protection.</li>
        </ul>
        <p>With these tips, you can shop smarter and get the most value for your money every time you buy online.</p>
      `,
    },
    'best-sellers': {
      title: "Top 10 Best Sellers: What Everyone is Buying Right Now",
      author: "Customer Care",
      authorInitial: "C",
      readTime: "7 min read",
      publishDate: "3d ago",
      category: "Shopping",
      image: nutrition,
      content: `
        <p>See which products are trending and why they're customer favorites this month. Our best sellers are chosen by real shoppers and updated weekly to help you find what's hot right now.</p>
        <h2>Current Top Picks</h2>
        <ol>
          <li><strong>Wireless Earbuds</strong> – Top-rated for sound quality and comfort. <em>"The sound is crystal clear and they fit perfectly!"</em></li>
          <li><strong>Smart Watch</strong> – Track your health and stay connected on the go. <em>"I love getting notifications and tracking my steps!"</em></li>
          <li><strong>Eco-Friendly Water Bottle</strong> – Sustainable and stylish hydration. <em>"Keeps my water cold all day and looks great."</em></li>
          <li><strong>Portable Blender</strong> – Perfect for smoothies and travel. <em>"Blends ice and fruit with no problem!"</em></li>
          <li><strong>Fitness Tracker</strong> – Stay motivated and reach your goals. <em>"Helps me stay on top of my fitness routine."</em></li>
          <li><strong>Bluetooth Speaker</strong> – Big sound in a compact design. <em>"Great for parties and outdoor use."</em></li>
          <li><strong>Reusable Shopping Bags</strong> – Durable and eco-conscious. <em>"I use them every week and they hold a lot!"</em></li>
          <li><strong>Home Security Camera</strong> – Peace of mind for your home. <em>"Easy to set up and the video quality is excellent."</em></li>
          <li><strong>LED Desk Lamp</strong> – Bright, adjustable, and energy efficient. <em>"Perfect for my home office."</em></li>
          <li><strong>Ergonomic Office Chair</strong> – Comfort for work or study. <em>"My back pain is gone since I started using this chair."</em></li>
        </ol>
        <h2>What Makes a Best Seller?</h2>
        <ul>
          <li>Consistently high ratings and positive reviews</li>
          <li>Great value for the price</li>
          <li>Reliable performance and quality</li>
        </ul>
        <h2>How to Find Your Next Favorite</h2>
        <ul>
          <li>Check our weekly updated best seller list</li>
          <li>Read customer testimonials for real experiences</li>
          <li>Look for products with a satisfaction guarantee</li>
        </ul>
        <h2>Customer Stories</h2>
        <blockquote>“I bought the smart watch and it’s changed the way I manage my day. Highly recommend!”</blockquote>
        <blockquote>“The portable blender is a game changer for my morning routine.”</blockquote>
        <p>Check back often for the latest best sellers and discover what everyone is buying right now!</p>
      `,
    },
  };

  const article = articles[id];

  if (!article) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold">Article Not Found</h1>
        <button
          onClick={() => navigate('/blog')}
          className="mt-4 px-4 py-2 bg-teal-500 text-white rounded-lg"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  const articleImage = article.image;

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
      <Header />
      {/* Navigation */}
      <nav className={`py-4 px-6 border-b ${isDarkMode ? 'border-gray-800' : 'border-white'}`}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/blog')}
            className={`flex items-center text-sm ${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
          >
            ← Back to Blog
          </button>
        </div>
      </nav>

      {/* Article Layout */}
      <main className="relative">
        {/* Hero Section with Image on Top and Content Below */}
        <div className="flex flex-col gap-8 py-8 lg:py-12">
          {/* Image on Top */}
          <div className="relative w-full h-80 lg:h-96 rounded-xl overflow-hidden shadow-lg mb-6">
            <img 
              src={articleImage} 
              alt={article.title} 
              className="w-full h-full object-cover"
            />
            {/* Category Badge - Top Right of Image */}
            <div className="absolute top-4 right-4">
              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                isDarkMode 
                  ? 'bg-black/80 text-white' 
                  : 'bg-white/90 text-gray-900'
              } shadow-md`}>
                {article.category}
              </span>
            </div>
          </div>
          {/* Title, Author, and Initial Content Below Image */}
          <div className="flex flex-col justify-start">
            <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 leading-tight text-teal-500">
              {article.title}
            </h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-teal-100 text-teal-700 rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
                {article.authorInitial}
              </div>
              <div>
                <div className="font-semibold">{article.author}</div>
                <div className="text-gray-500 text-sm">
                  {article.publishDate} • {article.readTime} • {article.category}
                </div>
              </div>
            </div>
            {/* Expanded content below title */}
            <div className={`prose max-w-none text-lg leading-relaxed ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {/* Optionally, you can add a summary or intro here if needed */}
            </div>
          </div>
        </div>

        {/* Full-width Content Section */}
        <section className="px-6 py-6">
          <div className="max-w-4xl mx-auto">
            <article
              className={`prose max-w-none ${isDarkMode ? 'prose-invert' : ''}`}
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '1.1rem',
                lineHeight: '1.7',
                letterSpacing: '0.01em',
              }}
            >
              <div
                dangerouslySetInnerHTML={{ 
                  __html: article.content.replace(/<p>[\s\S]*?<\/p>/i, '') 
                }}
                className={[
                  'custom-article-content',
                  isDarkMode ? 'text-gray-300' : 'text-gray-700',
                ].join(' ')}
              />
            </article>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className={`mt-16 pt-8 border-t ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}> 
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-teal-600 text-sm font-bold">{article.authorInitial}</span>
                </div>
                <div>
                  <p className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Written by {article.author}
                  </p>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{article.readTime}</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/blog')}
                className="px-6 py-3 bg-teal-500 text-white rounded-lg font-semibold hover:bg-teal-600 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Back to Blog
              </button>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        .custom-article-content h1, .custom-article-content h2, .custom-article-content h3, .custom-article-content h4 {
          margin-top: 2em;
          margin-bottom: 0.8em;
          font-weight: 700;
          line-height: 1.3;
          color: #14b8a6;
        }
        .custom-article-content h1 { font-size: 2rem; }
        .custom-article-content h2 { font-size: 1.5rem; }
        .custom-article-content h3 { font-size: 1.25rem; }
        .custom-article-content h4 { font-size: 1.1rem; }
        .custom-article-content p {
          margin-top: 1em;
          margin-bottom: 1em;
          font-size: 1.05em;
          line-height: 1.7;
        }
        .custom-article-content ul, .custom-article-content ol {
          margin-top: 1em;
          margin-bottom: 1em;
          padding-left: 1.5em;
        }
        .custom-article-content li {
          margin-bottom: 0.5em;
          font-size: 1em;
        }
        .custom-article-content strong {
          font-weight: 600;
        }
      `}</style>
      <Footer />
    </div>
  );
};

export default Article;