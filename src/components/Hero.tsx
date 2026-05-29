/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { ArrowDown, HelpCircle, GraduationCap, Compass } from "lucide-react";

const heroImg = "https://images.unsplash.com/photo-1521791136368-1a46827d06e5?auto=format&fit=crop&q=80&w=1600";

interface HeroProps {
  onExplore: () => void;
  onSecondAction: () => void;
}

export default function Hero({ onExplore, onSecondAction }: HeroProps) {
  // Floating glowing coordinates/stats style decoration - very presentation premium but human-labeled (No telemetry / simulated logs, but beautiful labels)
  const decorativeLabels = [
    { text: "Công nhân - Lãnh đạo cách mạng", delay: 0.2 },
    { text: "Nông dân - Đồng minh chiến lược", delay: 0.4 },
    { text: "Trí thức - Tiên phong khoa học kỹ thuật", delay: 0.6 }
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 sm:py-32"
    >
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Liên minh Giai cấp CNXHKH Hero background illustration"
          className="w-full h-full object-cover scale-105 motion-safe:animate-[pulseGlow_20s_infinite_ease-in-out]"
          referrerPolicy="no-referrer"
        />
        {/* Layer 1: Dark Burgundy/Navy Cinematic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-burgundy-950/80 to-navy-deep/80 mixture-darken" />
        {/* Layer 2: Glowing radial light for liquid depth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(229,192,92,0.11),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(207,34,48,0.14),transparent_60%)]" />
      </div>

      {/* Floating Sparkles & Particles Background Decoration */}
      <div className="absolute inset-0 pointer-events-none z-1 overflow-hidden">
        <div className="absolute top-[15%] left-[25%] w-2 h-2 rounded-full bg-gold-bright pulse-glow-gold filter blur-[1px]" />
        <div className="absolute bottom-[20%] left-[10%] w-3.5 h-3.5 rounded-full bg-scarlet-500 pulse-glow-red filter blur-[2px]" />
        <div className="absolute top-[40%] right-[15%] w-2.5 h-2.5 rounded-full bg-gold-bright pulse-glow-gold filter blur-[1px]" />
        <div className="absolute top-[75%] right-[25%] w-1.5 h-1.5 rounded-full bg-rose-400 opacity-60 float-slow" />
      </div>

      {/* Hero Content Panel */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col justify-center items-center">
        
        {/* Top Floating Badge */}
        <motion.div
          id="hero-academic-badge"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 inline-flex items-center space-x-2 bg-burgundy-900/40 border border-gold-bright/35 px-4 py-1.5 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(229,192,92,0.1)] text-gold-soft text-xs tracking-wider uppercase font-display"
        >
          <GraduationCap className="w-4 h-4 text-gold-bright" />
          
        </motion.div>

        {/* Breathtaking Main Title */}
        <div className="overflow-hidden mb-6 max-w-4xl" id="hero-title-container">
          <motion.h1
            id="hero-title"
            title="Liên minh giai cấp trong thời kỳ quá độ lên CNXH"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-display font-black tracking-tight leading-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            LIÊN MINH GIAI CẤP, TẦNG LỚP{" "}
            <span className="block mt-2 text-gold-bright font-serif italic text-2xl sm:text-3xl md:text-4xl tracking-normal">
              trong thời kỳ quá độ lên chủ nghĩa xã hội
            </span>
          </motion.h1>
        </div>

        {/* High-End Academic Subtitle description */}
        <motion.p
          id="hero-subtitle"
          className="text-base sm:text-lg text-gray-300 max-w-2xl font-sans font-light leading-relaxed mb-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
        >
          Nghiên cứu cơ sở liên kết biện chứng giữa Giai cấp Công nhân, Giai cấp Nông dân và Tầng lớp Trí thức dưới góc độ kinh tế và chính trị; quy luật hợp tác thúc đẩy sự chuyển dịch cơ cấu xã hội hướng tới chủ nghĩa cộng sản tự do dân chủ.
        </motion.p>

        {/* Responsive Horizontal Action Buttons */}
        <motion.div
          id="hero-actions"
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md mb-12"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
        >
          {/* Main action: Explore contents */}
          <button
            id="action-btn-explore"
            onClick={onExplore}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-scarlet-600 to-burgundy-900 border border-gold-bright/35 hover:border-gold-bright/70 text-white font-sans font-medium text-sm tracking-wider uppercase rounded-lg shadow-[0_4px_25px_-5px_rgba(207,34,48,0.38)] cursor-pointer hover:shadow-[0_0_25px_rgba(229,192,92,0.25)] transition-all duration-300 hover:scale-[1.03] active:scale-95 flex items-center justify-center space-x-2"
          >
            <Compass className="w-4 h-4 text-gold-soft animate-spin-slow" />
            <span>Bắt đầu khám phá</span>
          </button>

          {/* Secondary action: Quick testing / guide overview */}
          <button
            id="action-btn-additional"
            onClick={onSecondAction}
            className="w-full sm:w-auto px-8 py-3.5 bg-navy-dark/70 border border-gray-600/50 text-gray-300 hover:text-white hover:bg-burgundy-900/30 hover:border-gold-bright/20 font-sans font-medium text-sm tracking-wider uppercase rounded-lg cursor-pointer transition-all duration-300 hover:scale-[1.01] active:scale-95 flex items-center justify-center space-x-2"
          >
            <HelpCircle className="w-4 h-4 text-rose-400" />
            <span>Trắc nghiệm học tập</span>
          </button>
        </motion.div>

        {/* Decorative Class/Union labels as premium presentation widgets */}
        <div id="hero-floating-pills" className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-4xl mt-6">
          {decorativeLabels.map((pill, idx) => (
            <motion.div
              key={idx}
              id={`hero-pill-${idx}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.2 + pill.delay }}
              className="px-4 py-2.5 rounded-lg bg-navy-dark/45 border border-gold-bright/10 hover:border-scarlet-500/20 backdrop-blur-sm text-gray-300 text-xs font-mono tracking-wide flex items-center justify-center space-x-2 shadow-sm transition-colors cursor-default"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold-bright shadow-md" />
              <span>{pill.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Animated bounce scroll indicator */}
        <motion.div
          id="hero-scroll-indicator"
          className="absolute bottom-6 flex flex-col items-center justify-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 2 }}
          onClick={onExplore}
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-gold-soft mb-1">
            Kéo xuống học tập
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4 text-gold-bright" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
