import React from "react";
import whoweareImg from "../assets/whoweare.png";

export default function WhoWeAre({ isDarkMode }) {
  return (
    <section className={`w-full py-20 px-4 ${isDarkMode ? 'bg-black' : 'bg-white'}`}> 
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 flex flex-col items-start justify-center mb-8 md:mb-0">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-[#26A0A2]'}`}>Who We Are</h2>
          <p className={`text-lg mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>We are a passionate team dedicated to your wellness journey. Our mission is to empower you with personalized guidance, expert support, and a community that cares about your success. Join us and transform your life today!</p>
        </div>
        <div className="flex-1 flex justify-center">
          <img src={whoweareImg} alt="Who We Are" className="rounded-2xl shadow-xl w-full max-w-md object-cover" />
        </div>
      </div>
    </section>
  );
}
