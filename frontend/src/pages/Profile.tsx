import { Settings, ChevronRight, Syringe, Scissors, PlusCircle } from 'lucide-react';
import InteractivePostcard from '../components/InteractivePostcard';

import avatar from '../assets/images/抠图后的猫猫.png';
import crystalIcon from '../assets/images/算力水晶 (用于高价值消耗).png';
import coinIcon from '../assets/images/治愈金币 (用于打赏 余额).png';

import card1 from '../assets/images/吉卜力风格治愈房间背景图生成 (11).png';
import card2 from '../assets/images/吉卜力风格治愈房间背景图生成 (12).png';
import card3 from '../assets/images/吉卜力风格治愈房间背景图生成 (13).png';
import emptyStateImg from '../assets/images/空状态：小金库为空 (安抚情绪).png';

const CARDS = [
  { id: 1, title: "傲娇总裁猫", image: card1 },
  { id: 2, title: "来自阿黄的问候", image: card2 },
  { id: 3, title: "前世法老", image: card3 },
];

export default function Profile() {
  return (
    <div className="h-full bg-[#f8fafc] overflow-y-auto no-scrollbar relative pb-20">
      
      {/* 顶部个人信息 */}
      <div className="bg-white px-6 pt-10 pb-6 rounded-b-[2rem] shadow-sm relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="flex gap-4 items-center">
            <img 
              src={avatar} 
              alt="Avatar" 
              className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md bg-orange-50"
            />
            <div>
              <h1 className="text-xl font-bold text-gray-800">铲屎官_8902</h1>
              <p className="text-xs text-gray-500 mt-1">云养猫进度：Lv.5</p>
            </div>
          </div>
          <button className="p-2 bg-gray-100 rounded-full text-gray-600 active:scale-95 cursor-pointer">
            <Settings size={20} />
          </button>
        </div>

        {/* 双代币资产面板 */}
        <div className="flex gap-3">
          <div className="flex-1 bg-gradient-to-br from-purple-50 to-purple-100/50 p-4 rounded-2xl border border-purple-100 flex flex-col items-center relative overflow-hidden">
            <div className="absolute -right-4 -top-4 opacity-30 pointer-events-none">
              <img src={crystalIcon} className="w-24 h-24 object-contain" alt="crystal bg" />
            </div>
            <span className="text-gray-500 text-xs font-bold mb-1 z-10">算力水晶</span>
            <div className="flex items-baseline gap-1 z-10">
              <span className="text-2xl font-black text-magic-crystal">120</span>
            </div>
            <button className="mt-3 px-6 py-1.5 bg-magic-crystal text-white text-xs font-bold rounded-full shadow-md active:scale-95 z-10 cursor-pointer">
              充值
            </button>
          </div>

          <div className="flex-1 bg-gradient-to-br from-yellow-50 to-yellow-100/50 p-4 rounded-2xl border border-yellow-100 flex flex-col items-center relative overflow-hidden">
            <div className="absolute -right-4 -top-4 opacity-30 pointer-events-none">
              <img src={coinIcon} className="w-24 h-24 object-contain" alt="coin bg" />
            </div>
            <span className="text-gray-500 text-xs font-bold mb-1 z-10">治愈金币</span>
            <div className="flex items-baseline gap-1 z-10">
              <span className="text-2xl font-black text-healing-coin">2,500</span>
            </div>
            <button className="mt-3 px-6 py-1.5 bg-white text-healing-coin border border-yellow-200 text-xs font-bold rounded-full shadow-sm active:scale-95 z-10 cursor-pointer">
              明细
            </button>
          </div>
        </div>
      </div>

      {/* 3D 图鉴与成就墙 */}
      <div className="mt-6 px-6">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h2 className="text-lg font-heading font-bold text-gray-800">成就图鉴墙</h2>
            <p className="text-[10px] text-gray-400">长按滑动卡片体验 3D 扫光</p>
          </div>
          <span className="text-xs text-gray-400 flex items-center cursor-pointer">全部 <ChevronRight size={12}/></span>
        </div>
        
        {/* 横向滑动容器 */}
        <div className="flex overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
          {CARDS.map(card => (
            <InteractivePostcard key={card.id} image={card.image} title={card.title} />
          ))}
        </div>
      </div>

      {/* 补充一个利用到空状态插画的入口：小金库 */}
      <div className="mt-2 px-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between mb-4 relative overflow-hidden cursor-pointer active:scale-95 transition-transform">
          <div className="z-10">
            <h3 className="font-bold text-gray-800 text-sm">还没有盲盒道具哦</h3>
            <p className="text-xs text-gray-400 mt-1 text-bamboo-green">去羁绊屋打赏获取吧 &gt;</p>
          </div>
          <img src={emptyStateImg} alt="empty" className="w-20 h-20 object-contain absolute right-0 -bottom-2 opacity-80" />
        </div>
      </div>

      {/* 宠物健康档案 (轻量级) */}
      <div className="px-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-heading font-bold text-gray-800">健康小本本</h2>
          <button className="text-bamboo-green flex items-center gap-1 text-sm font-bold cursor-pointer">
            <PlusCircle size={16} /> 记录
          </button>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
              <Syringe size={20} />
            </div>
            <div>
              <p className="font-bold text-gray-800 text-sm">狂犬疫苗</p>
              <p className="text-xs text-gray-400">下次接种: 2024-12-01</p>
            </div>
          </div>
          <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded-md">将过期</span>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-50 text-bamboo-green flex items-center justify-center">
              <Scissors size={20} />
            </div>
            <div>
              <p className="font-bold text-gray-800 text-sm">体内驱虫</p>
              <p className="text-xs text-gray-400">下次驱虫: 2025-01-15</p>
            </div>
          </div>
          <span className="text-xs font-bold text-bamboo-green bg-green-50 px-2 py-1 rounded-md">正常</span>
        </div>

        <p className="text-[10px] text-gray-400 text-center mt-6">
          * 仅作个人记录参考，不构成兽医诊断建议
        </p>
      </div>

    </div>
  );
}
