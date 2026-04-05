import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share2, Plus, Sparkles } from 'lucide-react';
import AuthModal from '../components/AuthModal';
import videoSrc from '../assets/images/Cat_Animation_Video_Generation.mp4';
import cover1 from '../assets/images/宠物视界 - 视频封面.png';
import cover2 from '../assets/images/宠物视界 - 视频封面2.png';
import cover3 from '../assets/images/宠物视界 - 视频封面3.png';
import avatar1 from '../assets/images/抠图后的猫猫.png';
import avatar2 from '../assets/images/吉卜力风格治愈房间背景图生成 (15).png';
import avatar3 from '../assets/images/吉卜力风格治愈房间背景图生成 (18).png';

interface VideoItem {
  id: string;
  author: string;
  avatar: string;
  title: string;
  tags: string[];
  likes: string;
  comments: string;
  shares: string;
  videoUrl: string;
  coverUrl: string;
}

const DUMMY_VIDEOS: VideoItem[] = [
  {
    id: 'v1',
    author: '@赛博橘猫',
    avatar: avatar1,
    title: '震惊！这只猫竟然会喷火🔥',
    tags: ['#赛博朋克', '#特效大片', '#ENTJ'],
    likes: '12w',
    comments: '4,521',
    shares: '8,932',
    videoUrl: videoSrc,
    coverUrl: cover1,
  },
  {
    id: 'v2',
    author: '@云养哈士奇',
    avatar: avatar2,
    title: '拆家小能手的日常记录',
    tags: ['#哈士奇', '#搞笑', '#日常'],
    likes: '8.5w',
    comments: '2,100',
    shares: '3,400',
    videoUrl: '', // 留空，使用封面图占位
    coverUrl: cover2,
  },
  {
    id: 'v3',
    author: '@魔法学院新生',
    avatar: avatar3,
    title: '第一天上魔法课，主子也来凑热闹',
    tags: ['#魔法', '#治愈', '#吉卜力风'],
    likes: '5.2w',
    comments: '1,820',
    shares: '2,045',
    videoUrl: '',
    coverUrl: cover3,
  }
];

export default function PetVision() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // 模拟全屏上下滑动
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, clientHeight } = e.currentTarget;
    const newIndex = Math.round(scrollTop / clientHeight);
    if (newIndex !== currentIndex) {
      setCurrentIndex(newIndex);
    }
  };

  const handleGenerateClick = () => {
    // FR5: 免注册拦截 - 如果没登录，需要弹出登录
    setShowAuthModal(true);
  };

  return (
    <div 
      className="h-full w-full bg-black text-white overflow-y-scroll snap-y snap-mandatory no-scrollbar relative"
      onScroll={handleScroll}
    >
      {/* 顶部 Tab */}
      <div className="fixed top-0 w-full z-50 flex justify-center items-center h-14 px-4 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
        <div className="flex gap-6 font-bold text-lg drop-shadow-md pointer-events-auto">
          <span className="text-white/60 cursor-pointer">同城</span>
          <span className="text-white relative cursor-pointer">
            推荐
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-1 bg-white rounded-full"></span>
          </span>
        </div>
      </div>

      {DUMMY_VIDEOS.map((video, index) => (
        <div key={video.id} className="w-full h-full snap-start relative bg-black flex items-center justify-center">
          
          {/* 视频/图片背景层 */}
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            {/* 静态高斯模糊兜底 (性能优化设计) */}
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-40 scale-110 blur-xl"
              style={{ backgroundImage: `url('${video.coverUrl}')` }}
            ></div>
            
            {video.videoUrl ? (
              <video 
                src={video.videoUrl}
                className="absolute inset-0 w-full h-full object-contain"
                autoPlay={index === currentIndex}
                loop
                muted
                playsInline
                poster={video.coverUrl}
              />
            ) : (
              <img 
                src={video.coverUrl} 
                alt="cover" 
                className="absolute inset-0 w-full h-full object-contain"
              />
            )}
          </div>

          {/* 底部渐变遮罩以保证文字可见性 */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none"></div>

          {/* 右侧互动区 */}
          <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6 z-20">
            <div className="relative">
              <img src={video.avatar} alt="avatar" className="w-12 h-12 rounded-full border-2 border-white object-cover bg-white" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center cursor-pointer">
                <Plus size={14} className="text-white" />
              </div>
            </div>

            <button className="flex flex-col items-center gap-1 active:scale-90 transition-transform cursor-pointer">
              <Heart size={32} className="text-white drop-shadow-md" />
              <span className="text-xs font-bold drop-shadow-md">{video.likes}</span>
            </button>

            <button className="flex flex-col items-center gap-1 active:scale-90 transition-transform cursor-pointer">
              <MessageCircle size={32} className="text-white drop-shadow-md" />
              <span className="text-xs font-bold drop-shadow-md">{video.comments}</span>
            </button>

            <button className="flex flex-col items-center gap-1 active:scale-90 transition-transform cursor-pointer">
              <Share2 size={32} className="text-white drop-shadow-md" />
              <span className="text-xs font-bold drop-shadow-md">{video.shares}</span>
            </button>
            
            <div className="w-12 h-12 rounded-full bg-gray-800 border-8 border-gray-900 animate-[spin_4s_linear_infinite] flex items-center justify-center overflow-hidden shadow-lg">
               <img src={video.avatar} alt="disk" className="w-full h-full object-cover opacity-80" />
            </div>
          </div>

          {/* 左下角内容与转化区 */}
          <div className="absolute left-4 bottom-20 right-20 z-20 flex flex-col gap-3">
            <div className="drop-shadow-md">
              <h3 className="font-bold text-lg mb-1">{video.author}</h3>
              <p className="text-sm text-white/90 leading-snug">{video.title}</p>
              <p className="text-sm font-bold mt-1 text-bamboo-green drop-shadow-md">
                {video.tags.join(' ')}
              </p>
            </div>

            {/* 核心转化：一键拍同款 */}
            <motion.button 
              whileTap={{ scale: 0.95 }}
              animate={{ boxShadow: ['0 0 0 rgba(171,71,188,0)', '0 0 20px rgba(171,71,188,0.5)', '0 0 0 rgba(171,71,188,0)'] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="glass-panel-dark self-start flex items-center gap-2 px-4 py-2 mt-2 cursor-pointer border border-white/40"
              onClick={handleGenerateClick}
            >
              <Sparkles size={18} className="text-magic-crystal" />
              <span className="text-sm font-bold tracking-wide">一键拍同款</span>
              <div className="flex items-center bg-black/40 px-2 py-0.5 rounded-full ml-1">
                <span className="text-[10px] text-magic-crystal font-bold">💎 10</span>
              </div>
            </motion.button>
          </div>

        </div>
      ))}

      {/* 登录/注册拦截弹窗 (FR5) */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        title="消耗算力需先登录"
        subtitle="登录即可解锁 🎬 一键拍同款，每天还能领免费算力！"
      />
    </div>
  );
}
