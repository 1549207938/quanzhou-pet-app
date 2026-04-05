import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone, Sparkles } from 'lucide-react';
import { Button } from './ui/Button';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  title?: string;
  subtitle?: string;
}

export default function AuthModal({ 
  isOpen, 
  onClose,
  onSuccess,
  title = "解锁更多奇妙体验",
  subtitle = "注册登录后，你的主子数据将永久保存，还能与其他铲屎官互动哦！"
}: AuthModalProps) {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [isCodeSent, setIsCodeSent] = useState(false);

  const handleSendCode = () => {
    if (phone.length !== 11) {
      alert("请输入正确的手机号");
      return;
    }
    setIsCodeSent(true);
    alert("验证码已发送 (模拟: 1234)");
  };

  const handleLogin = () => {
    if (code !== '1234') {
      alert("验证码错误");
      return;
    }
    alert("登录成功！");
    if (onSuccess) {
      onSuccess();
    } else {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-sm bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-white/50 p-6"
          >
            <button 
              onClick={onClose} 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
            >
              <X size={24} />
            </button>

            <div className="text-center mt-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-bamboo-green to-blue-400 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-bamboo-green/20">
                <Sparkles className="text-white w-8 h-8" />
              </div>
              <h2 className="text-2xl font-heading font-bold text-gray-800 mb-2">{title}</h2>
              <p className="text-sm text-gray-500 px-4">{subtitle}</p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="tel"
                  maxLength={11}
                  placeholder="请输入手机号"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  className="w-full h-12 pl-10 pr-4 bg-gray-100/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-bamboo-green/50 focus:border-transparent transition-all"
                />
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  maxLength={4}
                  placeholder="验证码"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  className="flex-1 w-0 h-12 px-4 bg-gray-100/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-bamboo-green/50 focus:border-transparent transition-all"
                />
                <Button 
                  variant="secondary" 
                  className="whitespace-nowrap px-4 text-sm shrink-0"
                  onClick={handleSendCode}
                  disabled={isCodeSent}
                >
                  {isCodeSent ? '重新发送(59s)' : '获取验证码'}
                </Button>
              </div>

              <Button 
                variant="primary" 
                className="w-full h-12 mt-6 text-lg"
                onClick={handleLogin}
              >
                一键登录 / 注册
              </Button>
            </div>
            
            <div className="mt-6 text-center">
              <p className="text-xs text-gray-400">
                登录即代表同意 <a href="#" className="text-bamboo-green hover:underline">用户协议</a> 和 <a href="#" className="text-bamboo-green hover:underline">隐私政策</a>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
