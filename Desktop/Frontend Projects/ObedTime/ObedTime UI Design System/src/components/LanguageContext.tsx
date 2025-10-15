import React, { createContext, useContext, useState } from 'react';

type Language = 'ru' | 'uz';

interface Translations {
  [key: string]: {
    ru: string;
    uz: string;
  };
}

export const translations: Translations = {
  // Welcome Screen
  welcome: { ru: 'Добро пожаловать в', uz: "ObedTime'ga xush kelibsiz" },
  appName: { ru: 'ObedTime', uz: 'ObedTime' },
  welcomeSubtitle: { ru: 'Предзаказ обедов для студентов и преподавателей', uz: "Talabalar va o'qituvchilar uchun tushlik buyurtmasi" },
  getStarted: { ru: 'Начать', uz: 'Boshlash' },
  demoMode: { ru: 'Демо режим', uz: 'Demo rejim' },
  
  // Registration
  registration: { ru: 'Регистрация', uz: "Ro'yxatdan o'tish" },
  fullName: { ru: 'Полное имя', uz: 'Toliq ism' },
  phoneNumber: { ru: 'Номер телефона', uz: 'Telefon raqam' },
  role: { ru: 'Роль', uz: 'Rol' },
  student: { ru: 'Студент', uz: 'Talaba' },
  teacher: { ru: 'Преподаватель', uz: "O'qituvchi" },
  register: { ru: 'Зарегистрироваться', uz: "Ro'yxatdan o'tish" },
  
  // University Selection
  selectUniversity: { ru: 'Выберите университет', uz: 'Universitetni tanlang' },
  continue: { ru: 'Продолжить', uz: 'Davom etish' },
  
  // Canteen Selection
  selectCanteen: { ru: 'Выберите столовую', uz: 'Oshxonani tanlang' },
  
  // Menu
  menu: { ru: 'Меню', uz: 'Menyu' },
  canteenMenu: { ru: 'Меню столовой', uz: 'Oshxona menyusi' },
  pickupTime: { ru: 'Время получения', uz: 'Qabul qilish vaqti' },
  addToCart: { ru: 'В корзину', uz: 'Savatga' },
  cart: { ru: 'Корзина', uz: 'Savat' },
  
  // Food Items
  plov: { ru: 'Плов', uz: 'Osh' },
  plovDesc: { ru: 'Традиционный узбекский плов с мясом', uz: "Go'shtli an'anaviy o'zbek oshi" },
  lagman: { ru: 'Лагман', uz: "Lag'mon" },
  lagmanDesc: { ru: 'Лапша с овощами и мясом', uz: "Sabzavot va go'shtli lag'mon" },
  manty: { ru: 'Манты', uz: 'Manti' },
  mantyDesc: { ru: 'Паровые манты с мясом', uz: "Go'shtli bug'da pishirilgan manti" },
  salad: { ru: 'Салат', uz: 'Salat' },
  saladDesc: { ru: 'Свежий овощной салат', uz: 'Yangi sabzavot salati' },
  
  // Cart
  yourOrder: { ru: 'Ваш заказ', uz: 'Sizning buyurtmangiz' },
  total: { ru: 'Итого', uz: 'Jami' },
  placeOrder: { ru: 'Оформить заказ', uz: 'Buyurtma berish' },
  emptyCart: { ru: 'Корзина пуста', uz: 'Savat bo\'sh' },
  
  // Order Success
  orderSuccess: { ru: 'Заказ оформлен!', uz: 'Buyurtma qabul qilindi!' },
  orderSuccessMsg: { ru: 'Ваш заказ принят. Мы уведомим вас, когда он будет готов.', uz: "Buyurtmangiz qabul qilindi. Tayyor bo'lganda sizga xabar beramiz." },
  orderNumber: { ru: 'Номер заказа', uz: 'Buyurtma raqami' },
  backToMenu: { ru: 'Вернуться в меню', uz: 'Menyuga qaytish' },
  viewOrders: { ru: 'Мои заказы', uz: 'Mening buyurtmalarim' },
  
  // Profile
  profile: { ru: 'Профиль', uz: 'Profil' },
  activeOrders: { ru: 'Активные заказы', uz: 'Faol buyurtmalar' },
  orderHistory: { ru: 'История заказов', uz: 'Buyurtmalar tarixi' },
  logout: { ru: 'Выйти', uz: 'Chiqish' },
  ready: { ru: 'Готов', uz: 'Tayyor' },
  inProgress: { ru: 'Готовится', uz: 'Tayyorlanmoqda' },
  expired: { ru: 'Истёк', uz: 'Muddati o\'tgan' },
  
  // Admin Panel
  adminPanel: { ru: 'Панель администратора', uz: 'Administrator paneli' },
  orders: { ru: 'Заказы', uz: 'Buyurtmalar' },
  users: { ru: 'Пользователи', uz: 'Foydalanuvchilar' },
  statistics: { ru: 'Статистика', uz: 'Statistika' },
  clients: { ru: 'Клиенты', uz: 'Mijozlar' },
  allOrders: { ru: 'Все', uz: 'Hammasi' },
  markAsReady: { ru: 'Отметить готовым', uz: 'Tayyor deb belgilash' },
  deleteOrder: { ru: 'Удалить', uz: "O'chirish" },
  deleteUser: { ru: 'Удалить пользователя', uz: "Foydalanuvchini o'chirish" },
  dailySales: { ru: 'Продажи за день', uz: 'Kunlik savdo' },
  topDishes: { ru: 'Популярные блюда', uz: 'Mashhur taomlar' },
  totalOrders: { ru: 'Всего заказов', uz: 'Jami buyurtmalar' },
  totalUsers: { ru: 'Всего пользователей', uz: 'Jami foydalanuvchilar' },
  revenue: { ru: 'Выручка', uz: 'Daromad' },
  university: { ru: 'Университет', uz: 'Universitet' },
  registeredAt: { ru: 'Дата регистрации', uz: "Ro'yxatdan o'tgan sana" },
  ordersCount: { ru: 'Заказов', uz: 'Buyurtmalar' },
  allUsers: { ru: 'Все пользователи', uz: 'Barcha foydalanuvchilar' },
  
  // Notification
  notificationMsg: { ru: 'Ваш заказ готов 🍽️', uz: "Buyurtmangiz tayyor 🍽️" },
  
  // Offline
  offline: { ru: 'Нет подключения', uz: 'Internet yo\'q' },
  offlineMsg: { ru: 'Проверьте подключение к интернету', uz: "Internet aloqasini tekshiring" },
  retry: { ru: 'Повторить', uz: 'Qayta urinish' },
  
  // Common
  sum: { ru: 'сум', uz: 'sum' },
  available: { ru: 'В наличии', uz: 'Mavjud' },
  notAvailable: { ru: 'Нет в наличии', uz: 'Mavjud emas' },
  
  // Payment
  paymentType: { ru: 'Способ оплаты', uz: "To'lov usuli" },
  cash: { ru: 'Наличные', uz: 'Naqd pul' },
  card: { ru: 'Карта', uz: 'Karta' },
  
  // Modals
  confirmOrderTitle: { ru: 'Подтвердить заказ?', uz: 'Buyurtmani tasdiqlaysizmi?' },
  confirmOrderMsg: { ru: 'Подтвердить заказ на сумму:', uz: 'Buyurtmani tasdiqlash:' },
  yes: { ru: 'Да', uz: 'Ha' },
  cancel: { ru: 'Отмена', uz: 'Bekor qilish' },
  viewOrder: { ru: 'Посмотреть заказ', uz: 'Buyurtmani ko\'rish' },
  orderReadyTitle: { ru: 'Заказ готов!', uz: 'Buyurtma tayyor!' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ru');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
