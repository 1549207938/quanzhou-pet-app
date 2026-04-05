import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import { Button } from './ui/Button';
import { Sparkles } from 'lucide-react';

import img1 from '../assets/images/吉卜力风格治愈房间背景图生成 (10).png';
import img2 from '../assets/images/Gemini_Generated_Image_nj0ar6nj0ar6nj0a.png';
import img3 from '../assets/images/橘猫循环动画生成.png';

const TEST_CARDS = [
  {
    id: 1,
    tag: '#宠物MBTI',
    title: '测测主子的 16 型人格',
    desc: '你的猫是傲娇总裁还是社恐宅男？',
    image: img1,
    color: 'from-blue-400/80 to-purple-500/80',
  },
  {
    id: 2,
    tag: '#前世大揭秘',
    title: '主子前世身份大公开',
    desc: '大清御前带刀侍卫还是古埃及法老？',
    image: img2,
    color: 'from-orange-400/80 to-red-500/80',
  },
  {
    id: 3,
    tag: '#戏精翻译机',
    title: 'AI 拟人化吐槽',
    desc: '听听它对你有什么不满！',
    image: img3,
    color: 'from-green-400/80 to-teal-500/80',
  },
];

export default function TestCarousel({ onTestComplete }: { onTestComplete?: () => void }) {
  return (
    <div className="w-full py-4 overflow-hidden">
      <Swiper
        effect={'cards'}
        grabCursor={true}
        modules={[EffectCards]}
        className="w-[280px] h-[360px]"
      >
        {TEST_CARDS.map((card) => (
          <SwiperSlide key={card.id} className="rounded-2xl overflow-hidden shadow-xl bg-white">
            <div className="relative w-full h-full">
              {/* 背景图 */}
              <img 
                src={card.image} 
                alt={card.title} 
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* 渐变遮罩以保证文字对比度 */}
              <div className={`absolute inset-0 bg-gradient-to-t ${card.color} opacity-90`}></div>
              
              {/* 内容区 */}
              <div className="absolute inset-0 p-5 flex flex-col justify-between pointer-events-none">
                <div>
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-bold mb-3 border border-white/30 shadow-sm">
                    {card.tag}
                  </span>
                  <h3 className="text-2xl font-heading font-bold text-white text-glow mb-2 leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-white/90 text-sm font-medium">{card.desc}</p>
                </div>
                
                <div className="pointer-events-auto">
                  <Button 
                    variant="glass" 
                    className="w-full flex items-center justify-center gap-2 py-3 mt-auto bg-white/30 hover:bg-white/40 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onTestComplete) {
                        onTestComplete();
                      } else {
                        alert(`开始测试: ${card.title}`);
                      }
                    }}
                  >
                    <Sparkles size={18} className="text-yellow-300" />
                    <span className="text-white font-bold tracking-wide">立即生成</span>
                  </Button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
