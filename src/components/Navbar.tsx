import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track window scroll for style updates
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);

      // Simple active section detection
      const sections = ["home", "work", "journal", "explorations", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/85 px-2 py-2 pointer-events-auto transition-all duration-300 ${
          isScrolled ? "shadow-lg shadow-black/40 border-white/20 bg-surface" : ""
        }`}
      >
        {/* 1. Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="group relative flex items-center justify-center w-9 h-9 rounded-full overflow-hidden p-[2px] transition-transform duration-300 hover:scale-110"
        >
          {/* Logo background accent gradient ring */}
          <div className="absolute inset-0 accent-gradient animate-gradient-shift transition-all duration-300 group-hover:rotate-180" style={{ backgroundSize: "200% 200%" }} />
          {/* Inner circle logo body */}
          <div className="relative w-full h-full rounded-full bg-bg flex items-center justify-center">
            <span className="font-display italic text-[14px] text-text-primary font-bold tracking-tighter">
              NV
            </span>
          </div>
        </a>

        {/* Divider (hidden on mobile) */}
        <div className="hidden sm:block w-px h-5 bg-stroke mx-2" />

        {/* 3. Nav Links */}
        <nav className="flex items-center gap-1">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200 ${
              activeSection === "home"
                ? "text-text-primary bg-stroke/50 font-medium"
                : "text-muted hover:text-text-primary hover:bg-stroke/30"
            }`}
          >
            Home
          </a>
          <a
            href="#work"
            onClick={(e) => handleNavClick(e, "work")}
            className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200 ${
              activeSection === "work"
                ? "text-text-primary bg-stroke/50 font-medium"
                : "text-muted hover:text-text-primary hover:bg-stroke/30"
            }`}
          >
            Work
          </a>
          <a
            href="#explorations"
            onClick={(e) => handleNavClick(e, "explorations")}
            className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200 ${
              activeSection === "explorations"
                ? "text-text-primary bg-stroke/50 font-medium"
                : "text-muted hover:text-text-primary hover:bg-stroke/30"
            }`}
          >
            Playground
          </a>
        </nav>

        {/* Divider */}
        <div className="w-px h-5 bg-stroke mx-2" />

        {/* 5. "Say hi" button */}
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, "contact")}
          className="group relative inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-medium transition-colors"
        >
          {/* Animated gradient ring behind on hover */}
          <span className="absolute -inset-[1px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
          {/* Inner content */}
          <span className="relative flex items-center gap-1 px-3 sm:px-4 py-1.5 sm:py-2 bg-surface rounded-full text-text-primary border border-white/5 group-hover:border-transparent transition-colors">
            Say hi
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs text-muted group-hover:text-text-primary">
              ↗
            </span>
          </span>
        </a>
      </motion.div>
    </header>
  );
};

export default Navbar;
