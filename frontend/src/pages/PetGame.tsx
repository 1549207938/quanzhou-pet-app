import { useState, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import InteractivePet, { InteractivePetHandle } from '../components/InteractivePet';
import GameOverlay from '../components/GameOverlay';
import MischiefEvent from '../components/MischiefEvent';
import AuthModal from '../components/AuthModal';
import bgImage from '../assets/images/羁绊屋背景 (全屏场景，中心留白放宠物).png';

export default function PetGame() {
  const [showMischief, setShowMischief] = useState(false);
  const [isNightMode, setIsNightMode] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const petRef = useRef<InteractivePetHandle>(null);

  const handleMischiefTriggered = () => {
    setShowMischief(true);
  };

  const handleResolveMischief = (_action: 'forgive' | 'scold') => {
    setShowMischief(false);
  };

  const handleFeed = () => {
    petRef.current?.feedPet();
  };

  const handleToggleSleep = () => {
    setIsNightMode(prev => !prev);
    petRef.current?.toggleSleep();
  };

  const handleBlindBoxClick = () => {
    // FR5: 抽盲盒时如果未登录，弹出拦截
    setShowAuthModal(true);
  };

  return (
    <div className="h-full relative flex flex-col items-center justify-center bg-gray-900 overflow-hidden touch-none transition-colors duration-1000">
      {/* 沉浸式吉卜力背景 */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{ 
          backgroundImage: `url('${bgImage}')`,
          filter: isNightMode ? 'brightness(0.4) contrast(1.2)' : 'brightness(1)',
          opacity: isNightMode ? 0.8 : 1
        }}
      ></div>

      {/* 宠物交互层 */}
      <InteractivePet ref={petRef} onMischiefTriggered={handleMischiefTriggered} />

      {/* 游戏 UI 悬浮层 (包含打赏、MUD、资产) */}
      <GameOverlay 
        onFeed={handleFeed} 
        onToggleSleep={handleToggleSleep} 
        isNightMode={isNightMode}
        onBlindBoxClick={handleBlindBoxClick}
        activeBuff="活泼" // 从测试模块传过来的标签 (模拟)
      />

      {/* 突发“作死闯祸”事件拦截层 */}
      <AnimatePresence>
        {showMischief && (
          <MischiefEvent onResolve={handleResolveMischief} />
        )}
      </AnimatePresence>

      {/* 登录/注册拦截弹窗 (FR5) */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        title="登录开启盲盒"
        subtitle="抽盲盒前需要记录你的主子信息哦~"
      />
    </div>
  );
}
