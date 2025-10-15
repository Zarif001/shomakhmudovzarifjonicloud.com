import React, { useState } from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';
import { LogIn, Eye, EyeOff } from 'lucide-react';

interface AdminLoginScreenProps {
  onLogin: (username: string, password: string) => void;
  onBackToApp: () => void;
}

export const AdminLoginScreen: React.FC<AdminLoginScreenProps> = ({ onLogin, onBackToApp }) => {
  const { t } = useLanguage();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password) {
      setError('Заполните все поля');
      return;
    }

    // Здесь будет проверка логина/пароля
    onLogin(username, password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFD580] flex flex-col">
      <div className="absolute top-6 right-6">
        <LanguageToggle />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Logo size="lg" />
            <h2 className="mt-6 text-[#2D1B00]">Вход в админ панель</h2>
            <p className="mt-2 text-[#78350F]">Введите свои учетные данные</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-8">
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-[12px] text-red-700 text-sm">
                {error}
              </div>
            )}

            <div className="space-y-4 mb-6">
              <div>
                <label className="block mb-2 text-[#78350F]">Логин</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError('');
                  }}
                  placeholder="Введите логин"
                  className="w-full px-4 py-3 bg-[#FFF8E1] border border-[rgba(245,158,11,0.2)] rounded-[16px] text-[#2D1B00] placeholder-[#78350F]/50 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                />
              </div>

              <div>
                <label className="block mb-2 text-[#78350F]">Пароль</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    placeholder="Введите пароль"
                    className="w-full px-4 py-3 bg-[#FFF8E1] border border-[rgba(245,158,11,0.2)] rounded-[16px] text-[#2D1B00] placeholder-[#78350F]/50 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78350F] hover:text-[#F97316]"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#F97316] text-white py-4 rounded-[20px] shadow-[0_4px_12px_rgba(249,115,22,0.3)] active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              Войти
            </button>

            <button
              type="button"
              onClick={onBackToApp}
              className="w-full mt-3 text-[#78350F] py-3 hover:text-[#F97316] transition-colors"
            >
              ← Вернуться в приложение
            </button>
          </form>

          {/* Demo credentials info */}
          <div className="mt-6 bg-white/50 rounded-[16px] p-4 text-sm text-[#78350F]">
            <p className="mb-2">🔑 Демо учетные данные:</p>
            <p className="font-mono text-xs">
              SuperAdmin: <span className="text-[#F97316]">admin / admin123</span>
            </p>
            <p className="font-mono text-xs mt-1">
              Столовая НУУз №1: <span className="text-[#F97316]">nuuz1 / canteen123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
