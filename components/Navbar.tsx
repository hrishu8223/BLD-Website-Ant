import React, { useEffect, useState, useRef } from "react";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const countries = [
  { name: "India", flag: "🇮🇳", timezone: "Asia/Kolkata", color: "#f97316", bg: "#fff7ed", border: "#fed7aa" },
  { name: "USA", flag: "🇺🇸", timezone: "America/New_York", color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe" },
  { name: "UK", flag: "🇬🇧", timezone: "Europe/London", color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
  { name: "Germany", flag: "🇩🇪", timezone: "Europe/Berlin", color: "#ca8a04", bg: "#fefce8", border: "#fde68a" },
  { name: "Australia", flag: "🇦🇺", timezone: "Australia/Sydney", color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0" },
  { name: "Japan", flag: "🇯🇵", timezone: "Asia/Tokyo", color: "#db2777", bg: "#fdf2f8", border: "#fbcfe8" },
  { name: "UAE", flag: "🇦🇪", timezone: "Asia/Dubai", color: "#059669", bg: "#ecfdf5", border: "#a7f3d0" },
];

const AnimatedLogo: React.FC<{ themeColor: string }> = ({ themeColor }) => (
  <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shrink-0">
    <div className="tick-orbit absolute inset-0">
      <span className="tick top" style={{ borderColor: themeColor }} />
      <span className="tick right" />
      <span className="tick bottom" />
      <span className="tick left" />
    </div>
    <span className="relative z-10 font-extrabold text-black text-[10px] md:text-sm">B</span>
  </div>
);

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", href: "/", id: "home" },
    { name: "About", href: "/about", id: "team" },
    { name: "Services", href: "/services", id: "services" },
    { name: "Projects", href: "/projects", id: "projects" },
    { name: "Products", href: "/products", id: "products" },
    { name: "Institute", href: "/institute", id: "institute" },
    { name: "Contact", href: "/contact", id: "contact" },
  ];

  const getFormatTime = (timezone: string) =>
    new Date().toLocaleTimeString("en-US", {
      timeZone: timezone, hour: "2-digit", minute: "2-digit", hour12: true,
    });

  // Time refresh every second
  const [, forceUpdate] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => forceUpdate((n) => n + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  // Click outside dropdown
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node))
        setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Scroll: progress bar + navbar glass effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      setScrolled(scrollTop > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0 }
    );
    
    // Delay slightly to ensure DOM elements are rendered
    const timer = setTimeout(() => {
      navLinks.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }, 100);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [location.pathname]);

  // Sync activeSection with URL for routes that are separate pages or specific landing sections
  useEffect(() => {
    const path = location.pathname;
    const pathToSection: Record<string, string> = {
      "/": "home",
      "/about": "team",
      "/services": "services",
      "/projects": "projects",
      "/products": "products",
      "/institute": "institute",
      "/contact": "contact",
    };

    if (pathToSection[path]) {
      setActiveSection(pathToSection[path]);
    }
  }, [location.pathname]);

  // Lock body on mobile menu
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const scrollToSection = (id: string, href: string) => {
    setIsOpen(false);

    // Products and Institute are separate app pages, not landing-page sections.
    if (id === "products" || id === "institute") {
      navigate(href);
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      // If we are on a separate page (like /institute or /products), 
      // the element won't exist. So we navigate to the route.
      // The LandingPage component in App.tsx will handle scrolling once it mounts.
      navigate(href);
    }
  };

  return (
    <>
      <style>{`
        @keyframes rotateTicks { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .tick-orbit { position: absolute; inset: 0; animation: rotateTicks 6s linear infinite; }
        .tick {
          position: absolute; width: 10px; height: 16px;
          border-right: 4px solid #000; border-bottom: 4px solid #000;
          border-radius: 1px; transition: border-color 0.5s ease;
        }
        @media (min-width: 768px) { .tick { width: 14px; height: 22px; border-right-width: 5px; border-bottom-width: 5px; } }
        .tick.top { top: 2px; left: 50%; transform: translateX(-50%) rotate(45deg); }
        .tick.right { right: 2px; top: 50%; transform: translateY(-50%) rotate(135deg); }
        .tick.bottom { bottom: 2px; left: 50%; transform: translateX(-50%) rotate(225deg); }
        .tick.left { left: 2px; top: 50%; transform: translateY(-50%) rotate(315deg); }

        /* Scroll progress bar */
        #bvt-scroll-bar {
          position: fixed; top: 0; left: 0; height: 3px; z-index: 9999;
          transition: width 0.12s linear; border-radius: 0 2px 2px 0;
          pointer-events: none;
        }

        /* Navbar: glass morphism on scroll */
        .navbar-glass {
          background: rgba(255,255,255,0.92) !important;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 2px 24px rgba(0,0,0,0.08);
        }

        /* Desktop nav link */
        .nav-item {
          position: relative; padding-bottom: 3px;
          font-weight: 700; font-size: 0.875rem;
          white-space: nowrap; cursor: pointer;
          border: none; background: transparent;
          transition: color 0.25s ease;
        }
        .nav-item::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          height: 2px; border-radius: 2px; width: 0;
          background: currentColor;
          transition: width 0.3s cubic-bezier(0.4,0,0.2,1);
        }
        .nav-item.active::after, .nav-item:hover::after { width: 100%; }

        /* Dropdown animation */
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-6px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .dropdown-menu { animation: fadeDown 0.18s ease-out; }

        /* Mobile drawer */
        .drawer { transition: transform 0.32s cubic-bezier(0.4,0,0.2,1); }
        .drawer-overlay { transition: opacity 0.3s ease, visibility 0.3s ease; }

        /* Mobile link */
        .mob-link {
          position: relative;
          padding: 10px 14px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          text-align: left; width: 100%;
          border: none; background: transparent; cursor: pointer;
          transition: background 0.2s, color 0.2s, padding-left 0.2s;
        }
        .mob-link:hover { padding-left: 20px; }
        .mob-link.active { padding-left: 20px; }
        .mob-link::before {
          content: ''; position: absolute; left: 8px; top: 50%;
          transform: translateY(-50%); width: 0; height: 14px;
          border-radius: 3px; transition: width 0.2s ease;
        }
        .mob-link.active::before { width: 4px; }
      `}</style>

      {/* Scroll Progress Bar */}
      <div
        id="bvt-scroll-bar"
        style={{
          width: `${scrollProgress}%`,
          background: `linear-gradient(90deg, ${selectedCountry.color}dd, ${selectedCountry.color})`,
        }}
      />

      <header
        className={`fixed top-0 w-full z-50 bg-white transition-all duration-300 ${
          scrolled ? "navbar-glass" : "border-b border-gray-200"
        }`}
      >
        {/* Country accent line (under scroll progress) */}
        <div
          className="w-full transition-all duration-500"
          style={{ height: scrolled ? "2px" : "3px", backgroundColor: selectedCountry.color }}
        />

        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center justify-between h-14 md:h-18" style={{ height: scrolled ? "3.25rem" : "4.5rem", transition: "height 0.3s" }}>

            {/* LOGO */}
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2 shrink-0">
              <AnimatedLogo themeColor={selectedCountry.color} />
              <span className="font-bold text-base md:text-lg tracking-tight">
                <span className="text-black">BOLD</span>
                <span className="transition-colors duration-500" style={{ color: selectedCountry.color }}>VIBE</span>
              </span>
            </Link>

            <div className="flex items-center gap-2 md:gap-5">
              {/* DESKTOP NAV */}
              <div className="hidden lg:flex items-center space-x-5">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.name}
                      onClick={() => scrollToSection(link.id, link.href)}
                      className={`nav-item${isActive ? " active" : ""}`}
                      style={{ color: isActive ? selectedCountry.color : "#111827" }}
                    >
                      {link.name}
                    </button>
                  );
                })}
              </div>

              {/* COUNTRY SELECTOR */}
              <div ref={dropdownRef} className="relative">
                <button
                  onClick={() => setDropdownOpen((v) => !v)}
                  className="flex items-center gap-1.5 px-2 py-1 md:px-3 md:py-1.5 rounded-lg md:rounded-xl border-[1.5px] md:border-2 transition-all duration-500 hover:shadow-md"
                  style={{ borderColor: selectedCountry.border, backgroundColor: selectedCountry.bg, color: selectedCountry.color }}
                >
                  <Globe size={12} className="md:w-4 md:h-4" />
                  <div className="flex items-center gap-1 text-[9px] md:text-[12px] font-bold uppercase tracking-tight">
                    <span>{selectedCountry.flag}</span>
                    <span className="hidden sm:inline">{selectedCountry.name}</span>
                    <span className="opacity-30">|</span>
                    <span className="font-mono">{getFormatTime(selectedCountry.timezone)}</span>
                  </div>
                  <ChevronDown size={10} className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {dropdownOpen && (
                  <div className="dropdown-menu absolute top-full right-0 mt-2 w-52 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-[60]">
                    <div className="p-1 flex flex-col gap-0.5">
                      {countries.map((c) => (
                        <button
                          key={c.name}
                          onClick={() => { setSelectedCountry(c); setDropdownOpen(false); }}
                          className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-50 w-full text-left transition-all"
                          style={{ backgroundColor: selectedCountry.name === c.name ? c.bg : "" }}
                        >
                          <div className="flex items-center gap-2">
                            <span>{c.flag}</span>
                            <span className="text-xs md:text-sm font-bold" style={{ color: selectedCountry.name === c.name ? c.color : "#374151" }}>
                              {c.name}
                            </span>
                          </div>
                          <span className="text-[9px] font-mono text-gray-400">{getFormatTime(c.timezone)}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* HAMBURGER */}
              <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-black"
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* MOBILE OVERLAY */}
      <div
        onClick={() => setIsOpen(false)}
        className="drawer-overlay fixed inset-0 z-[100] lg:hidden"
        style={{
          background: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(3px)",
          visibility: isOpen ? "visible" : "hidden",
          opacity: isOpen ? 1 : 0,
        }}
      />

      {/* MOBILE DRAWER */}
      <aside
        className={`drawer fixed top-0 right-0 h-full w-[75vw] max-w-[300px] bg-white z-[110] lg:hidden flex flex-col shadow-2xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <AnimatedLogo themeColor={selectedCountry.color} />
            <span className="font-bold text-base">
              BOLD<span style={{ color: selectedCountry.color }}>VIBE</span>
            </span>
          </div>
          <button onClick={() => setIsOpen(false)} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Accent line */}
        <div className="h-1" style={{ background: `linear-gradient(90deg, ${selectedCountry.color}, ${selectedCountry.color}44)` }} />

        {/* Nav links */}
        <nav className="flex flex-col p-4 gap-1 flex-1 overflow-y-auto">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id, link.href)}
                className={`mob-link${isActive ? " active" : ""}`}
                style={{
                  color: isActive ? selectedCountry.color : "#111827",
                  background: isActive ? selectedCountry.bg : "transparent",
                }}
              >
                <span
                  className="mob-link-bar"
                  style={{ background: isActive ? selectedCountry.color : "transparent" }}
                />
                {link.name}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100">
          <div
            className="flex items-center gap-3 p-3 rounded-xl border"
            style={{ backgroundColor: selectedCountry.bg, borderColor: selectedCountry.border }}
          >
            <span className="text-2xl">{selectedCountry.flag}</span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide" style={{ color: selectedCountry.color }}>Region</p>
              <p className="text-sm font-bold text-gray-800">{selectedCountry.name}</p>
              <p className="text-xs font-mono text-gray-500">{getFormatTime(selectedCountry.timezone)}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
