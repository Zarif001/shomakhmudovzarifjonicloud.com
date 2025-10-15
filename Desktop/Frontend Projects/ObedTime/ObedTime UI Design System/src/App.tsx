import React, { useState } from 'react';
import { LanguageProvider } from './components/LanguageContext';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { RegistrationScreen } from './components/screens/RegistrationScreen';
import { UniversitySelectionScreen } from './components/screens/UniversitySelectionScreen';
import { CanteenSelectionScreen } from './components/screens/CanteenSelectionScreen';
import { MenuScreen } from './components/screens/MenuScreen';
import { CartScreen } from './components/screens/CartScreen';
import { OrderSuccessScreen } from './components/screens/OrderSuccessScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { AdminPanel } from './components/screens/AdminPanel';
import { AdminLoginScreen } from './components/screens/AdminLoginScreen';
import { OfflineScreen } from './components/screens/OfflineScreen';
import { UIKitScreen } from './components/screens/UIKitScreen';
import { Notification } from './components/Notification';
import { ConfirmOrderModal } from './components/ConfirmOrderModal';
import { OrderReadyNotification } from './components/OrderReadyNotification';
import { ShowcaseButtons } from './components/ShowcaseButtons';

type Screen = 
  | 'welcome' 
  | 'registration' 
  | 'university' 
  | 'canteen' 
  | 'menu' 
  | 'cart' 
  | 'orderSuccess' 
  | 'profile' 
  | 'adminLogin'
  | 'admin'
  | 'offline'
  | 'uikit';

interface CartItem {
  id: number;
  nameKey: string;
  descKey?: string;
  price: number;
  quantity: number;
  image: string;
}

interface Order {
  id: string;
  items: string[];
  total: number;
  time: string;
  status: 'ready' | 'inProgress' | 'expired';
  paymentType: 'cash' | 'card';
  pickupTime: string;
}

// Типы админов и их учетные данные
interface AdminCredentials {
  username: string;
  password: string;
  type: 'superadmin' | 'canteen';
  canteenName?: string;
  universityName?: string;
}

const adminAccounts: AdminCredentials[] = [
  { 
    username: 'admin', 
    password: 'admin123', 
    type: 'superadmin' 
  },
  { 
    username: 'nuuz1', 
    password: 'canteen123', 
    type: 'canteen',
    canteenName: 'Столовая №1 (Главный корпус)',
    universityName: 'Национальный университет Узбекистана'
  },
  { 
    username: 'tstu', 
    password: 'canteen123', 
    type: 'canteen',
    canteenName: 'Столовая инженерного факультета',
    universityName: 'Ташкентский государственный технический университет'
  },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [userData, setUserData] = useState({ name: '', phone: '', role: 'student' });
  const [adminData, setAdminData] = useState<AdminCredentials | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [currentOrderNumber, setCurrentOrderNumber] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [notificationType, setNotificationType] = useState<'success' | 'warning' | 'info'>('success');
  const [notificationMessage, setNotificationMessage] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showOrderReadyNotification, setShowOrderReadyNotification] = useState(false);
  const [pendingOrderData, setPendingOrderData] = useState<{ paymentType: 'cash' | 'card'; pickupTime: string } | null>(null);
  const [orders, setOrders] = useState<Order[]>([
    { id: '1230', items: ['Плов', 'Салат'], total: 26000, time: '12:00', status: 'ready', paymentType: 'cash', pickupTime: '12:00' },
    { id: '1231', items: ['Лагман'], total: 15000, time: '12:15', status: 'inProgress', paymentType: 'card', pickupTime: '12:15' },
  ]);

  const handleGetStarted = () => {
    setCurrentScreen('registration');
  };

  const handleDemoMode = () => {
    setCurrentScreen('menu');
    setUserData({ name: 'Demo User', phone: '+998901234567', role: 'student' });
  };

  const handleGoToAdminLogin = () => {
    setCurrentScreen('adminLogin');
  };

  const handleRegister = (data: { name: string; phone: string; role: string }) => {
    setUserData(data);
    setCurrentScreen('university');
  };

  const handleSelectUniversity = () => {
    setCurrentScreen('canteen');
  };

  const handleBackToUniversity = () => {
    setCurrentScreen('university');
  };

  const handleSelectCanteen = () => {
    setCurrentScreen('menu');
  };

  const handleBackToCanteen = () => {
    setCurrentScreen('canteen');
  };

  const handleAddToCart = (item: any) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: number, delta: number) => {
    setCartItems((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
      );
      return updated.filter((item) => item.quantity > 0);
    });
  };

  const handlePlaceOrder = (paymentType: 'cash' | 'card', pickupTime: string) => {
    setPendingOrderData({ paymentType, pickupTime });
    setShowConfirmModal(true);
  };

  const handleConfirmOrder = () => {
    if (!pendingOrderData) return;

    const orderNum = Math.floor(1000 + Math.random() * 9000).toString();
    setCurrentOrderNumber(orderNum);
    
    const newOrder: Order = {
      id: orderNum,
      items: cartItems.map(item => item.nameKey),
      total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
      status: 'inProgress',
      paymentType: pendingOrderData.paymentType,
      pickupTime: pendingOrderData.pickupTime,
    };
    
    setOrders([newOrder, ...orders]);
    setCartItems([]);
    setShowConfirmModal(false);
    setPendingOrderData(null);
    setCurrentScreen('orderSuccess');
  };

  const handleCancelOrder = () => {
    setShowConfirmModal(false);
    setPendingOrderData(null);
  };

  const handleViewCart = () => {
    setCurrentScreen('cart');
  };

  const handleBackToMenu = () => {
    setCurrentScreen('menu');
  };

  const handleViewProfile = () => {
    setCurrentScreen('profile');
  };

  const handleAdminLogin = (username: string, password: string) => {
    const admin = adminAccounts.find(
      acc => acc.username === username && acc.password === password
    );

    if (admin) {
      setAdminData(admin);
      setCurrentScreen('admin');
    } else {
      // Показываем ошибку (в реальном приложении это будет обработано в AdminLoginScreen)
      alert('Неверный логин или пароль');
    }
  };

  const handleBackToAppFromLogin = () => {
    setCurrentScreen('welcome');
  };

  const handleLogout = () => {
    setUserData({ name: '', phone: '', role: 'student' });
    setCartItems([]);
    setOrders([]);
    setCurrentScreen('welcome');
  };

  const handleAdminLogout = () => {
    setAdminData(null);
    setCurrentScreen('adminLogin');
  };

  const handleShowNotification = () => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 5000);
  };

  const handleShowOrderReady = () => {
    setShowOrderReadyNotification(true);
    setTimeout(() => setShowOrderReadyNotification(false), 8000);
  };

  const handleViewOrderFromNotification = () => {
    setShowOrderReadyNotification(false);
    setCurrentScreen('profile');
  };

  const handleShowDemoNotification = (type: 'success' | 'warning' | 'info') => {
    const messages = {
      success: 'Операция выполнена успешно!',
      warning: 'Внимание! Требуется подтверждение.',
      info: 'Новая информация доступна.',
    };
    setNotificationType(type);
    setNotificationMessage(messages[type]);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 5000);
  };

  const handleShowDemoConfirmModal = () => {
    setPendingOrderData({ paymentType: 'cash', pickupTime: '12:30' });
    setShowConfirmModal(true);
  };

  const handleRetry = () => {
    setCurrentScreen('welcome');
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const activeOrders = orders.filter(o => o.status === 'inProgress' || o.status === 'ready');
  const orderHistory = orders.filter(o => o.status === 'expired');

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <LanguageProvider>
      <div className="size-full">
        {showNotification && (
          <Notification 
            message={notificationMessage || "Уведомление отправлено"} 
            type={notificationType}
            onClose={() => setShowNotification(false)} 
          />
        )}
        
        {showOrderReadyNotification && (
          <OrderReadyNotification
            orderNumber={orders.find(o => o.status === 'ready')?.id || '1230'}
            onViewOrder={handleViewOrderFromNotification}
            onClose={() => setShowOrderReadyNotification(false)}
          />
        )}

        {showConfirmModal && (
          <ConfirmOrderModal
            total={total}
            onConfirm={handleConfirmOrder}
            onCancel={handleCancelOrder}
          />
        )}
        
        {currentScreen === 'welcome' && (
          <WelcomeScreen 
            onGetStarted={handleGetStarted} 
            onDemoMode={handleDemoMode}
            onAdminLogin={handleGoToAdminLogin}
          />
        )}
        
        {currentScreen === 'registration' && (
          <RegistrationScreen onRegister={handleRegister} />
        )}
        
        {currentScreen === 'university' && (
          <UniversitySelectionScreen onSelect={handleSelectUniversity} />
        )}
        
        {currentScreen === 'canteen' && (
          <CanteenSelectionScreen onSelect={handleSelectCanteen} onBack={handleBackToUniversity} />
        )}
        
        {currentScreen === 'menu' && (
          <MenuScreen
            cartCount={cartCount}
            onViewCart={handleViewCart}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
            onViewProfile={handleViewProfile}
            onShowNotification={handleShowOrderReady}
            onBack={handleBackToCanteen}
            cartItems={cartItems.map(item => ({ id: item.id, quantity: item.quantity }))}
          />
        )}
        
        {currentScreen === 'cart' && (
          <CartScreen
            items={cartItems}
            onBack={handleBackToMenu}
            onUpdateQuantity={handleUpdateQuantity}
            onPlaceOrder={handlePlaceOrder}
          />
        )}
        
        {currentScreen === 'orderSuccess' && (
          <OrderSuccessScreen
            orderNumber={currentOrderNumber}
            onBackToMenu={handleBackToMenu}
            onViewOrders={handleViewProfile}
          />
        )}
        
        {currentScreen === 'profile' && (
          <ProfileScreen
            userName={userData.name}
            userRole={userData.role}
            activeOrders={activeOrders}
            orderHistory={orderHistory}
            onBack={handleBackToMenu}
            onLogout={handleLogout}
          />
        )}
        
        {currentScreen === 'adminLogin' && (
          <AdminLoginScreen 
            onLogin={handleAdminLogin}
            onBackToApp={handleBackToAppFromLogin}
          />
        )}

        {currentScreen === 'admin' && adminData && (
          <AdminPanel 
            onLogout={handleAdminLogout} 
            isSuperAdmin={adminData.type === 'superadmin'}
            canteenName={adminData.canteenName}
            universityName={adminData.universityName}
          />
        )}
        
        {currentScreen === 'offline' && (
          <OfflineScreen onRetry={handleRetry} />
        )}
        
        {currentScreen === 'uikit' && (
          <UIKitScreen />
        )}
      </div>
    </LanguageProvider>
  );
}