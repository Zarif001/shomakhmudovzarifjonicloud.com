import React from 'react';
import { useLanguage } from './LanguageContext';

interface ShowcaseButtonsProps {
  onShowConfirmModal: () => void;
  onShowOrderReady: () => void;
  onShowNotification: (type: 'success' | 'warning' | 'info') => void;
}

export const ShowcaseButtons: React.FC<ShowcaseButtonsProps> = ({
  onShowConfirmModal,
  onShowOrderReady,
  onShowNotification,
}) => {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-20 right-4 bg-white/90 backdrop-blur rounded-[16px] shadow-[0_4px_16px_rgba(0,0,0,0.15)] p-3 z-50">
      <div className="flex flex-col gap-2 text-xs">
        <p className="text-[#78350F] mb-1 text-center">Демо-функции:</p>
        <button 
          onClick={onShowConfirmModal}
          className="text-center hover:text-[#F97316] bg-[#FFF8E1] px-3 py-2 rounded-lg"
        >
          📋 Модалка подтверждения
        </button>
        <button 
          onClick={onShowOrderReady}
          className="text-center hover:text-[#F97316] bg-[#FFF8E1] px-3 py-2 rounded-lg"
        >
          🍽️ Заказ готов
        </button>
        <button 
          onClick={() => onShowNotification('success')}
          className="text-center hover:text-[#F97316] bg-[#FFF8E1] px-3 py-2 rounded-lg"
        >
          ✅ Уведомление Success
        </button>
        <button 
          onClick={() => onShowNotification('warning')}
          className="text-center hover:text-[#F97316] bg-[#FFF8E1] px-3 py-2 rounded-lg"
        >
          ⚠️ Уведомление Warning
        </button>
        <button 
          onClick={() => onShowNotification('info')}
          className="text-center hover:text-[#F97316] bg-[#FFF8E1] px-3 py-2 rounded-lg"
        >
          ℹ️ Уведомление Info
        </button>
      </div>
    </div>
  );
};
