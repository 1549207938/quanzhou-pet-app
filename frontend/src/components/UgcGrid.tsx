import { Play } from 'lucide-react';

import cover1 from '../assets/images/宠物视界 - 视频封面.png';
import cover2 from '../assets/images/宠物视界 - 视频封面2.png';
import cover3 from '../assets/images/宠物视界 - 视频封面3.png';
import cover4 from '../assets/images/宠物视界 - 视频封面4.png';

const UGC_ITEMS = [
  {
    id: 1,
    title: '修勾的霸总日记',
    type: 'video',
    cost: '💎 10',
    image: cover1,
    height: 'h-48'
  },
  {
    id: 2,
    title: '赛博朋克喵',
    type: 'image',
    cost: '免费',
    image: cover2,
    height: 'h-64'
  },
  {
    id: 3,
    title: '吉卜力大片',
    type: 'video',
    cost: '💎 10',
    image: cover3,
    height: 'h-56'
  },
  {
    id: 4,
    title: '埃及法老转世',
    type: 'image',
    cost: '免费',
    image: cover4,
    height: 'h-40'
  },
];

export default function UgcGrid() {
  return (
    <div className="w-full mt-6 pb-20 px-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-heading font-bold text-gray-800">戏精片场</h2>
        <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full cursor-pointer">更多 &gt;</span>
      </div>
      
      {/* 简单的双列瀑布流实现 */}
      <div className="columns-2 gap-3 space-y-3">
        {UGC_ITEMS.map((item) => (
          <div key={item.id} className="break-inside-avoid relative rounded-2xl overflow-hidden shadow-sm bg-gray-100">
            <img 
              src={item.image} 
              alt={item.title} 
              className={`w-full object-cover ${item.height}`}
            />
            
            {/* 角标 */}
            <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] text-white font-medium border border-white/20">
              {item.cost}
            </div>

            {/* 底部信息遮罩 */}
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex items-center gap-1.5">
                {item.type === 'video' && <Play size={12} className="text-white fill-white" />}
                <p className="text-white text-xs font-medium truncate">{item.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
