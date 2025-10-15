import React, { useState } from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';
import { ArrowLeft, LogOut, Banknote, CreditCard, Clock, User, Edit2 } from 'lucide-react';

interface Order {
  id: string;
  items: string[];
  total: number;
  time: string;
  status: 'ready' | 'inProgress' | 'expired';
  paymentType: 'cash' | 'card';
  pickupTime: string;
}

interface ProfileScreenProps {
  userName: string;
  userRole: string;
  activeOrders: Order[];
  orderHistory: Order[];
  onBack: () => void;
  onLogout: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  userName,
  userRole,
  activeOrders,
  orderHistory,
  onBack,
  onLogout,
}) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'active' | 'history' | 'profile'>('active');
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(userName);
  const [editPhone, setEditPhone] = useState('+998 90 123 45 67');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getStatusBadge = (status: Order['status']) => {
    const badges = {
      ready: { bg: 'bg-green-100', text: 'text-green-700', label: t('ready'), icon: '🟢' },
      inProgress: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: t('inProgress'), icon: '🟡' },
      expired: { bg: 'bg-gray-100', text: 'text-gray-700', label: t('expired'), icon: '⚫' },
    };
    const badge = badges[status];
    return (
      <span className={`${badge.bg} ${badge.text} px-3 py-1 rounded-full inline-flex items-center gap-1`}>
        <span>{badge.icon}</span>
        <span>{badge.label}</span>
      </span>
    );
  };

  const renderOrder = (order: Order) => (
    <div
      key={order.id}
      className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-4 mb-3"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[#78350F]">#{order.id}</span>
        {getStatusBadge(order.status)}
      </div>
      <div className="mb-3">
        {order.items.map((item, idx) => (
          <p key={idx} className="text-[#2D1B00]">{item}</p>
        ))}
      </div>
      <div className="flex items-center gap-4 mb-2 text-sm">
        <div className="flex items-center gap-1 text-[#78350F]">
          <Clock className="w-4 h-4" />
          <span>{order.pickupTime}</span>
        </div>
        <div className="flex items-center gap-1 text-[#78350F]">
          {order.paymentType === 'cash' ? (
            <>
              <Banknote className="w-4 h-4" />
              <span>💵 {t('cash')}</span>
            </>
          ) : (
            <>
              <CreditCard className="w-4 h-4" />
              <span>💳 {t('card')}</span>
            </>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[#78350F]">{order.time}</span>
        <span className="text-[#F97316]">
          {order.total.toLocaleString()} {t('sum')}
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFD580]">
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

      {/* Profile Card */}
      <div className="px-4 pt-6 pb-4">
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              {avatarUrl ? (
                <img 
                  src={avatarUrl} 
                  alt={userName}
                  className="w-16 h-16 rounded-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 bg-[#F97316] rounded-full flex items-center justify-center text-white text-2xl">
                  {userName.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div>
              <h3 className="text-[#2D1B00]">{userName}</h3>
              <p className="text-[#78350F]">{t(userRole)}</p>
            </div>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => setActiveTab('active')}
            className={`py-3 px-4 rounded-[16px] transition-all flex flex-col items-center justify-center gap-2 ${
              activeTab === 'active'
                ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                : 'bg-white text-[#78350F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
            }`}
          >
            <span className="text-2xl">📋</span>
            <span className="text-xs text-center">{t('activeOrders')}</span>
          </button>
          
          <button
            onClick={() => setActiveTab('history')}
            className={`py-3 px-4 rounded-[16px] transition-all flex flex-col items-center justify-center gap-2 ${
              activeTab === 'history'
                ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                : 'bg-white text-[#78350F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
            }`}
          >
            <span className="text-2xl">📜</span>
            <span className="text-xs text-center">{t('orderHistory')}</span>
          </button>
          
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3 px-4 rounded-[16px] transition-all flex flex-col items-center justify-center gap-2 ${
              activeTab === 'profile'
                ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                : 'bg-white text-[#78350F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
            }`}
          >
            <span className="text-2xl">👤</span>
            <span className="text-xs text-center">{t('profile')}</span>
          </button>
        </div>

        {/* Active Orders Tab */}
        {activeTab === 'active' && (
          <div>
            <h3 className="mb-4 text-[#2D1B00]">{t('activeOrders')}</h3>
            {activeOrders.length === 0 ? (
              <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 text-center">
                <p className="text-[#78350F]">{t('emptyCart')}</p>
              </div>
            ) : (
              activeOrders.map(renderOrder)
            )}
          </div>
        )}

        {/* Order History Tab */}
        {activeTab === 'history' && (
          <div>
            <h3 className="mb-4 text-[#2D1B00]">{t('orderHistory')}</h3>
            {orderHistory.length === 0 ? (
              <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 text-center">
                <p className="text-[#78350F]">{t('emptyCart')}</p>
              </div>
            ) : (
              orderHistory.map(renderOrder)
            )}
          </div>
        )}

        {/* Profile Settings Tab */}
        {activeTab === 'profile' && (
          <div>
            <h3 className="mb-4 text-[#2D1B00]">{t('profile')}</h3>
            <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 mb-4">
              {!isEditing ? (
                <div>
                  <div className="flex items-center justify-center mb-4">
                    <div className="relative">
                      {avatarUrl ? (
                        <img 
                          src={avatarUrl} 
                          alt={editName}
                          className="w-24 h-24 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-24 h-24 bg-[#F97316] rounded-full flex items-center justify-center text-white text-4xl">
                          {editName.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mb-4">
                    <p className="text-[#78350F] mb-1">{t('fullName')}</p>
                    <p className="text-[#2D1B00]">{editName}</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-[#78350F] mb-1">{t('phoneNumber')}</p>
                    <p className="text-[#2D1B00]">{editPhone}</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-[#78350F] mb-1">{t('role')}</p>
                    <p className="text-[#2D1B00]">{t(userRole)}</p>
                  </div>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="w-full bg-[#F97316] text-white py-3 rounded-[16px] flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <Edit2 className="w-4 h-4" />
                    Редактировать профиль
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-center mb-4">
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarUpload}
                        className="hidden"
                        id="avatar-upload"
                      />
                      <label htmlFor="avatar-upload" className="cursor-pointer">
                        {avatarUrl ? (
                          <img 
                            src={avatarUrl} 
                            alt={editName}
                            className="w-24 h-24 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-24 h-24 bg-[#F97316] rounded-full flex items-center justify-center text-white text-4xl">
                            {editName.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg">
                          <Edit2 className="w-4 h-4 text-[#F97316]" />
                        </div>
                      </label>
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block mb-2 text-[#78350F]">{t('fullName')}</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FFF8E1] border border-[rgba(245,158,11,0.2)] rounded-[16px] text-[#2D1B00]"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block mb-2 text-[#78350F]">{t('phoneNumber')}</label>
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FFF8E1] border border-[rgba(245,158,11,0.2)] rounded-[16px] text-[#2D1B00]"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="flex-1 bg-[#FFF8E1] text-[#78350F] py-3 rounded-[16px] active:scale-95 transition-transform flex items-center justify-center"
                    >
                      Отмена
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="flex-1 bg-[#F97316] text-white py-3 rounded-[16px] active:scale-95 transition-transform flex items-center justify-center"
                    >
                      Сохранить
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={onLogout}
              className="w-full bg-white text-[#F97316] py-3 rounded-[16px] flex items-center justify-center gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] active:scale-95 transition-transform"
            >
              <LogOut className="w-4 h-4" />
              {t('logout')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
