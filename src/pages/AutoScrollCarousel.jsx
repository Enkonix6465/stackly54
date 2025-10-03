import React, { useRef, useEffect, useState } from "react";

// Product data and images should be imported here or passed as props
import service1Img from '../assets/modernchair.jpg';
import service2Img from '../assets/camchair.jpg';
import service3Img from '../assets/woodnight.jpg';
import trainer1 from '../assets/armchair.jpg';
import trainer2 from '../assets/table.jpg';
import trainer3 from '../assets/bookshelf.jpg';
import trainer4 from '../assets/desk.jpg';
import coachImg from '../assets/recliner.jpg';

const getProducts = (t) => [
  {
    img: service1Img,
    title: t('modernSofaChair'),
    price: "₹3,499",
    oldPrice: "₹4,399",
    discount: "20% OFF",
  },
  {
    img: service2Img,
    title: t('comfyLoungeChair'),
    price: "₹2,199",
    oldPrice: "₹2,599",
    discount: "15% OFF",
  },
  {
    img: service3Img,
    title: t('woodenNightstand'),
    price: "₹1,499",
    oldPrice: "₹1,699",
    discount: "10% OFF",
  },
  {
    img: trainer1,
    title: t('classicArmchair'),
    price: "₹2,999",
    oldPrice: "₹3,999",
    discount: "25% OFF",
  },
  {
    img: trainer2,
    title: t('minimalistTable'),
    price: "₹1,899",
    oldPrice: "₹2,299",
    discount: "18% OFF",
  },
  {
    img: trainer3,
    title: t('elegantBookshelf'),
    price: "₹2,499",
    oldPrice: "₹2,849",
    discount: "12% OFF",
  },
  {
    img: trainer4,
    title: t('premiumDesk'),
    price: "₹3,799",
    oldPrice: "₹4,899",
    discount: "22% OFF",
  },
  {
    img: coachImg,
    title: t('luxuryRecliner'),
    price: "₹5,499",
    oldPrice: "₹7,899",
    discount: "30% OFF",
  },
];

const CARD_WIDTH = 288; // px (w-72)
const CARD_GAP = 32; // px (gap-8)
const TOTAL_CARD_WIDTH = CARD_WIDTH + CARD_GAP;

export default function AutoScrollCarousel({ t }) {
  const [isHovered, setIsHovered] = useState(false);
  const products = getProducts(t);
  const [offset, setOffset] = useState(-products.length * TOTAL_CARD_WIDTH);
  const animationRef = useRef();

  // Duplicate products for seamless loop
  const displayProducts = [...products, ...products];
  const totalWidth = products.length * TOTAL_CARD_WIDTH;

  useEffect(() => {
    if (isHovered) {
      cancelAnimationFrame(animationRef.current);
      return;
    }
    let lastTimestamp = null;
    const speed = 0.08; // px per ms (even slower)
    function step(timestamp) {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const elapsed = timestamp - lastTimestamp;
      lastTimestamp = timestamp;
      setOffset((prev) => {
        let next = prev + elapsed * speed;
        if (next >= 0) {
          next = -totalWidth;
        }
        return next;
      });
      animationRef.current = requestAnimationFrame(step);
    }
    animationRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationRef.current);
  }, [isHovered, totalWidth]);

  return (
    <div
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ height: 440 }}
    >
      <div
        className="flex gap-8 pb-4"
        style={{
          transform: `translateX(${offset}px)`,
          transition: isHovered ? 'none' : 'transform 0.1s linear',
          width: displayProducts.length * TOTAL_CARD_WIDTH,
        }}
      >
        {displayProducts.map((product, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-lg flex flex-col w-72 min-w-[18rem] h-[420px] group hover:shadow-2xl hover:scale-105 transition-all duration-300 flex-shrink-0"
          >
            <div className="flex-1 flex items-center justify-center w-full h-2/3 overflow-hidden">
              <img src={product.img} alt={product.title} className="object-cover rounded-xl w-full h-full transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="p-4 flex flex-col w-full">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-[#B16B6B] text-white text-xs font-bold px-2 py-1 rounded">{t('new')}</span>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">{product.discount}</span>
              </div>
              <h3 className="font-semibold text-lg text-center mb-1">{product.title}</h3>
              <div className="flex items-center gap-2 mb-2 justify-center">
                <span className="text-[#B16B6B] font-bold text-lg">{product.price}</span>
                <span className="text-gray-400 line-through text-base">{product.oldPrice}</span>
              </div>
              <button className="mt-auto bg-[#B16B6B] text-white px-4 py-2 rounded-lg font-semibold shadow hover:bg-[#a05555] transition w-full">{t('addToCart')}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}