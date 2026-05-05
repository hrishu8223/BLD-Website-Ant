

// // App.tsx
// import React from "react";
// import { Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import Services from "./components/Services";
// import Team from "./components/Team";
// import Values from "./components/Values";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer";
// import Projects from "./components/Projects";
// import WhatsAppFloat from "./components/WhatsAppFloat";
// import Institute from "./components/Institute";
// import ViewDetailProject from "./components/ViewDetailProject";
// import Apply from "./components/Apply";

// const App: React.FC = () => {
//   return (
//     <div className="min-h-screen bg-background text-white selection:bg-blue-500 selection:text-white overflow-x-hidden">
//       <Navbar />

//       <Routes>

//         <Route
//           path="/"
//           element={
//             <main>
//               <div id="home">
//                 <Hero />
//               </div>

//               <div id="values">
//                 <Values />
//               </div>


// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import ScrollToTop from "./components/ScrollToTop";

// import Hero from "./components/Hero";
// import Services from "./components/Services";
// import Team from "./components/Team";
// import Values from "./components/Values";
// import Contact from "./components/Contact";
// import Projects from "./components/Projects";
// import Institute from "./components/Institute";
// import ViewDetailProject from "./components/ViewDetailProject";

// import Footer from "./components/Footer";
// import Apply from "./components/Apply";
// import WhatsAppFloat from "./components/WhatsAppFloat";

// const App: React.FC = () => {
//   return (
//     <div className="min-h-screen bg-background text-white overflow-x-hidden">
//       <Navbar />
//       <ScrollToTop />

//       <Routes>
//         {/* Redirect old /home to / */}
//         <Route path="/home" element={<Navigate to="/" replace />} />

//         {/* MAIN ROUTES */}
//         <Route path="/" element={<Hero />} />
//         <Route path="/values" element={<Values />} />
//         <Route path="/services" element={<Services />} />
//         <Route path="/projects" element={<Projects />} />
//         <Route path="/team" element={<Team />} />
//         <Route path="/contact" element={<Contact />} />

//         {/* OTHER PAGES */}
//         <Route path="/projects/:slug" element={<ViewDetailProject />} />
//         <Route path="/institute" element={<Institute />} />

//         {/* 404 fallback */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>

//       <Footer />
//       <Apply />
//       <WhatsAppFloat />
//     </div>
//   );
// };

// export default App;

// import React from "react";
// import { Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import Services from "./components/Services";
// import Team from "./components/Team";
// import Values from "./components/Values";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer";
// import Projects from "./components/Projects";
// import WhatsAppFloat from "./components/WhatsAppFloat";
// import Institute from "./components/Institute";
// import ViewDetailProject from "./components/ViewDetailProject";
// import Apply from "./components/Apply";

// const App: React.FC = () => {
//   return (
//     <div className="min-h-screen bg-background text-white selection:bg-blue-500 selection:text-white overflow-x-hidden">
//       <Navbar />

//     <Routes>
//   <Route path="/" element={<Hero />} />
//   <Route path="/services" element={<Services />} />
//   <Route path="/projects" element={<Projects />} />
//   <Route path="/team" element={<Team />} />
//   <Route path="/contact" element={<Contact />} />
//   <Route path="/institute" element={<Institute />} />
//   <Route path="/projects/:slug" element={<ViewDetailProject />} />
// </Routes>

//       <Footer />
//       <Apply />
//       <WhatsAppFloat />
//     </div>
//   );
// };

// export default App;


// 

import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Team from "./components/Team";
import Values from "./components/Values";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Projects from "./components/Projects";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Institute from "./components/Institute";
import ViewDetailProject from "./components/ViewDetailProject";
import Apply from "./components/Apply";
import Product from "./components/Products";

// Admin Components (Inhe aap separate files mein banayenge)
import AdminLogin from "./components/AdminLoginPage";
import AdminDashboard from "./components/AdminDataDashboard";

/* ===== LANDING PAGE ===== */
const LandingPage = () => {
  const location = useLocation();

  useEffect(() => {
    const map: Record<string, string> = {
      "/about": "team",
      "/services": "services",
      "/projects": "projects",
      "/contact": "contact",
      "/products": "products",
    };

    const id = map[location.pathname];
    if (id) {
      // Wait for React render + small buffer
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const navbarHeight = 80;
          const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, 150);
    } else if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname]);

  return (
    <main>
      <div id="home"><Hero /></div>
      <div id="team" style={{scrollMarginTop:"80px"}}><Team /></div>
      <div id="values" style={{scrollMarginTop:"80px"}}><Values /></div>
      <div id="services" style={{scrollMarginTop:"80px"}}><Services /></div>
      <div id="projects" style={{scrollMarginTop:"80px"}}><Projects /></div>
      <div id="contact" style={{scrollMarginTop:"80px"}}><Contact /></div>
    </main>
  );
};

const App: React.FC = () => {
  const location = useLocation();
  
  // Check if current path is Admin related
  const isAdminPath = location.pathname.startsWith("/admin");

  // Simple Auth State (Login check karne ke liye)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  React.useEffect(() => {
    if (location.pathname === "/admin/dashboard" && localStorage.getItem("adminAuth") === "true") {
      setIsAuthenticated(true);
    }
  }, [location.pathname]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem("adminAuth", "true");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("adminAuth");
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden font-sans">
      
      {/* 1. Navbar ko hide karein agar Admin path hai */}
      {!isAdminPath && <Navbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<LandingPage />} />
        <Route path="/services" element={<LandingPage />} />
        <Route path="/projects" element={<LandingPage />} />
        <Route path="/contact" element={<LandingPage />} />
        <Route path="/products" element={<Product />} />
        <Route path="/institute" element={<Institute />} />
        <Route path="/projects/:slug" element={<ViewDetailProject />} />

        {/* 2. Admin Routes */}
        <Route 
          path="/admin" 
          element={
            isAuthenticated ? 
            <Navigate to="/admin/dashboard" /> : 
            <AdminLogin onLogin={handleLogin} />
          } 
        />
        
        <Route 
          path="/admin/dashboard" 
          element={
            isAuthenticated ? 
            <AdminDashboard onLogout={handleLogout} /> : 
            <Navigate to="/admin" />
          } 
        />
      </Routes>

      {/* 3. Global components ko hide karein Admin path par */}
      {!isAdminPath && (
        <>
          <Footer />
          <Apply />
          <WhatsAppFloat />
        </>
      )}
    </div>
  );
};

export default App;