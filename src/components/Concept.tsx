/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CONCEPT_DATA } from "../types";
import { BookOpen, Users, Milestone, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const unityImg = "https://nhanvanviet.com/wp-content/uploads/2023/10/tranhcodong_giaoduc_so1-800x445.jpg";

export default function Concept() {
  const [activeTab, setActiveTab] = useState("definition");

  const tabIcons: Record<string, React.ReactNode> = {
    definition: <BookOpen className="w-4 h-4" />,
    subjects: <Users className="w-4 h-4" />,
    goal: <Milestone className="w-4 h-4" />
  };

  const getKeywordHighlightedContent = (text: string) => {
    // Keywords to highlight in Vietnamese for our topic
    const keywords = [
      "sự liên kết", "hợp tác", "hỗ trợ nhau", 
      "giai cấp, tầng lớp xã hội", "nhu cầu và lợi ích", 
      "khối liên minh", "chủ nghĩa xã hội", "Giai cấp Công nhân", 
      "Nông dân", "Trí thức", "mục tiêu"
    ];
    
    let highlighted = text;
    // Walk over words and inject styled tags safely without complex dangerouslySetInnerHTML where possible,
    // or construct an elegant array of text nodes
    const escapedKeywords = keywords.map(kw => kw.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&'));
    const regex = new RegExp(`(${escapedKeywords.join('|')})`, 'gi');
    const parts = text.split(regex);

    return (
      <p className="text-gray-300 leading-relaxed font-sans text-sm sm:text-base">
        {parts.map((part, i) => {
          const isKeyword = keywords.some(
            kw => kw.toLowerCase() === part.toLowerCase()
          );
          return isKeyword ? (
            <span key={i} className="text-gold-soft font-semibold underline decoration-scarlet-500/60 decoration-2 underline-offset-4 bg-burgundy-900/30 px-1 rounded">
              {part}
            </span>
          ) : (
            part
          );
        })}
      </p>
    );
  };

  const selectedData = CONCEPT_DATA.find(c => c.id === activeTab) || CONCEPT_DATA[0];

  return (
    <section
      id="concept"
      className="py-24 sm:py-32 relative overflow-hidden bg-navy-dark"
    >
      {/* Decorative gradient sphere */}
      <div className="absolute top-1/2 -left-[10%] w-[35%] h-[35%] bg-scarlet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-[10%] right-[5%] w-[30%] h-[30%] bg-gold-bright/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16" id="concept-header">
          <span className="text-xs font-mono font-bold tracking-widest text-gold-bright uppercase bg-burgundy-900/35 px-3 py-1.5 rounded-full border border-gold-bright/10">
             ĐỊNH NGHĨA KHOA HỌC
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white mt-4 tracking-tight leading-tight">
            Khái Niệm Liên Minh Giai Cấp & Tầng Lớp
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-scarlet-500 to-gold-bright mx-auto mt-4" />
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Concept details with high-end glassmorphism state selector */}
          <div id="concept-narrative-panel" className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Horizontal state buttons */}
            <div className="flex flex-wrap p-1 gap-2 bg-navy-deep/80 border border-gold-bright/10 rounded-xl" id="concept-tab-list">
              {CONCEPT_DATA.map((tab) => (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-[120px] px-3.5 py-3 rounded-lg text-xs font-sans font-medium transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-scarlet-600 to-burgundy-900 text-white border border-gold-bright/40 shadow-md"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {tabIcons[tab.id]}
                  <span className="whitespace-nowrap">{tab.title}</span>
                </button>
              ))}
            </div>

            {/* Selected Conceptual Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                id={`concept-glass-card-${activeTab}`}
                className="glass-panel p-6 sm:p-8 rounded-2xl relative border-l-4 border-l-gold-bright"
              >
                {/* Floating badge inside the card */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono tracking-wider font-bold text-gold-bright uppercase bg-gold-dark/10 border border-gold-bright/25 px-2.5 py-0.5 rounded-full">
                    {selectedData.badge}
                  </span>
                  <div className="flex space-x-1.5 text-gray-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-scarlet-500" />
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-bright" />
                  </div>
                </div>

                {/* Card Title */}
                <h3 className="text-xl font-display font-bold text-white mb-4">
                  {selectedData.title}
                </h3>

                {/* Highlighted text body */}
                <div className="mb-6">
                  {getKeywordHighlightedContent(selectedData.content)}
                </div>

                {/* Conceptual breakdown helper */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-gold-bright/10">
                  <div className="flex items-start space-x-2.5">
                    <div className="w-5 h-5 rounded-md bg-scarlet-600/10 border border-scarlet-500/30 flex items-center justify-center text-rose-400 shrink-0 mt-0.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">Sự đồng thuận giai cấp</h4>
                      <p className="text-[11px] text-gray-400">Đúc kết dựa trên tính chất giai cấp & cách mạng vô sản của thế kỷ mới.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2.5">
                    <div className="w-5 h-5 rounded-md bg-gold-bright/10 border border-gold-bright/30 flex items-center justify-center text-gold-bright shrink-0 mt-0.5">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">Hướng tới một tương lai</h4>
                      <p className="text-[11px] text-gray-400">Kết nối kinh tế, phát triển nguồn lực không giới hạn.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Premium scientific illustration inside a double border glass block */}
          <div id="concept-illustration-panel" className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative p-2 bg-navy-deep border border-gold-bright/10 rounded-2xl shadow-2xl max-w-sm sm:max-w-md w-full overflow-hidden group"
            >
              {/* Outer Golden Border Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-scarlet-500/20 to-gold-bright/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-burgundy-950">
                <img
                  src={unityImg}
                  alt="Liên minh công - nông - trí thức nông nghiệp, kỹ thuật, khoa học"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Glass overlays on bottom for context labels */}
                <div className="absolute bottom-0 inset-x-0 bg-navy-deep/80 backdrop-blur-md border-t border-gold-bright/20 p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-mono tracking-wider uppercase text-gold-bright block">Trực hợp tương quan</span>
                      <span className="text-xs font-display font-medium text-white">Mô hình sản xuất hiện đại hóa 3 trụ cột</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-burgundy-950 border border-scarlet-500/35 text-[10px] font-semibold text-rose-400 font-mono">
                      CÔNG - NÔNG - TRÍ
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
