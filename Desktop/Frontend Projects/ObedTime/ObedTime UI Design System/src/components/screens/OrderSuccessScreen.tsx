import React from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';
import { CheckCircle } from 'lucide-react';

interface OrderSuccessScreenProps {
  orderNumber: string;
  onBackToMenu: () => void;
  onViewOrders: () => void;
}

export const OrderSuccessScreen: React.FC<OrderSuccessScreenProps> = ({
  orderNumber,
  onBackToMenu,
  onViewOrders,
}) => {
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
              <CheckCircle className="w-12 h-12 text-[#F97316]" />
            </div>
          </div>

          <h2 className="mb-4 text-[#2D1B00]">{t('orderSuccess')}</h2>
          <p className="text-[#78350F] mb-6">{t('orderSuccessMsg')}</p>

          <div className="bg-[#FFF8E1] rounded-[16px] p-4 mb-6">
            <p className="text-[#78350F] mb-1">{t('orderNumber')}</p>
            <p className="text-[#F97316]">#{orderNumber}</p>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-3">
          <button
            onClick={onViewOrders}
            className="w-full bg-[#F97316] text-white py-4 rounded-[20px] shadow-[0_4px_12px_rgba(249,115,22,0.3)] active:scale-95 transition-transform flex items-center justify-center"
          >
            {t('viewOrders')}
          </button>
          <button
            onClick={onBackToMenu}
            className="w-full bg-white text-[#F97316] py-4 rounded-[20px] shadow-[0_2px_8px_rgba(0,0,0,0.08)] active:scale-95 transition-transform flex items-center justify-center"
          >
            {t('backToMenu')}
          </button>
        </div>
      </div>
    </div>
  );
};
