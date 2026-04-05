import { motion, useMotionValue, useTransform } from 'framer-motion';

interface PostcardProps {
  image: string;
  title: string;
}

export default function InteractivePostcard({ image, title }: PostcardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // 根据鼠标/触摸位置计算旋转角度 (范围 -15 到 15 度)
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        perspective: 1000,
      }}
      className="flex-shrink-0 w-40 h-56 mr-4 cursor-pointer"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="w-full h-full relative rounded-xl shadow-lg border border-white/20 bg-white"
      >
        {/* 卡片正面图 */}
        <div 
          className="absolute inset-0 bg-cover bg-center rounded-xl"
          style={{ backgroundImage: `url('${image}')`, transform: "translateZ(0px)" }}
        ></div>
        
        {/* 扫光特效层 (Glossy reflection) */}
        <motion.div
          style={{
            background: "linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.4) 25%, transparent 30%)",
            backgroundSize: "200% 200%",
            backgroundPosition: useTransform(x, [-100, 100], ["0% 0%", "100% 100%"]),
            transform: "translateZ(1px)",
          }}
          className="absolute inset-0 rounded-xl pointer-events-none"
        ></motion.div>

        {/* 底部文字 */}
        <div 
          className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent rounded-b-xl"
          style={{ transform: "translateZ(20px)" }} // 让文字看起来漂浮在卡片上
        >
          <p className="text-white text-xs font-bold text-center truncate">{title}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
