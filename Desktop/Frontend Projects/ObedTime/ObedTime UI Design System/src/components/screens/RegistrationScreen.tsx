import React, { useState } from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';
import { User } from 'lucide-react';

interface RegistrationScreenProps {
  onRegister: (data: { name: string; phone: string; role: string }) => void;
}

export const RegistrationScreen: React.FC<RegistrationScreenProps> = ({ onRegister }) => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<'student' | 'teacher'>('student');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRegister({ name, phone, role });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFD580] flex flex-col">
      <div className="absolute top-6 right-6">
        <LanguageToggle />
      </div>

      <div className="flex-1 flex flex-col px-6 pt-20 pb-10">
        <div className="text-center mb-8">
          <Logo size="md" />
        </div>

        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 mb-6">
          <h2 className="mb-6 text-[#2D1B00]">{t('registration')}</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-2 text-[#78350F]">{t('fullName')}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-[#FFF8E1] border border-[rgba(245,158,11,0.2)] rounded-[16px] text-[#2D1B00] placeholder:text-[#78350F]/50 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                placeholder="Иван Иванов"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-[#78350F]">{t('phoneNumber')}</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 bg-[#FFF8E1] border border-[rgba(245,158,11,0.2)] rounded-[16px] text-[#2D1B00] placeholder:text-[#78350F]/50 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                placeholder="+998 90 123 45 67"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-[#78350F]">{t('role')}</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`py-3 px-4 rounded-[16px] transition-all flex items-center justify-center gap-2 ${
                    role === 'student'
                      ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                      : 'bg-[#FFF8E1] text-[#78350F] border border-[rgba(245,158,11,0.2)]'
                  }`}
                >
                  <User className="w-4 h-4" />
                  {t('student')}
                </button>
                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`py-3 px-4 rounded-[16px] transition-all flex items-center justify-center gap-2 ${
                    role === 'teacher'
                      ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                      : 'bg-[#FFF8E1] text-[#78350F] border border-[rgba(245,158,11,0.2)]'
                  }`}
                >
                  <User className="w-4 h-4" />
                  {t('teacher')}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#F97316] text-white py-4 rounded-[20px] shadow-[0_4px_12px_rgba(249,115,22,0.3)] active:scale-95 transition-transform mt-6 flex items-center justify-center"
            >
              {t('register')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
