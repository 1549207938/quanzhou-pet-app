import { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { vibrate } from '../lib/haptic';

export interface InteractivePetHandle {
  feedPet: () => void;
  toggleSleep: () => void;
}

interface InteractivePetProps {
  onMischiefTriggered?: () => void;
}

const InteractivePet = forwardRef<InteractivePetHandle, InteractivePetProps>(({ onMischiefTriggered }, ref) => {
  const [petEmotion, setPetEmotion] = useState<'normal' | 'happy' | 'eating' | 'sleepy' | 'angry'>('normal');
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const strokeCount = useRef(0);
  const heartIdCounter = useRef(0);
  const isSleeping = useRef(false); // 简单的睡眠状态标识

  // 暴露给父组件调用的方法
  useImperativeHandle(ref, () => ({
    feedPet: () => {
      if (isSleeping.current) {
        // 如果在睡觉，打扰它会生气
        setPetEmotion('angry');
        vibrate('error');
        setTimeout(() => setPetEmotion('sleepy'), 2000);
        return;
      }
      setPetEmotion('eating');
      vibrate('success');
      // 模拟 ASMR 咀嚼 3 秒
      setTimeout(() => {
        setPetEmotion('happy');
        setTimeout(() => setPetEmotion('normal'), 2000);
      }, 3000);
    },
    toggleSleep: () => {
      isSleeping.current = !isSleeping.current;
      setPetEmotion(isSleeping.current ? 'sleepy' : 'normal');
    }
  }));

  // 模拟随机闯祸事件 (每隔 30 秒有 30% 的概率触发)
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7 && onMischiefTriggered) {
        onMischiefTriggered();
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [onMischiefTriggered]);

  const handleTouchStart = () => {
    strokeCount.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (petEmotion === 'eating') return; 

    // 如果在睡觉，打扰它会生气
    if (isSleeping.current) {
      if (Math.random() > 0.95 && petEmotion !== 'angry') {
        setPetEmotion('angry');
        vibrate('error');
        setTimeout(() => setPetEmotion('sleepy'), 2000);
      }
      return;
    }

    // 简单的滑动计数防抖
    if (Math.random() > 0.8) {
      strokeCount.current += 1;
      
      // 触发 Haptic 细腻震动
      vibrate('light');

      // 滑动超过 3 次触发舒服的状态
      if (strokeCount.current > 3 && petEmotion !== 'happy') {
        setPetEmotion('happy');
        
        // 生成随机爱心
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
        
        const newHeart = {
          id: heartIdCounter.current++,
          x: clientX - 20 + (Math.random() * 40 - 20), // 在触摸点附近偏移
          y: clientY - 50,
        };
        
        setHearts(prev => [...prev, newHeart]);
        
        // 1秒后清除该爱心
        setTimeout(() => {
          setHearts(prev => prev.filter(h => h.id !== newHeart.id));
        }, 1000);
      }
    }
  };

  const handleTouchEnd = () => {
    strokeCount.current = 0;
    if (petEmotion === 'happy') {
      setTimeout(() => {
        setPetEmotion('normal');
      }, 1500);
    }
  };

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center z-20 touch-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseMove={(e) => {
        if (e.buttons === 1) handleTouchMove(e); // 仅在按住鼠标时生效
      }}
      onMouseUp={handleTouchEnd}
      onMouseLeave={handleTouchEnd}
      id="pet-interaction-zone"
    >
      {/* 宠物交互热区 (不显示实体图片) */}
      <motion.div
        animate={{ 
          scale: petEmotion === 'happy' ? [1, 1.05, 1] : petEmotion === 'eating' ? [1, 1.1, 1] : 1,
          y: petEmotion === 'happy' ? [0, -10, 0] : petEmotion === 'eating' ? [0, 2, 0] : petEmotion === 'sleepy' ? [0, 8, 0] : [0, 5, 0] // 呼吸浮动
        }}
        transition={{ 
          duration: petEmotion === 'happy' ? 0.5 : petEmotion === 'eating' ? 0.2 : petEmotion === 'sleepy' ? 4 : 3, 
          repeat: petEmotion === 'normal' || petEmotion === 'eating' || petEmotion === 'sleepy' ? Infinity : 0,
          repeatType: "reverse"
        }}
        className="relative w-64 h-64 flex flex-col items-center justify-center cursor-pointer"
      >
        {/* 宠物表情气泡 */}
        <AnimatePresence>
          {petEmotion === 'happy' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0, y: -10 }}
              className="absolute -top-6 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-md text-sm font-bold text-gray-800"
            >
              呼噜噜~ ✨
            </motion.div>
          )}
          {petEmotion === 'eating' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0, y: -10 }}
              className="absolute -top-6 bg-orange-100/90 backdrop-blur px-3 py-1 rounded-full shadow-md text-sm font-bold text-orange-600"
            >
              吧唧吧唧 🐟
            </motion.div>
          )}
          {petEmotion === 'sleepy' && (
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: -10, scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-10 right-4 text-2xl font-bold text-white drop-shadow-md pointer-events-none"
            >
              Zzz...
            </motion.div>
          )}
          {petEmotion === 'angry' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute -top-6 bg-red-100/90 backdrop-blur px-3 py-1 rounded-full shadow-md text-sm font-bold text-red-600"
            >
              别吵本喵睡觉！💢
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* 飘出的爱心 */}
      <AnimatePresence>
        {hearts.map(heart => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 1, y: 0, scale: 0.5 }}
            animate={{ opacity: 0, y: -100, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute text-pink-400 text-2xl z-30 pointer-events-none"
            style={{ left: heart.x, top: heart.y }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
});

export default InteractivePet;
