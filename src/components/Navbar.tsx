/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { BookOpen, Award, Menu, X, Settings2, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  currentSection: string;
  onNavigate: (sectionId: string) => void;
  ambientMode: "burgundy" | "midnight";
  setAmbientMode: (mode: "burgundy" | "midnight") => void;
}

export default function Navbar({
  currentSection,
  onNavigate,
  ambientMode,
  setAmbientMode
}: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      
      // Scrolled state for visual trigger
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Khởi đầu" },
    { id: "concept", label: "Khái niệm" },
    { id: "political", label: "Chính trị" },
    { id: "economic", label: "Kinh tế" },
    { id: "quotes", label: "Trích dẫn" },
    { id: "quiz", label: "Học tập" },
    { id: "summary", label: "Tổng kết" }
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      id="academic-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/5 border-b border-white/10 py-3 backdrop-blur-xl shadow-lg"
          : "bg-transparent py-5 border-b border-transparent"
      }`}
    >
      {/* Scroll Progress Bar */}
      <div 
        id="scroll-progress-indicator"
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-scarlet-500 via-gold-bright to-scarlet-600 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Title */}
          <div 
            id="nav-logo"
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleItemClick("hero")}
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg overflow-hidden border border-gold-bright/30 bg-burgundy-950 shadow-inner group-hover:border-gold-bright/60 transition-colors">
              <span className="font-display font-bold text-lg text-gold-bright">L</span>
              <motion.div 
                className="absolute inset-0 bg-scarlet-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <div>
              <div className="flex items-center space-x-2">
               
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium font-mono bg-burgundy-900 border border-gold-bright/20 text-gold-bright">
                  HỌC THUẬT
                </span>
              </div>
              <h1 className="text-xs text-gray-400 font-sans tracking-wide">
                Chuyên đề Liên minh Giai cấp, Tầng lớp
              </h1>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div id="desktop-menu" className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-btn-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`px-4 py-2 text-xs font-sans rounded-md transition-all duration-300 relative cursor-pointer ${
                  currentSection === item.id
                    ? "text-gold-soft font-semibold"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {currentSection === item.id && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-burgundy-900/40 border border-gold-bright/20 rounded-md -z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {currentSection === item.id && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gold-bright shadow-[0_0_8px_#e5c05c]" />
                )}
              </button>
            ))}

            <div className="h-4 w-[1px] bg-gray-700/50 mx-2" />

            {/* Ambient Mode Trigger */}
            <button
              id="ambient-mode-toggle"
              onClick={() => setAmbientMode(ambientMode === "burgundy" ? "midnight" : "burgundy")}
              title="Thay đổi màu nền không gian"
              className="p-2 ml-1 text-gray-300 hover:text-gold-bright transition-colors rounded-lg bg-burgundy-950/40 border border-gold-bright/10 hover:border-gold-bright/30 cursor-pointer flex items-center justify-center"
            >
              {ambientMode === "burgundy" ? (
                <Moon className="w-4 h-4 text-rose-400 animate-pulse" />
              ) : (
                <Sun className="w-4 h-4 text-yellow-400" />
              )}
            </button>
          </div>

          {/* Right Mobile Indicator */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              id="ambient-mode-toggle-mobile"
              onClick={() => setAmbientMode(ambientMode === "burgundy" ? "midnight" : "burgundy")}
              className="p-2 text-gray-300 hover:text-gold-bright rounded-lg border border-gold-bright/10"
            >
              {ambientMode === "burgundy" ? <Moon className="w-4 h-4 text-rose-400" /> : <Sun className="w-4 h-4 text-emerald-400" />}
            </button>
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gold-soft border border-gold-bright/10 rounded-lg bg-burgundy-950/40"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            className="lg:hidden absolute top-full left-0 right-0 bg-navy-deep/95 border-b border-gold-bright/20 backdrop-blur-xl px-4 py-4 space-y-2 shadow-2xl"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center px-2 py-1 mb-2 border-b border-gold-bright/10">
              <span className="text-[10px] font-mono uppercase text-gold-soft tracking-widest">Danh mục bài học</span>
              <span className="text-[10px] font-mono text-gray-400">Chủ nghĩa xã hội khoa học</span>
            </div>
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-btn-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-sans transition-all flex items-center justify-between cursor-pointer ${
                  currentSection === item.id
                    ? "bg-burgundy-900/60 border border-gold-bright/30 text-gold-soft"
                    : "text-gray-300 hover:bg-gray-800/40"
                }`}
              >
                <span>{item.label}</span>
                {currentSection === item.id && (
                  <span className="w-2 h-2 rounded-full bg-gold-bright shadow-[0_0_6px_#e5c05c]" />
                )}
              </button>
            ))}
            
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
