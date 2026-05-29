/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ECONOMIC_DATA } from "../types";
import { Briefcase, ArrowRightLeft, Sprout, Cpu, Sparkles, Scale, Info, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const economicImg = "https://bcp.cdnchinhphu.vn/334894974524682240/2023/7/5/viet-nam-hoi-nhap-quoc-te-16885514279121549612679.jpg";

export default function EconomicPerspective() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [selectedSolutionIdx, setSelectedSolutionIdx] = useState<number>(0);

  // Solutions for coordinating the interest relationship & resolving conflicts in Vietnam's economy
  const solutionsForConflict = [
    {
      title: "Chính sách Giá cả & Bình ổn Thị trường",
      problem: "Mâu thuẫn giữa giá vật tư công nghiệp đầu vào (đóng từ công nhân) và giá sản phẩm nông nghiệp đầu ra (đóng từ nông dân).",
      solution: "Thiết lập hệ thống quỹ hỗ trợ, trợ giá nông nghiệp và giới hạn trần chi phí phân bón, thức ăn gia súc; bảo đảm nông dân có biên lợi nhuận hợp lý (>30%).",
      icon: <ArrowRightLeft className="w-5 h-5 text-gold-bright" />
    },
    {
      title: "Chuyển giao Công nghệ & Trí thức hóa",
      problem: "Sự phân hóa về trình độ kiến thức và công nghệ giữa thành thị (trí thức) và nông thôn (nông dân sản xuất thủ công).",
      solution: "Phát động chương trình Tri thức trẻ tình nguyện chuyển giao khoa học chất lượng cao, đào tạo nghề nông nghiệp thông minh, tài trợ lắp ráp robot và máy gặt tự động.",
      icon: <Cpu className="w-5 h-5 text-rose-500" />
    },
    {
      title: "Bảo hộ Thương mại & Chuỗi Cung ứng",
      problem: "Mâu thuẫn lợi ích cục bộ trong tiêu thụ nông thủy hải sản trước sự thâm nhập của hàng hóa giá rẻ đa quốc gia.",
      solution: "Đẩy mạnh chính sách xúc tiến thương mại nội địa, bảo đảm quyền ưu tiên mua sắm nông phẩm Việt trong chuỗi siêu thị; hỗ trợ miễn thuế VAT nội địa.",
      icon: <Scale className="w-5 h-5 text-emerald-400" />
    }
  ];

  const getMetricIcon = (id: string) => {
    switch (id) {
      case "decisive-factor": return <Briefcase className="w-5 h-5" />;
      case "eco-integration": return <ArrowRightLeft className="w-5 h-5" />;
      case "modernization": return <Cpu className="w-5 h-5" />;
      case "interest-relations": return <Scale className="w-5 h-5" />;
      default: return <Sprout className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="economic"
      className="py-24 sm:py-32 relative overflow-hidden bg-navy-deep"
    >
      {/* Dynamic background curves */}
      <div className="absolute top-[35%] left-[-8%] w-[40%] h-[40%] bg-scarlet-600/10 rounded-full blur-[130px] pointer-events-none animate-pulse-glow" />
      <div className="absolute -bottom-[5%] right-[-5%] w-[35%] h-[35%] bg-gold-dark/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16" id="economic-header">
          <span className="text-xs font-mono font-bold tracking-widest text-gold-soft uppercase bg-[rgba(207,34,48,0.15)] px-3 py-1.5 rounded-full border border-scarlet-500/20">
             GÓC ĐỘ KINH TẾ - KỸ THUẬT
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white mt-4 tracking-tight leading-tight">
            Nội Dung Kinh Tế Động Lực Quyết Định Nhất
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-scarlet-500 to-gold-bright mx-auto mt-4" />
          <p className="text-sm text-gray-400 font-sans max-w-xl mx-auto mt-4">
            Lợi ích kinh tế là chất keo kết dính tự nhiên, bền vững nhất giữa Giai cấp Công nhân, Giai cấp Nông dân và Tầng lớp Trí thức trong thời kỳ quá độ.
          </p>
        </div>

        {/* Bento Grid layout with Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" id="economic-bento">
          {ECONOMIC_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              id={`economic-card-${item.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="glass-panel glass-panel-hover p-6 sm:p-8 rounded-2xl relative flex flex-col justify-between"
            >
              {/* Card top banner with rating bar */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  {/* Aspect Icon */}
                  <div className="w-9 h-9 rounded-lg bg-burgundy-900/60 border border-gold-bright/20 flex items-center justify-center text-gold-bright shadow-sm">
                    {getMetricIcon(item.id)}
                  </div>

                  {/* Scientific Metric Score */}
                  <div className="flex items-center space-x-1">
                    <span className="text-2xl font-mono font-bold text-gold-bright">{item.percentage}</span>
                    <span className="text-xs font-mono text-gray-500">%</span>
                  </div>
                </div>

                {/* Card Title */}
                <h3 className="text-base sm:text-lg font-display font-bold text-white mb-2">
                  {item.title}
                </h3>

                {/* Metric descriptive block */}
                <p className="text-xs sm:text-sm text-gray-300 font-sans mb-6 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Dynamic Animated Statistics Slider */}
              <div className="space-y-4">
                <div className="relative h-[4px] w-full bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-scarlet-600 to-gold-bright rounded-full shadow-[0_0_8px_#cf2230]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3 }}
                  />
                </div>

                {/* Multi-layered detailed requirements lists inside card */}
                <div className="space-y-2 mt-4 pt-4 border-t border-gold-bright/10">
                  {item.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-start space-x-2.5 text-xs text-gray-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-soft shrink-0 mt-0.5" />
                      <span className="font-sans leading-normal">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Glowing Corner Indicator when hovered */}
              {hoveredCard === item.id && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-gold-bright rounded-br-2xl pointer-events-none" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Interactive Conflict & Solution Board */}
        <div className="mt-12 glass-panel p-6 sm:p-8 rounded-2xl border border-gold-bright/20" id="conflict-board">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 mb-6 border-b border-gold-bright/10 gap-4">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-rose-400 bg-rose-950/40 border border-rose-900 px-2 py-1 rounded">
                MÂU THUẪN & BIỆN PHÁP HÒA HỢP
              </span>
              <h3 className="text-xl font-display font-bold text-white mt-2">
                Hài Hòa Quan Hệ Lợi Ích Kinh Tế
              </h3>
            </div>
            <div className="flex space-x-2">
              <span className="text-xs text-gray-400">Phương pháp quản trị:</span>
              <span className="text-xs font-mono font-medium text-gold-bright">Biện chứng Xã hội</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Quick selectors */}
            <div className="lg:col-span-4 flex flex-col space-y-3 justify-center">
              {solutionsForConflict.map((sol, index) => (
                <button
                  key={index}
                  id={`solution-tab-${index}`}
                  onClick={() => setSelectedSolutionIdx(index)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center space-x-3 cursor-pointer ${
                    selectedSolutionIdx === index
                      ? "bg-burgundy-900/50 border-gold-bright/35 text-white scale-[1.02]"
                      : "bg-navy-dark/60 border-gray-800/40 text-gray-400 hover:text-white"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                    selectedSolutionIdx === index ? "bg-burgundy-950 border-gold-bright/20" : "bg-navy-deep border-gray-700/50"
                  }`}>
                    {sol.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-sans font-medium line-clamp-1">{sol.title}</span>
                </button>
              ))}
            </div>

            {/* Selected Solution view content */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSolutionIdx}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.35 }}
                  className="bg-navy-dark/50 border border-gold-bright/10 rounded-xl p-5 sm:p-6 flex flex-col justify-between h-full"
                >
                  <div>
                    <h4 className="text-sm font-mono tracking-wider font-bold text-rose-400 uppercase flex items-center space-x-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                      <span>Thực trạng mâu thuẫn cần giải quyết:</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-300 font-sans italic mb-6 leading-relaxed bg-[rgba(207,34,48,0.06)] p-3 rounded-lg border border-rose-900/30">
                      “{solutionsForConflict[selectedSolutionIdx].problem}”
                    </p>

                    <h4 className="text-sm font-mono tracking-wider font-bold text-emerald-400 uppercase flex items-center space-x-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>Định hướng đột phá chính sách:</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
                      {solutionsForConflict[selectedSolutionIdx].solution}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2.5 mt-6 pt-4 border-t border-gold-bright/5 text-[11px] text-gray-400">
                    <Info className="w-3.5 h-3.5 text-gold-bright" />
                    <span>Nghị quyết Trung ương khẳng định giải quyết gắn liền hài hòa lợi ích cá nhân - nhà nước.</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Illustrative Image panel */}
            <div className="lg:col-span-3 flex flex-col justify-between">
              <div className="relative rounded-2xl overflow-hidden h-full min-h-[220px] bg-burgundy-950 border border-gold-bright/10 group flex items-center justify-center">
                <img
                  src={economicImg}
                  alt="Minh họa liên minh kinh tế"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-left">
                  <span className="text-[10px] font-mono tracking-wider text-gold-bright block font-bold">MINH HỌA GẮN KẾT KINH TẾ</span>
                  <p className="text-[11px] text-gray-300 font-sans leading-snug mt-0.5">Xây dựng cơ sở vật chất kỹ thuật hiện đại hóa, hỗ trợ nông thôn thông minh.</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
