/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { GraduationCap, Code, Compass, ArrowUp, Star } from "lucide-react";
import { motion } from "motion/react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="academic-footer"
      className="bg-navy-deep py-12 relative overflow-hidden text-center sm:text-left border-t border-gold-bright/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper layout */}
        <div className="flex flex-col sm:flex-row justify-between items-center pb-8 border-b border-gray-800/40 gap-6">
          
          {/* Slogan details */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-burgundy-950/80 border border-gold-bright/25 flex items-center justify-center text-gold-bright shadow-inner shrink-0">
              <GraduationCap className="w-5 h-5 text-gold-bright" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest text-gold-bright uppercase font-bold block">
                MÔN HỌC CHUYÊN ĐỀ
              </span>
              <h4 className="text-sm font-display font-bold text-white tracking-wide">
                Chủ Nghĩa Xã Hội Khoa Học
              </h4>
            </div>
          </div>

          {/* Slogan quote */}
          <div className="text-center sm:text-right">
            <p className="text-xs italic text-gray-400 font-sans max-w-sm leading-relaxed">
              “Nền tảng hòa bình quốc phòng vững chắc bắt đầu từ công cuộc củng cố khối đoàn kết lòng dân lâu dài.”
            </p>
          </div>
        </div>

        {/* Lower layout / Legal and copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          
          <div className="text-center sm:text-left">
            <p className="text-xs text-gray-500 font-sans tracking-wide">
              © {new Date().getFullYear()} Thuyết Trình Học Thuật Cao Cấp. Thiết kế phục vụ nghiên cứu & giảng dạy.
            </p>
            <p className="text-[10px] text-gray-600 font-mono mt-1 flex items-center justify-center sm:justify-start space-x-1">
              <Code className="w-3 h-3 text-gold-bright" />
              <span>Full-Stack Responsive Academic Platform • AI Studio Project</span>
            </p>
          </div>

          {/* Back to top dynamic button */}
          <button
            id="back-to-top-btn"
            onClick={scrollToTop}
            title="Cuộn lại đầu trang"
            className="px-4 py-2 border border-gold-bright/20 bg-navy-dark/60 text-gold-soft hover:text-white hover:border-gold-bright/50 rounded-lg text-xs font-sans font-medium uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center space-x-1.5"
          >
            <span>Đầu trang</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>
    </footer>
  );
}
