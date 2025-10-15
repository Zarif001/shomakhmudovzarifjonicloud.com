import React from 'react';
import { useLanguage } from './LanguageContext';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

interface NotificationProps {
  title?: string;
  message: string;
  type?: 'success' | 'warning' | 'info';
  onClose: () => void;
}

export const Notification: React.FC<NotificationProps> = ({ 
  title,
  message, 
  type = 'success',
  onClose 
}) => {
  const { t } = useLanguage();

  const typeConfig = {
    success: {
      icon: <CheckCircle className="w-6 h-6 text-green-600" />,
      bg: 'bg-green-50',
      border: 'border-green-200',
    },
    warning: {
      icon: <AlertCircle className="w-6 h-6 text-yellow-600" />,
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
    },
    info: {
      icon: <Info className="w-6 h-6 text-blue-600" />,
      bg: 'bg-blue-50',
      border: 'border-blue-200',
    },
  };

  const config = typeConfig[type];

  return (
    <div className="fixed top-4 left-4 right-4 z-50 animate-in slide-in-from-top duration-300">
      <div className={`bg-white rounded-[20px] shadow-[0_8px_24px_rgba(249,115,22,0.3)] p-4 flex items-start gap-3 max-w-md mx-auto border-2 ${config.border}`}>
        <div className={`w-12 h-12 ${config.bg} rounded-full flex items-center justify-center flex-shrink-0`}>
          {config.icon}
        </div>
        <div className="flex-1">
          {title && <h4 className="text-[#2D1B00] mb-1">{title}</h4>}
          <p className="text-[#78350F]">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-[#FFF8E1] rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-[#78350F]" />
        </button>
      </div>
    </div>
  );
};
