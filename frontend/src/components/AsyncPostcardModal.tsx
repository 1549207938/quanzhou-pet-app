import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Heart } from 'lucide-react';
import { Button } from './ui/Button';

interface PostcardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const POSTCARDS = [
  { id: 1, name: "霸总猫的管家", tag: "INTJ 赛博猫", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=600&fit=crop" },
  { id: 2, name: "快乐小狗", tag: "ENFP 社交牛", image: "https://images.unsplash.com/photo-1537151608804-ea6f254f5904?w=400&h=600&fit=crop" },
  { id: 3, name: "忧郁王子", tag: "INFP 艺术家", image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=400&h=600&fit=crop" }
];

export default function AsyncPostcardModal({ isOpen, onClose }: PostcardModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [message, setMessage] = useState("");

  const handleNext = () => {
    if (currentIndex < POSTCARDS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsFlipped(false);
      setMessage("");
    } else {
      onClose(); // 看完了
    }
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    alert("贴上了点赞邮票！");
    handleNext();
  };

  const handleSend = () => {
    if (!message.trim()) return;
    alert("寄语已发出！");
    handleNext();
  };

  if (!isOpen) return null;

  const currentCard = POSTCARDS[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
        <button onClick={onClose} className="absolute top-6 right-6 text-white/80 p-2 active:scale-95">
          <X size={28} />
        </button>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-heading font-bold text-white mb-1">主子代投的明信片</h2>
          <p className="text-sm text-white/60">根据性格标签，为你寻找到的灵魂同好 ({currentIndex + 1}/{POSTCARDS.length})</p>
        </div>

        {/* 3D 翻转卡片容器 */}
        <div 
          className="relative w-72 h-[400px] perspective-1000"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <motion.div
            className="w-full h-full relative preserve-3d cursor-pointer"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            {/* 正面 */}
            <div className="absolute inset-0 backface-hidden rounded-2xl shadow-2xl overflow-hidden bg-white border border-white/20">
              <img src={currentCard.image} alt="封面" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent pt-12">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-[10px] font-bold mb-2">
                  {currentCard.tag}
                </span>
                <h3 className="text-xl font-bold text-white text-glow">{currentCard.name}</h3>
                <p className="text-white/60 text-xs mt-1 flex items-center gap-1">
                  <Mail size={12} /> 点击翻转查看背面
                </p>
              </div>
            </div>

            {/* 背面 (留言板) */}
            <div 
              className="absolute inset-0 backface-hidden rounded-2xl shadow-2xl bg-[#FFF9E6] p-6 flex flex-col justify-between border border-[#E5D0A1]"
              style={{ transform: "rotateY(180deg)" }}
            >
              {/* 邮戳 UI */}
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full border-2 border-red-400/50 flex items-center justify-center rotate-12">
                 <span className="text-red-400/50 font-bold text-[10px] uppercase">MATCHED</span>
              </div>
              
              <div className="mt-8 flex-1">
                <h4 className="font-heading font-bold text-gray-800 mb-2 border-b border-gray-300 pb-2">To: 铲屎官</h4>
                <textarea 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  placeholder="写一句温暖的寄语吧... (对方将异步收到)"
                  className="w-full h-32 bg-transparent resize-none outline-none text-gray-700 text-sm leading-relaxed placeholder-gray-400"
                />
              </div>

              <div className="flex gap-3 mt-4" onClick={(e) => e.stopPropagation()}>
                <Button variant="secondary" className="flex-1 flex items-center justify-center gap-1" onClick={handleLike}>
                  <Heart size={16} className="text-red-500" /> 贴邮票
                </Button>
                <Button variant="primary" className="flex-1 bg-bamboo-green hover:bg-green-600" onClick={handleSend}>
                  寄出
                </Button>
              </div>
            </div>
          </motion.div>
        </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
