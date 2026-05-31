/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { POLITICAL_DATA, QUOTES_DATA } from "../types";
import { Shield, Award, Landmark, BookOpen, Quote, ChevronRight, Bookmark, CircleDot } from "lucide-react";
import { motion } from "motion/react";

const politicalImg = "https://lh6.googleusercontent.com/proxy/MnPgVgPsgx7OADC2Sjq2wilqHIWyVOPXPh2zwq88h6O95oJRH5RF4WvOPgyqL0b9V2nc0JJdswbMsvSyPgPeizpK5o31nZnXOTXNlXwzA9fPpeL4OiInfJ9R-T8IAsDWFRYYr2N-Hw";

export default function PoliticalPerspective() {
  const [selectedPoint, setSelectedPoint] = useState<string>("role-alliance");

  const iconsMap: Record<string, React.ReactNode> = {
    "role-alliance": <Shield className="w-5 h-5 text-rose-400" />,
    "party-leadership": <Landmark className="w-5 h-5 text-gold-bright" />,
    "lenin-concept": <BookOpen className="w-5 h-5 text-amber-500" />,
    "building-socialism": <Award className="w-5 h-5 text-emerald-400" />
  };

  const leninQuote = QUOTES_DATA[1]; // Lenin's quotation on proletarian dictatorship

  return (
    <section
      id="political"
      className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-navy-deep to-burgundy-950/80"
    >
      {/* Background glowing effects */}
      <div className="absolute top-[20%] right-[-5%] w-[35%] h-[35%] bg-gold-dark/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[35%] h-[35%] bg-scarlet-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16" id="political-header">
          <span className="text-xs font-mono font-bold tracking-widest text-gold-soft uppercase bg-burgundy-900/40 px-3 py-1.5 rounded-full border border-gold-bright/15">
            PHẦN: GÓC ĐỘ CHÍNH TRỊ - XÃ HỘI
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white mt-4 tracking-tight">
            Nền Tảng Cơ Sở Chính Trị Xã Hội của Liên Minh
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-scarlet-500 to-gold-bright mx-auto mt-4" />
          <p className="text-sm text-gray-400 font-sans max-w-xl mx-auto mt-4">
            Liên kết bảo vệ thành quả đấu tranh Cách mạng, cốt lõi bảo đảm địa vị làm chủ tối thượng của nhân dân lao động.
          </p>
        </div>

        {/* 2 Section Grid: Left is Timeline / Interactive Blocks, Right is detailed breakdown & Lenin Prominent Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="political-grid">
          
          {/* Timeline Blocks */}
          <div className="lg:col-span-6 space-y-4" id="political-timeline">
            <h3 className="text-lg font-display font-bold text-gold-soft mb-6 flex items-center space-x-2">
              <CircleDot className="w-4 h-4 text-scarlet-500" />
              <span>Tiến trình nhận thức chính trị</span>
            </h3>

            {POLITICAL_DATA.map((block, idx) => (
              <motion.div
                key={block.id}
                id={`timeline-card-${block.id}`}
                onClick={() => setSelectedPoint(block.id)}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`p-5 rounded-xl border transition-all duration-300 flex items-start space-x-4 cursor-pointer relative ${
                  selectedPoint === block.id
                    ? "bg-burgundy-900/50 border-gold-bright/40 shadow-[0_0_20px_rgba(229,192,92,0.08)]"
                    : "bg-navy-deep/60 border-gray-800/60 hover:bg-burgundy-900/20 hover:border-gold-bright/20"
                }`}
              >
                {/* Active marker line glow indicator */}
                {selectedPoint === block.id && (
                  <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-scarlet-500 to-gold-bright rounded-l-md" />
                )}

                {/* Left side Timeline Node visual */}
                <div className="flex flex-col items-center shrink-0">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center border transition-colors ${
                    selectedPoint === block.id 
                      ? "bg-burgundy-950 border-gold-bright/40 text-gold-bright" 
                      : "bg-navy-dark border-gray-700/50 text-gray-400"
                  }`}>
                    {iconsMap[block.id]}
                  </div>
                  <div className="w-[1px] h-12 bg-gray-700/50 mt-2 line-clamp-1 last:hidden" />
                </div>

                {/* Block textual info */}
                <div className="flex-1">
                  <span className="text-[10px] font-mono tracking-wider text-gold-bright font-bold block uppercase mb-1">
                    0{idx + 1} / TIÊU CHUẨN CHÍNH TRỊ
                  </span>
                  <h4 className="text-base font-display font-medium text-white mb-1 tracking-tight">
                    {block.title}
                  </h4>
                  <p className="text-xs text-gray-400 font-sans line-clamp-2">
                    {block.content}
                  </p>
                </div>

                <div className="self-center text-gray-500">
                  <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${selectedPoint === block.id ? "rotate-90 text-gold-bright" : ""}`} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Detailed Display of active selection + Beautiful prominent Quote */}
          <div className="lg:col-span-6 flex flex-col space-y-8" id="political-detail-quote">
            
            {/* Visual illustration of political alliance */}
            <div className="relative rounded-2xl overflow-hidden bg-burgundy-950 border border-gold-bright/10 group aspect-[16/9] shadow-lg">
              <img
                src={politicalImg}
                alt="Minh họa liên minh chính trị"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-[10px] font-mono tracking-wider text-gold-bright block font-bold">KHỐI LIÊN MINH CHÍNH TRỊ BIỆN CHỨNG</span>
                <p className="text-xs text-gray-300 font-sans mt-0.5">Sự định hướng chiến lược lãnh đạo vững mạnh dưới vai trò của Đảng Cộng sản Việt Nam.</p>
              </div>
            </div>

            {/* Active detail view */}
            <div className="glass-panel p-6 rounded-2xl relative overflow-hidden" id="active-detail-bubble">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-bright/5 via-transparent to-transparent pointer-events-none" />
              
              {(() => {
                const activeBlock = POLITICAL_DATA.find(b => b.id === selectedPoint) || POLITICAL_DATA[0];
                return (
                  <div>
                    <div className="flex items-center space-x-2.5 mb-3">
                      <Bookmark className="w-4 h-4 text-gold-bright" />
                      <span className="text-xs text-gold-soft font-mono font-medium">{activeBlock.subtitle}</span>
                    </div>

                    <h4 className="text-lg font-display font-bold text-white mb-4">
                      {activeBlock.title}
                    </h4>

                    {/* Paragraph explaining detail context */}
                    <p className="text-sm text-gray-300 leading-relaxed font-sans mb-6">
                      {activeBlock.content}
                    </p>

                    {/* Bullet elements with golden ticks */}
                    <div className="space-y-3">
                      {activeBlock.details.map((dot, dIdx) => (
                        <div key={dIdx} className="flex items-start space-x-3 text-xs text-gray-300 bg-navy-deep/45 p-2.5 rounded-lg border border-gold-bright/5">
                          <span className="w-1.5 h-1.5 rounded-full bg-scarlet-500 shrink-0 mt-1.5 shadow-[0_0_6px_#cf2230]" />
                          <span className="font-sans leading-relaxed">{dot}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Prominent V.I. Lenin Quote glassmorphic banner */}
            <motion.div
              id="lenin-quote-banner"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-panel p-6 sm:p-8 rounded-2xl text-left bg-gradient-to-br from-burgundy-950 via-navy-deep to-navy-dark border border-gold-bright/15 shadow-xl relative group overflow-hidden"
            >
              {/* Giant decorative icon overlay */}
              <div className="absolute -top-3 -right-3 text-gold-bright/5 group-hover:text-gold-bright/10 transition-colors pointer-events-none">
                <Quote className="w-24 h-24 stroke-[1px]" />
              </div>

              {/* Header block with V.I. Lenin profile placeholder */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-10 h-10 rounded-full border border-gold-bright/35 flex items-center justify-center bg-burgundy-900 overflow-hidden shrink-0">
                  {/* Styled avatar representing V.I. Lênin */}
                  <span className="font-display font-extrabold text-gold-bright text-xs">V.I.L</span>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold tracking-wide text-white">V.I. Lênin</h4>
                  <p className="text-[10px] text-gold-bright/80 font-mono">BÀN VỀ LIÊN MINH GIAI CẤP</p>
                </div>
              </div>

              {/* Quote text written inside simple, highly legible font-sans */}
              <blockquote className="font-sans text-gray-200 text-sm sm:text-base leading-relaxed pl-4 border-l-2 border-l-scarlet-500 py-1 mb-4 relative z-10 font-medium">
                “{leninQuote.text}”
              </blockquote>

              <div className="text-[11px] font-mono font-medium text-gray-400 pl-4">
                — {leninQuote.context}
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
