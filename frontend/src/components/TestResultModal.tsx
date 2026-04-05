import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Share2, Download, Video, CheckCircle2, Activity, Star, Zap } from 'lucide-react';
import dogImage from '../assets/images/开心金毛犬.png';

interface TestResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  resultData?: {
    title: string;
    tag: string;
    traits: string[];
    description: string;
    imageUrl: string;
    analysis?: string;
    advice?: string;
    playmate?: string;
  };
  onGenerateVideo: () => void;
}

export default function TestResultModal({ 
  isOpen, 
  onClose,
  resultData = {
    title: "快乐小太阳",
    tag: "ENFP",
    traits: ["社交悍匪", "情绪价值拉满", "精力永动机", "干饭第一名"],
    description: "热情洋溢，充满好奇心。你的金毛是个天生的社交达人，总能给周围带来无尽的欢乐。",
    imageUrl: dogImage,
    analysis: "极度渴望关注与互动，对新鲜事物充满热情。它的大脑里仿佛装了一个游乐场，随时准备开启新的探险。不仅能迅速察觉主人的情绪变化，还会用夸张的肢体语言来安慰你，是天生的氛围制造机。",
    advice: "需要充足的运动量和精神刺激。多安排一些寻回、拔河等互动游戏，否则多余的精力可能会转化成「拆家」的动力哦。",
    playmate: "INFJ (安静包容的小伙伴，能稳住它的疯癫)"
  },
  onGenerateVideo
}: TestResultModalProps) {
  const [isWatermarkRemoved, setIsWatermarkRemoved] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleShare = () => {
    // Simulate share action
    setTimeout(() => {
      setIsWatermarkRemoved(true);
      alert("分享成功！水印已去除 🎉");
    }, 1000);
  };

  const handleSave = () => {
    setIsSaved(true);
    alert("已保存到相册！");
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
            onClick={onClose}
          />
          
          {/* 模态框主体 (拉长为长报告样式) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full h-full sm:h-[90vh] sm:max-w-[400px] bg-[#f4f6f8] sm:rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* 关闭按钮 (悬浮在最上层) */}
            <button 
              onClick={onClose} 
              className="absolute top-4 right-4 z-30 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 backdrop-blur-md transition-all"
            >
              <X size={20} />
            </button>

            {/* 可滚动内容区 */}
            <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
              
              {/* 超大海报区 */}
              <div className="relative w-full aspect-[3/4] bg-gray-900">
                <img 
                  src={resultData.imageUrl} 
                  alt={resultData.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* 水印 */}
                {!isWatermarkRemoved && (
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
                    <div className="transform -rotate-45 text-white/50 font-bold text-5xl whitespace-nowrap drop-shadow-2xl border-4 border-white/30 px-6 py-2 rounded-2xl mix-blend-overlay">
                      全奏宠物
                    </div>
                  </div>
                )}

                {/* 海报底部标题渐变 */}
                <div className="absolute bottom-0 inset-x-0 pt-32 pb-10 px-6 bg-gradient-to-t from-black/95 via-black/50 to-transparent">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-bamboo-green text-white text-xs font-bold rounded-full shadow-lg">
                      {resultData.tag}
                    </span>
                    <span className="px-2 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-medium rounded-full border border-white/30">
                      契合度 99%
                    </span>
                  </div>
                  <h2 className="text-4xl font-heading font-extrabold text-white tracking-wide drop-shadow-lg">
                    {resultData.title}
                  </h2>
                </div>
              </div>

              {/* 深度分析区 */}
              <div className="relative -mt-6 bg-white rounded-t-3xl px-6 py-8 z-20 shadow-[0_-10px_20px_rgba(0,0,0,0.1)]">
                
                {/* 权威感 Tag */}
                <div className="flex items-center gap-1.5 text-bamboo-green mb-6 bg-green-50 w-fit px-3 py-1.5 rounded-lg border border-green-100">
                  <Activity size={14} />
                  <span className="text-[11px] font-bold tracking-wide">基于 MBTI 宠物行为模型 · 专业解析</span>
                </div>

                {/* 性格特质 Tags */}
                <div className="mb-8">
                  <h4 className="text-xs font-bold text-gray-400 mb-3 flex items-center gap-1.5">
                    <Star size={14} /> 核心特质
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {resultData.traits.map((trait, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-gray-50 text-gray-700 text-xs font-medium rounded-full border border-gray-100">
                        #{trait}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 解析正文 */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-bamboo-green rounded-full"></span>
                      深度性格剖析
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                      {resultData.analysis || resultData.description}
                    </p>
                  </div>

                  {resultData.advice && (
                    <div className="bg-orange-50/60 p-4 rounded-2xl border border-orange-100/50">
                      <h4 className="text-sm font-bold text-orange-600 mb-2 flex items-center gap-1.5">
                        <Zap size={14} />
                        饲养生存指南
                      </h4>
                      <p className="text-orange-900/80 text-xs leading-relaxed text-justify">
                        {resultData.advice}
                      </p>
                    </div>
                  )}

                  {resultData.playmate && (
                    <div className="flex items-center justify-between p-4 bg-blue-50/60 rounded-2xl border border-blue-100/50">
                      <div>
                        <h4 className="text-xs font-bold text-blue-600 mb-1">天选最佳玩伴</h4>
                        <p className="text-blue-900/80 text-[10px] font-medium">{resultData.playmate}</p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-blue-200/50 flex items-center justify-center text-blue-600 font-bold text-xs border border-blue-200">
                        {resultData.playmate.split(' ')[0]}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 悬浮操作栏 (极简按钮) */}
            <div className="absolute bottom-6 left-6 right-6 z-30 pointer-events-none">
              <div className="bg-white/90 backdrop-blur-xl p-2 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-white/50 flex items-center gap-2 pointer-events-auto">
                
                {/* 分享 (小图标) */}
                <button 
                  onClick={handleShare}
                  className="relative flex flex-col items-center justify-center w-[52px] h-[52px] rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors group shrink-0"
                >
                  {!isWatermarkRemoved && (
                    <span className="absolute -top-2 -right-1 bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded-full font-bold shadow-sm z-10 scale-90">
                      去水印
                    </span>
                  )}
                  <Share2 size={20} className="group-hover:scale-110 transition-transform text-blue-500" />
                  <span className="text-[9px] mt-1 font-medium text-gray-500">分享</span>
                </button>

                {/* 保存 (小图标) */}
                <button 
                  onClick={handleSave}
                  className="flex flex-col items-center justify-center w-[52px] h-[52px] rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors shrink-0"
                >
                  {isSaved ? <CheckCircle2 size={20} className="text-bamboo-green" /> : <Download size={20} />}
                  <span className="text-[9px] mt-1 font-medium text-gray-500">{isSaved ? "已存" : "保存"}</span>
                </button>

                {/* 生成视频 (主干转化) */}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={onGenerateVideo}
                  className="flex-1 h-[52px] bg-gradient-to-r from-bamboo-green to-emerald-500 rounded-xl text-white flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/30 relative overflow-hidden"
                >
                  {/* 扫光动效 */}
                  <motion.div 
                    className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12"
                    animate={{ x: ['-200%', '300%'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                  />
                  <Video size={18} className="relative z-10" />
                  <span className="text-[13px] font-bold relative z-10 tracking-wide">照片动起来</span>
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/20 px-1.5 py-0.5 rounded text-[9px] font-bold z-10">
                    💎 10
                  </div>
                </motion.button>

              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}