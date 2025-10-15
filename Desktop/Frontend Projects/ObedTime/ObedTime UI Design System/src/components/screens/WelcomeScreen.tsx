import React from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';

interface WelcomeScreenProps {
  onGetStarted: () => void;
  onDemoMode: () => void;
  onAdminLogin?: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted, onDemoMode, onAdminLogin }) => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFD580] flex flex-col">
      <div className="absolute top-6 right-6">
        <LanguageToggle />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="text-center mb-12">
          <Logo size="lg" />
          <p className="mt-4 text-[#78350F] max-w-sm mx-auto">
            {t('welcomeSubtitle')}
          </p>
        </div>

        <div className="w-full max-w-sm space-y-4">
          <button
            onClick={onGetStarted}
            className="w-full bg-[#F97316] text-white py-4 rounded-[20px] shadow-[0_4px_12px_rgba(249,115,22,0.3)] active:scale-95 transition-transform flex items-center justify-center"
          >
            {t('getStarted')}
          </button>
          <button
            onClick={onDemoMode}
            className="w-full bg-white text-[#F97316] py-4 rounded-[20px] shadow-[0_2px_8px_rgba(0,0,0,0.08)] active:scale-95 transition-transform flex items-center justify-center"
          >
            {t('demoMode')}
          </button>

          {onAdminLogin && (
            <button
              onClick={onAdminLogin}
              className="mt-4 text-[#78350F] text-sm hover:text-[#F97316] transition-colors flex items-center gap-2 mx-auto"
            >
              ⚙️ Вход для администраторов
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
