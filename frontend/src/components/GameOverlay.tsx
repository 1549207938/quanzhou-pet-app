import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Fish, Moon, Sun, Sparkles } from 'lucide-react';
import { vibrate } from '../lib/haptic';
import coinIcon from '../assets/images/治愈金币 (用于打赏 余额).png';

interface Coin {
  id: number;
  x: number;
  delay: number;
}

interface GameOverlayProps {
  onFeed?: () => void;
  onToggleSleep?: () => void;
  isNightMode?: boolean;
  onBlindBoxClick?: () => void;
  activeBuff?: string;
}

export default function GameOverlay({ onFeed, onToggleSleep, isNightMode, onBlindBoxClick, activeBuff = "INTJ 高冷加成" }: GameOverlayProps) {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [showBlindBox, setShowBlindBox] = useState(false);
  const [mudLogs, setMudLogs] = useState<string[]>([
    "10:00 主子正在呼呼大睡...",
    "10:15 翻了个身，继续睡...",
  ]);
  const logContainerRef = useRef<HTMLDivElement>(null);
  
  // 记录拖拽罐头的位置
  const [isDraggingFood, setIsDraggingFood] = useState(false);

  // 模拟打赏爆金币动效
  const handleTip = () => {
    vibrate('heavy');
    
    // 产生 20 个金币雨
    const newCoins = Array.from({ length: 20 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * window.innerWidth,
      delay: Math.random() * 0.5,
    }));
    
    setCoins(newCoins);
    setShowBlindBox(true);

    // 追加一条 MUD 日志
    setMudLogs(prev => [...prev, `${new Date().toLocaleTimeString('zh-CN', { hour12: false }).slice(0,5)} 收到打赏！解锁了隐藏动作！`]);

    // 清理动效
    setTimeout(() => setCoins([]), 2000);
    setTimeout(() => setShowBlindBox(false), 3000);
  };

  // MUD 日志自动滚动到底部
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [mudLogs]);

  return (
    <div className="absolute inset-0 pointer-events-none z-30">
      {/* 左上角跨模块 Buff 指示器 (FR3) */}
      {activeBuff && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-4 left-4 glass-panel-dark px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-[0_0_15px_rgba(52,211,153,0.3)] border-bamboo-green/30"
        >
          <Sparkles size={14} className="text-bamboo-green drop-shadow-md animate-pulse" />
          <span className="text-xs font-bold text-white tracking-wider drop-shadow-sm">
            {activeBuff} <span className="text-bamboo-green">+10%</span>
          </span>
        </motion.div>
      )}

      {/* 顶部资产栏与状态控制 */}
      <div className="absolute top-4 right-4 flex items-center gap-3">
        <button 
          onClick={onToggleSleep}
          className="glass-panel-dark p-2 rounded-full cursor-pointer pointer-events-auto shadow-lg border-white/20 active:scale-95 transition-transform"
        >
          {isNightMode ? (
            <Sun size={18} className="text-yellow-300 drop-shadow-md" />
          ) : (
            <Moon size={18} className="text-blue-300 drop-shadow-md" />
          )}
        </button>

        <div className="glass-panel-dark px-3 py-1.5 flex items-center gap-1.5 pointer-events-auto">
          <img src={coinIcon} alt="金币" className="w-5 h-5 object-contain" />
          <span className="text-white font-bold text-sm drop-shadow-sm">2,500</span>
        </div>
      </div>

      {/* 悬浮盲盒入口 */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-16 right-4 glass-panel-dark p-2 rounded-full cursor-pointer pointer-events-auto shadow-lg border-white/20"
        onClick={() => {
          if (onBlindBoxClick) {
            onBlindBoxClick();
          } else {
            alert("盲盒商城开发中...");
          }
        }}
      >
        <Gift size={24} className="text-pink-300 drop-shadow-md" />
      </motion.div>

      {/* 金币雨动效层 */}
      <AnimatePresence>
        {coins.map(coin => (
          <motion.div
            key={coin.id}
            initial={{ y: -50, opacity: 1, rotate: 0 }}
            animate={{ y: window.innerHeight, opacity: 0, rotate: 360 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, delay: coin.delay, ease: "easeIn" }}
            className="absolute z-40"
            style={{ left: coin.x }}
          >
            <img src={coinIcon} alt="falling coin" className="w-8 h-8 object-contain drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* 爆开的盲盒惊喜 */}
      <AnimatePresence>
        {showBlindBox && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.2, 1], opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 text-6xl drop-shadow-2xl"
          >
            🎁✨
          </motion.div>
        )}
      </AnimatePresence>

      {/* 底部 MUD 日志面板 */}
      <div className="absolute bottom-0 left-4 right-4 h-32 pointer-events-none">
        
        {/* 拖拽喂食罐头 (从日志面板内部移出，单独作为绝对定位元素) */}
        <motion.div
          drag
          dragSnapToOrigin
          onDragStart={() => setIsDraggingFood(true)}
          onDragEnd={(_, info) => {
            setIsDraggingFood(false);
            if (info.point.y < window.innerHeight - 200 && onFeed) {
              onFeed();
              setMudLogs(prev => [...prev, `${new Date().toLocaleTimeString('zh-CN', { hour12: false }).slice(0,5)} 喂食了特制金枪鱼罐头~`]);
            }
          }}
          whileDrag={{ scale: 1.2, zIndex: 100 }}
          className={`absolute -top-6 left-0 w-14 h-14 bg-white/20 backdrop-blur-md rounded-full shadow-[0_0_15px_rgba(255,255,255,0.3)] flex items-center justify-center cursor-grab active:cursor-grabbing border ${isDraggingFood ? 'border-bamboo-green' : 'border-white/50'} z-30 pointer-events-auto`}
        >
          <Fish size={24} className="text-orange-400 drop-shadow-md" />
        </motion.div>

        {/* 真正的日志容器 */}
        <div className="absolute inset-0 glass-panel-dark flex flex-col overflow-hidden pointer-events-auto rounded-b-none border-b-0 pb-4">
          {/* 顶部渐变遮罩 (制造文字浮出效果) */}
          <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-black/40 to-transparent z-10 pointer-events-none rounded-t-2xl"></div>
          
          <div 
            ref={logContainerRef}
            className="flex-1 overflow-y-auto p-4 space-y-2 no-scrollbar pt-8 pr-16" // 增加右侧 padding 避免文字被打赏按钮遮挡
          >
            {mudLogs.map((log, i) => (
              <motion.p 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-white/90 font-medium tracking-wide drop-shadow-md"
              >
                {log}
              </motion.p>
            ))}
          </div>

          {/* 打赏按钮 (绝对定位于面板右下角) */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleTip}
            className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-[0_0_15px_rgba(250,204,21,0.5)] flex items-center justify-center border-2 border-white/50 z-20 cursor-pointer overflow-hidden"
          >
            <img src={coinIcon} alt="打赏" className="w-10 h-10 object-contain absolute" style={{ opacity: 0.2 }} />
            <span className="font-bold text-yellow-900 text-sm z-10">打赏</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
