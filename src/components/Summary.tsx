/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Award, ShieldAlert, KeyRound, Globe, Users, Target } from "lucide-react";
import { motion } from "motion/react";

export default function Summary() {
  const summaryPoints = [
    {
      title: "Cở Sở Tồn Tại Của Nhà Nước",
      subtitle: "Bảo đảm vai trò chủ đạo chính trị",
      icon: <ShieldAlert className="w-5 h-5 text-rose-400" />,
      text: "Khối liên minh là đòn bẩy xã hội tối quan trọng để giữ vững chính quyền dân chủ nhân dân lao động dưới sự dẫn dắt chiến lược của Giai cấp Công nhân."
    },
    {
      title: "Sức Mạnh Đại Đoàn Kết",
      subtitle: "Xóa nhòa ranh giới ly khai",
      icon: <Users className="w-5 h-5 text-gold-bright" />,
      text: "Đại đoàn kết toàn dân lấy liên minh Công - Nông - Trí làm nòng cốt giúp củng cố mối tương liên mật thiết giữa người trực tiếp tham gia sản xuất vật chất & sáng tạo."
    },
    {
      title: "Nhân Tố Xây Dựng Xã Hội Mới",
      subtitle: "Thập kỷ chuyển dịch bứt phá",
      icon: <Target className="w-5 h-5 text-emerald-400" />,
      text: "Kiến tạo cơ cấu vật chất - kỹ thuật cho CNXH thông qua công nghiệp hóa, hiện đại hóa, giải phóng sức sản xuất và thúc đẩy chuyển dịch cơ cấu lành mạnh."
    },
    {
      title: "Định Hướng Tương Lai",
      subtitle: "Kỷ nguyên số & Tri thức hóa",
      icon: <Globe className="w-5 h-5 text-blue-400" />,
      text: "Tiếp tục hài hòa hóa lợi ích kinh tế, đẩy mạnh giáo dục chuyển giao khoa học công nghệ số để xây dựng khối đại đoàn kết toàn diện và vững bến."
    }
  ];

  return (
    <section
      id="summary"
      className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-navy-dark to-navy-deep border-b border-gold-bright/10"
    >
      {/* Decorative radial overlay spotlights */}
      <div className="absolute -bottom-[20%] left-1/2 -translate-x-1/2 w-[60%] h-[40%] bg-burgundy-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16" id="summary-header">
          <Award className="w-8 h-8 text-gold-bright mx-auto mb-3" />
          <span className="text-xs font-mono font-bold tracking-widest text-gold-soft uppercase">
             KẾT LUẬN TOÀN DIỆN
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-3">
            Những Đúc Kết Lý Luận Cốt Lõi
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-scarlet-500 to-gold-bright mx-auto mt-4" />
          <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-xl mx-auto mt-4">
            Đúc rút những luận điểm khoa học có tính quy luật về khối liên minh giai cấp, tầng lớp đóng góp trực tiếp vào thắng lợi của quá trình đổi mới quốc gia.
          </p>
        </div>

        {/* 4 Cards Bento Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="summary-cards-grid">
          {summaryPoints.map((point, index) => (
            <motion.div
              key={index}
              id={`summary-point-card-${index}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="glass-panel p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between group cursor-default shadow-md"
            >
              {/* Top border gold highlights */}
              <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-scarlet-500 via-gold-bright to-scarlet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* Header Icon */}
                <div className="w-10 h-10 rounded-xl bg-burgundy-900/40 border border-gold-bright/10 flex items-center justify-center mb-4 transition-colors group-hover:border-gold-bright/30">
                  {point.icon}
                </div>

                {/* Subtitle mono */}
                <span className="text-[9px] font-mono tracking-widest text-gold-bright uppercase block mb-1">
                  {point.subtitle}
                </span>

                {/* Title */}
                <h3 className="text-base font-display font-bold text-white mb-3 tracking-tight">
                  {point.title}
                </h3>

                {/* Paragraph */}
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  {point.text}
                </p>
              </div>

              {/* Decorative indicator bottom tag */}
              <div className="mt-6 flex items-center justify-between text-[10px] font-mono text-gray-500">
                <span>CHUYÊN ĐỀ HỌC THUẬT</span>
                <span>0{index + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* High-End Conclusion Callout */}
        <motion.div
          id="political-closing-banner"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 glass-panel p-6 sm:p-8 rounded-3xl border border-gold-bright/20 bg-burgundy-950/20 text-center relative max-w-4xl mx-auto overflow-hidden"
        >
          {/* Subtle gold sparkles background */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,rgba(229,192,92,0.1),transparent_70%)] pointer-events-none" />

          <h3 className="text-base sm:text-lg font-display font-bold text-gold-soft mb-2 tracking-wide leading-tight">
            “Khai Thác Toàn Diện Động Lực Đoàn Kết Nhân Dân”
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 font-sans max-w-2xl mx-auto leading-relaxed">
            Chúng ta tiếp tục củng cố vững chắc khối đại đoàn kết toàn dân tộc, nòng cốt là liên minh giữa giai cấp công nhân với giai cấp nông dân và đội ngũ trí thức, dưới sự lãnh đạo sắt son của Đảng Cộng sản Việt Nam, sẵn sàng vượt qua mọi lực lượng tối tăm cản lối.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
