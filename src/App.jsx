  <Route path="/diet-nutrition" element={<Navigate to="/fashion" replace />} />
import { Navigate } from "react-router-dom";
import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home1";
import Home2 from "./pages/home2";
import Welcome from "./welcome";
import AdminDashboard from "./admin-dashboard";
import About from "./pages/aboutus";
import Services from "./pages/services";
import Blog from "./pages/blog";
import Article from "./pages/article";
import ContactUs from "./pages/contactus";
import ElectronicGadgets from "./pages/servicespages/electronics";
import DietNutrition from "./pages/servicespages/Fashion";
import MentalWellness from "./pages/servicespages/furniture";
import FitnessPrograms from "./pages/servicespages/beauty";
import SleepTherapy from "./pages/servicespages/sports";
import LifestyleCoaching from "./pages/servicespages/stationary";

function App() {
  return (
    <Routes>
      <Route path="/yoga" element={<Navigate to="/electronics" replace />} />
        <Route path="/diet-nutrition" element={<Navigate to="/fashion" replace />} />
        <Route path="/fitness-programs" element={<Navigate to="/beauty" replace />} />
        <Route path="/lifestyle-coachin" element={<Navigate to="/stationary" replace />} />
        <Route path="/mental-wellness" element={<Navigate to="/furniture" replace />} />
        <Route path="/sleep-therapy" element={<Navigate to="/sports" replace />} />

      <Route path="/" element={<Welcome />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/home1" element={<Home />} />
      <Route path="/home2" element={<Home2 />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/aboutus" element={<About />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/article/:id" element={<Article />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/electronics" element={<ElectronicGadgets />} />
       <Route path="/fashion" element={<DietNutrition />} />
       <Route path="/beauty" element={<FitnessPrograms />} />
    <Route path="/stationary" element={<LifestyleCoaching />} />
    <Route path='/furniture' element={<MentalWellness />} />
       <Route path="/sports" element={<SleepTherapy />} />
     </Routes>
  );
}

export default App; 