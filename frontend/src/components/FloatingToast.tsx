import { motion, AnimatePresence } from 'framer-motion';
import { Film, Sparkles } from 'lucide-react';

interface FloatingToastProps {
  isVisible: boolean;
  message?: string;
  onClick?: () => void;
}

export default function FloatingToast({ 
  isVisible, 
  message = "导演排戏中 🎬", 
  onClick 
}: FloatingToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="fixed bottom-24 right-4 z-50"
        >
          <button 
            onClick={onClick}
            className="glass-panel flex items-center gap-3 px-4 py-3 bg-white/40 shadow-xl border-white/50 cursor-pointer active:scale-95 transition-transform"
          >
            {/* 胶片转圈的伪动效 */}
            <div className="relative w-8 h-8 rounded-full border-2 border-bamboo-green border-dashed animate-[spin_3s_linear_infinite] flex items-center justify-center">
              <Film size={14} className="text-bamboo-green absolute" />
            </div>
            
            <div className="flex flex-col items-start">
              <span className="text-sm font-bold text-gray-800">{message}</span>
              <span className="text-[10px] text-gray-500 flex items-center gap-1">
                <Sparkles size={10} className="text-yellow-500" />
                生成可能需要排队
              </span>
            </div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
