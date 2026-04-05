import { useState } from 'react';
import TestCarousel from '../components/TestCarousel';
import UgcGrid from '../components/UgcGrid';
import FloatingToast from '../components/FloatingToast';
import AsyncPostcardModal from '../components/AsyncPostcardModal';
import TestResultModal from '../components/TestResultModal';
import AuthModal from '../components/AuthModal';
import crystalIcon from '../assets/images/算力水晶 (用于高价值消耗).png';
import coinIcon from '../assets/images/治愈金币 (用于打赏 余额).png';
import { Mailbox } from 'lucide-react';

export default function MagicStation() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPostcards, setShowPostcards] = useState(false);
  const [showTestResult, setShowTestResult] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // 模拟触发生成逻辑
  const handleSimulateGenerate = () => {
    if (isGenerating) return;
    
    // FR5: 免注册拦截 - 如果没登录，需要弹出登录
    // 这里简单模拟：假设用户未登录，先弹出 AuthModal
    // 为了演示，我们每次点击都弹出
    setShowTestResult(false);
    setShowAuthModal(true);
  };

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    setIsGenerating(true);
    // 模拟 5 秒后生成完成
    setTimeout(() => {
      setIsGenerating(false);
      alert("🎉 视频大片生成完成！");
    }, 5000);
  };

  const handleTestComplete = () => {
    // 显示测试结果海报
    setShowTestResult(true);
  };

  return (
    <div className="h-full bg-[#f8fafc] overflow-y-auto no-scrollbar relative">
      {/* 顶部 Header 区 */}
      <div className="sticky top-0 z-40 bg-[#f8fafc]/80 backdrop-blur-md px-4 py-3 flex justify-between items-center border-b border-gray-200/50">
        <div>
          <h1 className="text-xl font-heading font-bold text-gray-800">全奏宠物</h1>
          <p className="text-[10px] text-gray-500">早安，铲屎官</p>
        </div>
        
        {/* 资产胶囊与社交入口 */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowPostcards(true)}
            className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center border border-gray-100 active:scale-95 relative cursor-pointer"
          >
            <Mailbox size={16} className="text-gray-600" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          <div className="glass-panel bg-white/50 px-3 py-1.5 flex items-center gap-3">
            <div className="flex items-center gap-1">
              <img src={crystalIcon} alt="水晶" className="w-4 h-4 object-contain" />
              <span className="text-xs font-bold text-magic-crystal drop-shadow-sm">120</span>
            </div>
            <div className="w-px h-3 bg-gray-300"></div>
            <div className="flex items-center gap-1">
              <img src={coinIcon} alt="金币" className="w-4 h-4 object-contain" />
              <span className="text-xs font-bold text-healing-coin drop-shadow-sm">45</span>
            </div>
          </div>
        </div>
      </div>

      {/* 核心测试卡片轮播区 */}
      <div>
        <TestCarousel onTestComplete={handleTestComplete} />
      </div>

      {/* 瀑布流展示区 */}
      <UgcGrid />

      {/* 模拟生成排队状态的浮浮窗 */}
      <FloatingToast 
        isVisible={isGenerating} 
        message="导演排戏中 🎬" 
        onClick={() => alert('跳转至后台任务列表或视界杀时间')}
      />

      {/* 异步明信片社交弹窗 */}
      <AsyncPostcardModal 
        isOpen={showPostcards} 
        onClose={() => setShowPostcards(false)} 
      />

      {/* 测试结果海报弹窗 (FR1) */}
      <TestResultModal
        isOpen={showTestResult}
        onClose={() => setShowTestResult(false)}
        onGenerateVideo={handleSimulateGenerate}
      />

      {/* 登录/注册拦截弹窗 (FR5) */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
        title="消耗算力需先登录"
        subtitle="登录即可解锁 🎬 视频大片生成，每天还能领免费算力！"
      />
    </div>
  );
}
