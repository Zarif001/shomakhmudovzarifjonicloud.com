import React from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';
import { WifiOff } from 'lucide-react';

interface OfflineScreenProps {
  onRetry: () => void;
}

export const OfflineScreen: React.FC<OfflineScreenProps> = ({ onRetry }) => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFD580] flex flex-col">
      <div className="absolute top-6 right-6">
        <LanguageToggle />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="text-center mb-8">
          <Logo size="md" />
        </div>

        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-8 max-w-sm w-full text-center mb-6">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-[#FFF8E1] rounded-full flex items-center justify-center">
              <WifiOff className="w-12 h-12 text-[#F97316]" />
            </div>
          </div>

          <h2 className="mb-4 text-[#2D1B00]">{t('offline')}</h2>
          <p className="text-[#78350F] mb-6">{t('offlineMsg')}</p>
        </div>

        <button
          onClick={onRetry}
          className="w-full max-w-sm bg-[#F97316] text-white py-4 rounded-[20px] shadow-[0_4px_12px_rgba(249,115,22,0.3)] active:scale-95 transition-transform"
        >
          {t('retry')}
        </button>
      </div>
    </div>
  );
};
