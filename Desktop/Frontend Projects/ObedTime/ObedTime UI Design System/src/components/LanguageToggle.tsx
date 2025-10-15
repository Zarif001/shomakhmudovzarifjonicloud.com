import React from 'react';
import { useLanguage } from './LanguageContext';

export const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="inline-flex items-center bg-white rounded-[20px] p-1 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
      <button
        onClick={() => setLanguage('ru')}
        className={`px-4 py-1.5 rounded-[16px] transition-all ${
          language === 'ru'
            ? 'bg-[#F97316] text-white'
            : 'bg-transparent text-[#78350F]'
        }`}
      >
        🇷🇺 RU
      </button>
      <button
        onClick={() => setLanguage('uz')}
        className={`px-4 py-1.5 rounded-[16px] transition-all ${
          language === 'uz'
            ? 'bg-[#F97316] text-white'
            : 'bg-transparent text-[#78350F]'
        }`}
      >
        🇺🇿 UZ
      </button>
    </div>
  );
};
