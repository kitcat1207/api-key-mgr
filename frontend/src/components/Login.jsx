import { useState } from 'react';
import { api } from '../api';
import { KeyRound, Eye, EyeOff, Lock } from 'lucide-react';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.login(username, password);
      localStorage.setItem('token', response.access_token);
      onLogin();
    } catch (err) {
      setError('Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* 背景装饰 - 使用深青绿色调 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-[#16A085]/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-tl from-[#1ABC9C]/10 to-transparent rounded-full blur-3xl" />
      </div>

      {/* 登录卡片 */}
      <div className="card w-full max-w-md p-8 md:p-10 animate-scale-in relative z-10">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <h1 className="text-3xl font-bold text-[#16A085] tracking-tight">
            数豆科技
          </h1>
        </div>

        {/* 标题 */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#1A3A2B] mb-2 tracking-tight">
            API Key Manager
          </h1>
          <p className="text-[#7A858C] text-sm">
            Secure management for your API credentials
          </p>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3 animate-fade-in">
            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
              <Lock className="w-4 h-4 text-red-500" />
            </div>
            <p className="text-red-600 text-sm font-medium">{error}</p>
          </div>
        )}

        {/* 表单 */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* 用户名 */}
          <div>
            <label className="label flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#7A858C]" />
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input"
              placeholder="Enter your username"
              required
            />
          </div>

          {/* 密码 */}
          <div>
            <label className="label flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#7A858C]" />
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input pr-12"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg text-[#7A858C] hover:text-[#2E4D3A] hover:bg-[#F5F7F6] transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* 登录按钮 */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full mt-6"
          >
            {loading ? (
              <>
                <div className="spinner" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* 默认凭证提示 */}
        <div className="mt-8 pt-6 border-t border-[#E5E9E7]">
          <div className="flex items-center justify-center gap-2 text-xs text-[#7A858C]">
            <div className="w-5 h-5 rounded-full bg-[#F5F7F6] flex items-center justify-center">
              <span className="text-[10px]">ⓘ</span>
            </div>
            <span>Default: admin / admin@123</span>
          </div>
        </div>
      </div>

      {/* 底部版权 */}
      <div className="fixed bottom-4 left-0 right-0 text-center text-xs text-[#7A858C]">
        API Key Manager &copy; 2026
      </div>
    </div>
  );
}

export default Login;
