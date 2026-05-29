/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Concept from "./components/Concept";
import PoliticalPerspective from "./components/PoliticalPerspective";
import EconomicPerspective from "./components/EconomicPerspective";
import QuotesCarousel from "./components/QuotesCarousel";
import InteractiveQuiz from "./components/InteractiveQuiz";
import Summary from "./components/Summary";
import Footer from "./components/Footer";
import { GraduationCap, Sparkles } from "lucide-react";

export default function App() {
  const [currentSection, setCurrentSection] = useState("hero");
  const [ambientMode, setAmbientMode] = useState<"burgundy" | "midnight">("burgundy");
  const [loading, setLoading] = useState(true);

  // Simulate a high-end academic loading sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Set up intersection observer to dynamically track the current reading block for the glass navbar list
  useEffect(() => {
    const sections = ["hero", "concept", "political", "economic", "quotes", "quiz", "summary"];
    
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -40% 0px", // Trigger when the section dominates the core reading area
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setCurrentSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [loading]);

  const handleNavigate = (sectionId: string) => {
    setCurrentSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      // Find offset to prevent navbar overlap if needed, or scroll smoothly
      const yOffset = -50; 
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div
      id="presentation-app"
      className={`min-h-screen text-gray-100 font-sans antialiased overflow-x-hidden selection:bg-red-500/30 selection:text-white transition-colors duration-[1000ms] ${
        ambientMode === "burgundy"
          ? "bg-[#0a0b1e]"
          : "bg-[#050614]"
      }`}
    >
      {/* Animated SplashScreen Loader overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            id="academic-loading-splash"
            className="fixed inset-0 z-[100] bg-navy-deep flex flex-col items-center justify-center text-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            {/* Visual Spinner Gear icon structure */}
            <div className="relative mb-6 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-gold-bright spin-slow flex items-center justify-center" />
              <div className="absolute w-12 h-12 rounded-full border border-scarlet-500 flex items-center justify-center bg-burgundy-950">
                <GraduationCap className="w-6 h-6 text-gold-soft" />
              </div>
            </div>

            {/* Title banner */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              id="loader-text-block"
            >
              <h1 className="text-sm font-display uppercase tracking-[0.25em] text-gold-bright font-bold">
                Lý Luận Chủ Nghĩa Xã Hội Khoa Học
              </h1>
              
            </motion.div>

            {/* Glowing line indicators */}
            <div className="w-48 h-[1px] bg-gray-800 relative mt-6 rounded-full overflow-hidden">
              <motion.div
                className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-scarlet-500 to-gold-bright"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating global ambient nodes to enforce liquid glass aesthetics */}
      <div className="fixed inset-0 pointer-events-none z-1 overflow-hidden" id="ambient-layers">
        {/* Animated Background Gradients from Frosted Glass Spec */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-red-900/30 blur-[120px] pointer-events-none pulse-glow-red" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-900/20 blur-[120px] pointer-events-none pulse-glow-gold" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-amber-600/10 blur-[100px] pointer-events-none" />
      </div>

      {/* Main presentation elements flow */}
      {!loading && (
        <>
          {/* Glass Navbar */}
          <Navbar
            currentSection={currentSection}
            onNavigate={handleNavigate}
            ambientMode={ambientMode}
            setAmbientMode={setAmbientMode}
          />

          {/* Sections flow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            id="page-sections-container"
          >
            {/* 1. Fullscreen Hero Section */}
            <Hero
              onExplore={() => handleNavigate("concept")}
              onSecondAction={() => handleNavigate("quiz")}
            />

            {/* 2. Definition & Concept (2 Cols) */}
            <Concept />

            {/* 3. Political Perspective (Timeline & Portrait Quote) */}
            <PoliticalPerspective />

            {/* 4. Economic Perspective (Bento Stats & Policies board) */}
            <EconomicPerspective />

            {/* 5. Historical Academic Quotes Carousel */}
            <QuotesCarousel />

            {/* 6. Interactive Review Quiz widget */}
            <InteractiveQuiz />

            {/* 7. Summary chapter */}
            <Summary />

            {/* Footer and Credits */}
            <Footer />
          </motion.div>
        </>
      )}
    </div>
  );
}
