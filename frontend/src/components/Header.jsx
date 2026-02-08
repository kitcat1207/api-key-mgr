import { LogOut, User } from 'lucide-react';

function Header({ onLogout }) {
  return (
    <header className="sticky top-0 z-40">
      {/* 毛玻璃背景 */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-xl border-b border-[#E5E9E7]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-[#16A085] tracking-tight">
                数豆科技
              </span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-[#1A3A2B] tracking-tight">
                API Key Manager
              </h1>
            </div>
          </div>

          {/* 右侧操作区 */}
          <div className="flex items-center gap-3">
            {/* 用户标识 */}
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F6F3] border border-[#16A085]/20">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#16A085] to-[#1ABC9C] flex items-center justify-center">
                <User className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-medium text-[#5D6D7E]">admin</span>
            </div>

            {/* 退出按钮 */}
            <button
              onClick={onLogout}
              className="btn-icon"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
