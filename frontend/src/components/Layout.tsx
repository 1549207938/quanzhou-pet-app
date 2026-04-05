import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, Gamepad2, Video, User } from 'lucide-react';

export default function Layout() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '测试', icon: Home },
    { path: '/game', label: '游戏', icon: Gamepad2 },
    { path: '/vision', label: '视界', icon: Video },
    { path: '/profile', label: '我的', icon: User },
  ];

  return (
    <div className="w-full h-screen max-w-md mx-auto bg-white flex flex-col overflow-hidden relative shadow-2xl">
      {/* 顶部内容区域 */}
      <div className="flex-1 overflow-hidden relative">
        <Outlet />
      </div>

      {/* 底部导航栏 */}
      <div className="h-16 glass-panel rounded-none rounded-t-2xl flex items-center justify-around px-2 shadow-[0_-4px_24px_rgba(0,0,0,0.05)] z-50">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center w-16 h-full transition-colors duration-200 ease-out ${
                isActive ? 'text-bamboo-green' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Icon size={24} className={isActive ? 'fill-bamboo-green/20' : ''} />
              <span className="text-[10px] mt-1 font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
