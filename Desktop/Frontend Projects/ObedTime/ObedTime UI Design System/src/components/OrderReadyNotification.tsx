import React from 'react';
import { useLanguage } from './LanguageContext';
import { X } from 'lucide-react';

interface OrderReadyNotificationProps {
  orderNumber: string;
  onViewOrder: () => void;
  onClose: () => void;
}

export const OrderReadyNotification: React.FC<OrderReadyNotificationProps> = ({
  orderNumber,
  onViewOrder,
  onClose,
}) => {
  const { t } = useLanguage();

  return (
    <div className="fixed top-4 left-4 right-4 z-50 animate-in slide-in-from-top duration-300">
      <div className="bg-white rounded-[20px] shadow-[0_8px_24px_rgba(249,115,22,0.3)] p-4 max-w-md mx-auto">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-[#F97316] rounded-full flex items-center justify-center text-2xl flex-shrink-0">
            🍽️
          </div>
          <div className="flex-1">
            <h4 className="text-[#2D1B00] mb-1">{t('orderReadyTitle')}</h4>
            <p className="text-[#78350F] mb-3">
              {t('notificationMsg')}
            </p>
            <p className="text-[#F97316] mb-3">
              {t('orderNumber')}: #{orderNumber}
            </p>
            <button
              onClick={onViewOrder}
              className="bg-[#F97316] text-white px-4 py-2 rounded-[12px] active:scale-95 transition-transform w-full"
            >
              {t('viewOrder')}
            </button>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#FFF8E1] rounded-full transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-[#78350F]" />
          </button>
        </div>
      </div>
    </div>
  );
};
