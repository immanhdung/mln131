/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { QUIZ_QUESTIONS } from "../types";
import { HelpCircle, ChevronRight, RefreshCw, BarChart2, Star, Check, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function InteractiveQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [answersLog, setAnswersLog] = useState<{questionId: number, answerIndex: number, isCorrect: boolean}[]>([]);

  const question = QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (optIdx: number) => {
    if (isSubmitted) return; // Prevent selection changes after submission
    setSelectedOpt(optIdx);
  };

  const handleSubmit = () => {
    if (selectedOpt === null || isSubmitted) return;
    
    const isCorrect = selectedOpt === question.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    
    setAnswersLog((prev) => [
      ...prev, 
      { questionId: question.id, answerIndex: selectedOpt, isCorrect }
    ]);
    
    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setIsSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
    setAnswersLog([]);
  };

  const getRankName = (pts: number) => {
    if (pts === 5) return { title: "Chuyên Gia Lý Luận Xuất Sắc", text: "Bạn am hiểu xuất sắc lý thuyết về liên minh giai cấp, nắm vững mọi nguyên lý chính trị và kinh tế của V.I. Lênin!", color: "text-gold-bright" };
    if (pts >= 3) return { title: "Học Giả Lý Luận Tích Cực", text: "Bạn nắm rất rõ nội dung cốt lõi của bài học chủ nghĩa khoa học này. Hãy cố gắng đạt mức hoàn hảo!", color: "text-rose-400" };
    return { title: "Học Viên Tìm Hiểu Lý Luận", text: "Hãy xem lại kĩ hơn các góc độ chính trị và kinh tế để hoàn thiện tri thức lý luận nhé!", color: "text-gray-400" };
  };

  return (
    <section
      id="quiz"
      className="py-24 sm:py-32 relative overflow-hidden bg-navy-dark"
    >
      {/* Background glow curves */}
      <div className="absolute top-[10%] right-[-10%] w-[35%] h-[35%] bg-scarlet-600/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-8%] w-[35%] h-[35%] bg-gold-bright/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-12" id="quiz-header">
          <span className="text-xs font-mono font-bold tracking-widest text-gold-soft uppercase bg-[rgba(244,220,150,0.1)] px-3 py-1.5 rounded-full border border-gold-bright/10">
            ĐÁNH GIÁ & TỰ HỌC
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-4">
            Trắc Nghiệm Kiến Thức Học Thuật
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-scarlet-500 to-gold-bright mx-auto mt-4" />
          <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-md mx-auto mt-3">
            Hệ thống trắc nghiệm nhanh 5 câu hỏi cốt lõi để ghi nhớ kiến thức lý thuyết về Liên minh giai cấp, tầng lớp.
          </p>
        </div>

        {/* Quiz Module Area */}
        <div className="relative z-10" id="quiz-module">
          <AnimatePresence mode="wait">
            {!quizFinished ? (
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="glass-panel p-6 sm:p-8 rounded-3xl border border-gold-bright/20 bg-burgundy-950/20 backdrop-blur-md shadow-2xl"
              >
                {/* Visual Header / Progress indicator */}
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-gold-bright/10">
                  <div className="flex items-center space-x-2">
                    <HelpCircle className="w-4 h-4 text-gold-bright" />
                    <span className="text-xs font-mono uppercase text-gold-soft">CÂU HỎI {currentIdx + 1} / 5</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {/* Tiny micro stars rendering index */}
                    <span className="text-xs font-mono text-gray-400">Điểm: {score}</span>
                  </div>
                </div>

                {/* Question Text */}
                <h3 className="text-sm sm:text-base md:text-md font-display font-bold text-white mb-6 leading-relaxed">
                  {question.question}
                </h3>

                {/* Multiple choice options lists */}
                <div className="space-y-3 mb-6" id="quiz-options-list">
                  {question.options.map((opt, idx) => {
                    // Calculate visual classes depending on state
                    let optionStyle = "border-gray-800/60 bg-navy-deep/60 text-gray-300 hover:border-gold-bright/35 hover:bg-burgundy-900/20";
                    
                    if (selectedOpt === idx) {
                      optionStyle = "border-gold-bright bg-burgundy-900/40 text-gold-bright shadow-[0_0_12px_rgba(229,192,92,0.1)]";
                    }

                    if (isSubmitted) {
                      if (idx === question.correctIndex) {
                        // Correct answer glow green boundary
                        optionStyle = "border-emerald-500 bg-emerald-950/25 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.15)]";
                      } else if (selectedOpt === idx) {
                        // Incorrect selection glow red boundary
                        optionStyle = "border-scarlet-600 bg-scarlet-950/20 text-rose-400";
                      } else {
                        // Inactive faded options
                        optionStyle = "border-gray-800/30 bg-navy-deep/20 text-gray-500 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        id={`option-${idx}`}
                        disabled={isSubmitted}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm font-sans transition-all duration-300 flex items-center justify-between cursor-pointer ${optionStyle}`}
                      >
                        <span className="leading-snug pr-4">{opt}</span>
                        
                        {/* Status ticks display inside list */}
                        {isSubmitted && idx === question.correctIndex && (
                          <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 shrink-0">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        )}
                        {isSubmitted && selectedOpt === idx && idx !== question.correctIndex && (
                          <div className="w-5 h-5 rounded-full bg-scarlet-500/20 border border-scarlet-600 flex items-center justify-center text-rose-400 shrink-0">
                            <AlertTriangle className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation feedback section */}
                <AnimatePresence>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden mb-6"
                      id="quiz-explanation-bubble"
                    >
                      <div className="p-4 rounded-xl bg-navy-dark/75 border border-gold-bright/10 text-xs sm:text-sm text-gray-300 font-sans leading-relaxed flex items-start space-x-3">
                        <Star className="w-4 h-4 text-gold-bright shrink-0 mt-0.5" />
                        <div>
                          <span className="font-mono font-bold text-gold-bright block mb-1">CƠ SỞ LÝ LUẬN KHOA HỌC:</span>
                          <p>{question.explanation}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Interactive Action Buttons */}
                <div className="flex justify-end items-center" id="quiz-actions-bar">
                  {!isSubmitted ? (
                    <button
                      id="submit-answer-btn"
                      onClick={handleSubmit}
                      disabled={selectedOpt === null}
                      className={`px-6 py-2.5 rounded-lg text-xs font-sans font-medium uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2 ${
                        selectedOpt !== null
                          ? "bg-gradient-to-r from-scarlet-600 to-burgundy-900 border border-gold-bright/30 text-white shadow-lg hover:brightness-110 hover:scale-[1.01]"
                          : "bg-gray-800/60 border border-gray-700/30 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      <span>Xác minh đáp án</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      id="next-question-btn"
                      onClick={handleNext}
                      className="px-6 py-2.5 rounded-lg text-xs font-sans font-medium uppercase tracking-wider text-white bg-gradient-to-r from-scarlet-600 to-gold-bright border border-gold-bright/40 cursor-pointer shadow-lg hover:brightness-110 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2"
                    >
                      <span>{currentIdx < QUIZ_QUESTIONS.length - 1 ? "Câu hỏi kế tiếp" : "Xem tổng kết"}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

              </motion.div>
            ) : (
              /* Quiz Finished results screen */
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                id="quiz-results-card"
                className="glass-panel p-8 sm:p-10 rounded-3xl border border-gold-bright/25 bg-gradient-to-br from-burgundy-950/60 to-navy-deep text-center shadow-2xl"
              >
                <div className="w-16 h-16 rounded-full bg-burgundy-900/40 border border-gold-bright/30 flex items-center justify-center mx-auto text-gold-bright mb-6">
                  <BarChart2 className="w-8 h-8" />
                </div>

                <span className="text-[10px] font-mono tracking-widest text-gold-bright font-bold uppercase block mb-1">
                  KẾT QUẢ ĐẠT ĐƯỢC
                </span>
                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white mb-2">
                  Bạn Đã Hoàn Thành Đánh Giá!
                </h3>

                {/* Score Ratio details */}
                <div className="my-6 inline-flex items-center justify-center space-x-3 bg-navy-dark/80 px-6 py-2 rounded-xl border border-gold-bright/10">
                  <span className="text-xs font-mono text-gray-400">Đúng chính xác:</span>
                  <span className="text-3xl font-mono font-bold text-gold-bright">{score}</span>
                  <span className="text-lg font-mono text-gray-500">/ 5</span>
                </div>

                {/* Custom Rank Evaluation badge */}
                <div className="max-w-md mx-auto mb-8 bg-navy-deep/60 p-4 rounded-xl border border-gold-bright/10">
                  <span className={`text-base font-display font-bold block ${getRankName(score).color} uppercase tracking-wider mb-2`}>
                    🛡️ {getRankName(score).title}
                  </span>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    {getRankName(score).text}
                  </p>
                </div>

                {/* Dynamic response overview checklist */}
                <div className="max-w-md mx-auto text-left space-y-2 mb-8">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const log = answersLog.find(l => l.questionId === q.id);
                    const correctIdx = q.correctIndex;
                    return (
                      <div key={q.id} className="flex justify-between items-center text-xs p-2.5 rounded bg-navy-dark/45 border border-gold-bright/5">
                        <span className="text-gray-400 font-sans truncate pr-4">Câu {idx + 1}: {q.question}</span>
                        {log?.isCorrect ? (
                          <span className="text-emerald-400 font-mono font-bold shrink-0">Đúng (+1)</span>
                        ) : (
                          <span className="text-rose-400 font-mono font-bold shrink-0">Sai (0)</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Restart CTA */}
                <button
                  id="restart-quiz-btn"
                  onClick={handleRestart}
                  className="px-6 py-3 bg-navy-dark border border-gold-bright/25 hover:border-gold-bright/50 text-gold-soft hover:text-white rounded-lg text-xs font-sans font-medium uppercase tracking-widest transition-all cursor-pointer inline-flex items-center space-x-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Học lại từ đầu</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
