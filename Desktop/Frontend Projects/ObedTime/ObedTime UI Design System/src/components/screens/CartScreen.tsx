import React, { useState } from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';
import { Plus, Minus, ArrowLeft } from 'lucide-react';

interface CartItem {
  id: number;
  nameKey: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartScreenProps {
  items: CartItem[];
  onBack: () => void;
  onUpdateQuantity: (id: number, delta: number) => void;
  onPlaceOrder: (paymentType: 'cash' | 'card', pickupTime: string) => void;
}

const timeSlots = ['12:00', '12:15', '12:30', '12:45', '13:00'];

export const CartScreen: React.FC<CartScreenProps> = ({
  items,
  onBack,
  onUpdateQuantity,
  onPlaceOrder,
}) => {
  const { t } = useLanguage();
  const [paymentType, setPaymentType] = useState<'cash' | 'card'>('cash');
  const [pickupTime, setPickupTime] = useState(timeSlots[0]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFD580] flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] p-4">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="p-2">
            <ArrowLeft className="w-6 h-6 text-[#F97316]" />
          </button>
          <Logo size="sm" />
          <LanguageToggle />
        </div>
      </div>

      {/* Cart Items */}
      <div className="flex-1 px-4 pt-6 pb-4">
        <h2 className="mb-6 text-[#2D1B00]">{t('yourOrder')}</h2>

        {items.length === 0 ? (
          <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-8 text-center">
            <p className="text-[#78350F]">{t('emptyCart')}</p>
          </div>
        ) : (
          <div className="space-y-4 mb-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-4 flex gap-4"
              >
                <div className="w-20 h-20 rounded-[12px] overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={t(item.nameKey)}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="text-[#2D1B00] mb-1">{t(item.nameKey)}</h4>
                  <p className="text-[#F97316]">
                    {item.price.toLocaleString()} {t('sum')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="w-8 h-8 bg-[#FFF8E1] rounded-full flex items-center justify-center active:scale-95 transition-transform"
                  >
                    <Minus className="w-4 h-4 text-[#F97316]" />
                  </button>
                  <span className="w-8 text-center text-[#2D1B00]">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="w-8 h-8 bg-[#F97316] rounded-full flex items-center justify-center active:scale-95 transition-transform"
                  >
                    <Plus className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {items.length > 0 && (
        <div className="bg-white p-6 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
          {/* Pickup Time */}
          <div className="mb-4">
            <label className="block mb-2 text-[#78350F]">{t('pickupTime')}</label>
            <select
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full px-4 py-3 bg-[#FFF8E1] border border-[rgba(245,158,11,0.2)] rounded-[16px] text-[#2D1B00] focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            >
              {timeSlots.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>

          {/* Payment Type */}
          <div className="mb-4">
            <label className="block mb-2 text-[#78350F]">{t('paymentType')}</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setPaymentType('cash')}
                className={`py-3 px-4 rounded-[16px] transition-all flex items-center justify-center gap-2 ${
                  paymentType === 'cash'
                    ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                    : 'bg-[#FFF8E1] text-[#78350F] border border-[rgba(245,158,11,0.2)]'
                }`}
              >
                💵 {t('cash')}
              </button>
              <button
                onClick={() => setPaymentType('card')}
                className={`py-3 px-4 rounded-[16px] transition-all flex items-center justify-center gap-2 ${
                  paymentType === 'card'
                    ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                    : 'bg-[#FFF8E1] text-[#78350F] border border-[rgba(245,158,11,0.2)]'
                }`}
              >
                💳 {t('card')}
              </button>
            </div>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-[#78350F]">{t('total')}:</span>
            <span className="text-[#F97316]">
              {total.toLocaleString()} {t('sum')}
            </span>
          </div>

          {/* Place Order Button */}
          <button
            onClick={() => onPlaceOrder(paymentType, pickupTime)}
            className="w-full bg-[#F97316] text-white py-4 rounded-[20px] shadow-[0_4px_12px_rgba(249,115,22,0.3)] active:scale-95 transition-transform flex items-center justify-center"
          >
            {t('placeOrder')}
          </button>
        </div>
      )}
    </div>
  );
};
