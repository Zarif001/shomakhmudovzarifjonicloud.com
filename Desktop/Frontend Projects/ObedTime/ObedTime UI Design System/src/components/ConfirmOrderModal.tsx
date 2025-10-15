import React from 'react';
import { useLanguage } from './LanguageContext';
import { X } from 'lucide-react';

interface ConfirmOrderModalProps {
  total: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmOrderModal: React.FC<ConfirmOrderModalProps> = ({
  total,
  onConfirm,
  onCancel,
}) => {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.2)] p-6 max-w-sm w-full animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#2D1B00]">
            {t('confirmOrderTitle') || 'Подтвердить заказ?'}
          </h3>
          <button
            onClick={onCancel}
            className="p-1 hover:bg-[#FFF8E1] rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-[#78350F]" />
          </button>
        </div>

        <div className="mb-6">
          <p className="text-[#78350F] mb-4">
            {t('confirmOrderMsg') || 'Подтвердить заказ на сумму:'}
          </p>
          <div className="bg-[#FFF8E1] rounded-[16px] p-4 text-center">
            <p className="text-[#F97316] text-2xl">
              {total.toLocaleString()} {t('sum')}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-[#FFF8E1] text-[#78350F] py-3 rounded-[16px] border border-[rgba(245,158,11,0.2)] active:scale-95 transition-transform flex items-center justify-center"
          >
            {t('cancel') || 'Отмена'}
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-[#F97316] text-white py-3 rounded-[16px] shadow-[0_4px_12px_rgba(249,115,22,0.3)] active:scale-95 transition-transform flex items-center justify-center"
          >
            {t('yes') || 'Да'}
          </button>
        </div>
      </div>
    </div>
  );
};
