import React, { useState } from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';
import { ShoppingCart, Plus, User, Bell, ArrowLeft } from 'lucide-react';

interface MenuItem {
  id: number;
  nameKey: string;
  descKey: string;
  price: number;
  image: string;
  available: boolean;
}

interface MenuScreenProps {
  cartCount: number;
  onViewCart: () => void;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (id: number, delta: number) => void;
  onViewProfile: () => void;
  onShowNotification: () => void;
  cartItems: { id: number; quantity: number }[];
  onBack: () => void;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    nameKey: 'plov',
    descKey: 'plovDesc',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1505216980056-a7b7b1c6e000?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbG92JTIwcmljZSUyMHBpbGFmfGVufDF8fHx8MTc2MDMzMjI0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    available: true,
  },
  {
    id: 2,
    nameKey: 'lagman',
    descKey: 'lagmanDesc',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1733700469181-fc8edf9af33f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWdtYW4lMjBub29kbGVzJTIwYXNpYW58ZW58MXx8fHwxNzYwMzMyMjQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    available: true,
  },
  {
    id: 3,
    nameKey: 'manty',
    descKey: 'mantyDesc',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1657422779024-fea66fec80cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW50eSUyMGR1bXBsaW5ncyUyMHN0ZWFtZWR8ZW58MXx8fHwxNzYwMzMyMjQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    available: false,
  },
  {
    id: 4,
    nameKey: 'salad',
    descKey: 'saladDesc',
    price: 8000,
    image: 'https://images.unsplash.com/photo-1677653805080-59c57727c84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NjAyNzIxNzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    available: true,
  },
];

const timeSlots = ['12:00', '12:15', '12:30', '12:45', '13:00'];

export const MenuScreen: React.FC<MenuScreenProps> = ({ 
  cartCount, 
  onViewCart, 
  onAddToCart,
  onUpdateQuantity,
  onViewProfile,
  onShowNotification,
  cartItems,
  onBack
}) => {
  const { t } = useLanguage();
  const [selectedTime, setSelectedTime] = useState(timeSlots[0]);

  const getItemQuantity = (itemId: number) => {
    return cartItems.find(item => item.id === itemId)?.quantity || 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFD580] pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] z-10">
        <div className="flex items-center justify-between px-4 py-3">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-[#FFF8E1] rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-[#F97316]" />
          </button>
          
          <Logo size="md" />
          
          <div className="flex items-center gap-2">
            <button 
              onClick={onShowNotification}
              className="p-2 hover:bg-[#FFF8E1] rounded-full transition-colors relative"
            >
              <Bell className="w-6 h-6 text-[#F97316]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button 
              onClick={onViewProfile}
              className="p-2 hover:bg-[#FFF8E1] rounded-full transition-colors"
            >
              <User className="w-6 h-6 text-[#F97316]" />
            </button>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 pt-6 space-y-4">
        {menuItems.map((item) => {
          const quantity = getItemQuantity(item.id);
          return (
            <div
              key={item.id}
              className={`bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] overflow-hidden ${
                !item.available ? 'opacity-60' : ''
              }`}
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={t(item.nameKey)}
                  className="w-full h-full object-cover"
                />
                {!item.available && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="bg-red-500 text-white px-4 py-2 rounded-[12px]">
                      {t('notAvailable')}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="text-[#2D1B00]">{t(item.nameKey)}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    item.available 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {item.available ? t('available') : t('notAvailable')}
                  </span>
                </div>
                <p className="text-[#78350F] mb-3">{t(item.descKey)}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#F97316]">
                    {item.price.toLocaleString()} {t('sum')}
                  </span>
                  
                  {item.available ? (
                    quantity === 0 ? (
                      <button
                        onClick={() => onAddToCart(item)}
                        className="bg-[#F97316] text-white px-6 py-2 rounded-[16px] flex items-center gap-2 active:scale-95 transition-transform"
                      >
                        <Plus className="w-4 h-4" />
                        {t('addToCart')}
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="w-10 h-10 bg-[#FFF8E1] rounded-full flex items-center justify-center active:scale-95 transition-transform"
                        >
                          <Plus className="w-5 h-5 text-[#F97316] rotate-45" />
                        </button>
                        <span className="text-[#2D1B00] min-w-[2rem] text-center">{quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="w-10 h-10 bg-[#F97316] rounded-full flex items-center justify-center active:scale-95 transition-transform"
                        >
                          <Plus className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    )
                  ) : (
                    <span className="text-gray-400 text-sm">{t('notAvailable')}</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cart Button */}
      {cartCount > 0 && (
        <button
          onClick={onViewCart}
          className="fixed bottom-6 right-6 bg-[#F97316] text-white p-4 rounded-full shadow-[0_4px_16px_rgba(249,115,22,0.4)] active:scale-95 transition-transform"
        >
          <div className="relative">
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-white text-[#F97316] w-5 h-5 rounded-full flex items-center justify-center text-xs">
              {cartCount}
            </span>
          </div>
        </button>
      )}
    </div>
  );
};
