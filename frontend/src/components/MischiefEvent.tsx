import { motion } from 'framer-motion';
import { AlertOctagon } from 'lucide-react';
import { Button } from './ui/Button';
import { vibrate } from '../lib/haptic';

interface MischiefEventProps {
  onResolve: (action: 'forgive' | 'scold') => void;
}

export default function MischiefEvent({ onResolve }: MischiefEventProps) {
  const handleAction = (action: 'forgive' | 'scold') => {
    vibrate(action === 'forgive' ? 'success' : 'error');
    onResolve(action);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
    >
      <motion.div 
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="w-full max-w-sm bg-white rounded-[2rem] p-6 shadow-2xl flex flex-col items-center text-center relative overflow-hidden"
      >
        {/* 警告顶栏 */}
        <div className="absolute top-0 left-0 right-0 h-12 bg-red-500/10 flex items-center justify-center">
           <AlertOctagon size={20} className="text-red-500 mr-2" />
           <span className="text-red-600 font-bold text-sm">突发事件</span>
        </div>

        {/* 案发现场插画占位 */}
        <div className="w-32 h-32 bg-gray-100 rounded-full mt-10 mb-4 flex items-center justify-center text-4xl">
          💥🏺
        </div>

        <h3 className="text-xl font-heading font-bold text-gray-800 mb-2">案发现场！</h3>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          主子趁你不在家的时候，打碎了你最喜欢的虚拟花瓶... 它现在正躲在角落里瑟瑟发抖。
        </p>

        <div className="flex w-full gap-3">
          <Button 
            variant="secondary" 
            className="flex-1 border-gray-200 text-gray-600"
            onClick={() => handleAction('scold')}
          >
            轻轻教训
          </Button>
          <Button 
            variant="primary" 
            className="flex-1 bg-bamboo-green hover:bg-green-500"
            onClick={() => handleAction('forgive')}
          >
            原谅它吧
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
