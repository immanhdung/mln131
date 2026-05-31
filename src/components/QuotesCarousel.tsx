/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { QUOTES_DATA } from "../types";
import { Quote, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function QuotesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % QUOTES_DATA.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + QUOTES_DATA.length) % QUOTES_DATA.length);
  };

  // Auto scroll quotes every 9 seconds
  useEffect(() => {
    const interval = setInterval(handleNext, 9000);
    return () => clearInterval(interval);
  }, []);

  const activeQuote = QUOTES_DATA[activeIndex];

  return (
    <section
      id="quotes"
      className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-t from-navy-deep via-burgundy-950/40 to-navy-dark"
    >
      {/* Visual glowing stars or nodes in background */}
      <div className="absolute top-[20%] left-[15%] w-2.5 h-2.5 rounded-full bg-gold-soft opacity-60 float-slow" />
      <div className="absolute bottom-[20%] right-[10%] w-2 h-2 rounded-full bg-scarlet-500 opacity-50 float-medium" />
      <div className="absolute top-[50%] right-[30%] w-1.5 h-1.5 rounded-full bg-gold-bright opacity-40 float-slow" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-12" id="quotes-header">
          <GraduationCap className="w-8 h-8 text-gold-bright mx-auto mb-3" />
          <span className="text-xs font-mono font-bold tracking-widest text-gold-soft uppercase">
            HỆ THỐNG DANH NGÔN HỌC THUẬT KINH ĐIỂN
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-extrabold text-white mt-1">
            Minh Triết và Tư Tưởng Vĩ Nhân
          </h2>
          <div className="w-12 h-[1px] bg-gold-bright/30 mx-auto mt-3" />
        </div>

        {/* Carousel glassmorphic block */}
        <div className="relative" id="quotes-carousel-wrapper">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              id={`quote-card-${activeQuote.id}`}
              className="glass-panel p-8 sm:p-12 rounded-3xl border border-gold-bright/20 bg-burgundy-950/40 backdrop-blur-md shadow-2xl relative"
            >
              {/* Massive quotation design icon */}
              <div className="absolute top-6 left-6 text-gold-bright/10">
                <Quote className="w-16 h-16 transform -scale-x-100 stroke-[1.5px]" />
              </div>

              {/* Quote content box formatted inside simple, highly legible font-sans */}
              <div className="relative z-10 text-center flex flex-col justify-center items-center min-h-[140px]">
                <blockquote className="font-sans text-white text-base sm:text-lg lg:text-xl leading-relaxed mb-6 block text-gold-cream/95 font-medium">
                  “{activeQuote.text}”
                </blockquote>

                {/* Author Credentials */}
                <div className="mt-2 text-center">
                  <cite className="not-italic font-display font-bold text-sm tracking-widest text-gold-bright uppercase block">
                    {activeQuote.author}
                  </cite>
                  <span className="text-[10px] font-mono font-medium text-gray-400 uppercase tracking-wider block mt-1">
                    {activeQuote.context}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Controls Overlay */}
          <div className="flex justify-between items-center mt-6 px-4" id="quotes-controls">
            
            {/* Prev slide */}
            <button
              id="prev-quote-btn"
              onClick={handlePrev}
              className="p-2 rounded-full border border-gold-bright/15 bg-navy-dark/60 text-gray-400 hover:text-gold-bright hover:border-gold-bright/40 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="Đọc trích dẫn trước"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Indicator dots */}
            <div className="flex space-x-2" id="quote-carousel-indicators">
              {QUOTES_DATA.map((_, idx) => (
                <button
                  key={idx}
                  id={`quote-indicator-btn-${idx}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    activeIndex === idx
                      ? "bg-gold-bright w-6 shadow-[0_0_8px_#e5c05c]"
                      : "bg-gray-700 hover:bg-gray-500"
                  }`}
                  title={`Xem trích dẫn thứ ${idx + 1}`}
                />
              ))}
            </div>

            {/* Next slide */}
            <button
              id="next-quote-btn"
              onClick={handleNext}
              className="p-2 rounded-full border border-gold-bright/15 bg-navy-dark/60 text-gray-400 hover:text-gold-bright hover:border-gold-bright/40 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="Đọc trích dẫn sau"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
