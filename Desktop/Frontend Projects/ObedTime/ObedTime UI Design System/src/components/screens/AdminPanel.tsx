import React, { useState } from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';
import { LogOut, CheckCircle, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AdminOrder {
  id: string;
  customer: string;
  items: string[];
  total: number;
  time: string;
  status: 'ready' | 'inProgress' | 'expired';
  paymentType: 'cash' | 'card';
  pickupTime: string;
}

interface User {
  id: string;
  name: string;
  phone: string;
  role: 'student' | 'teacher';
  university: string;
  registeredAt: string;
  totalOrders: number;
}

interface AdminPanelProps {
  onLogout: () => void;
  isSuperAdmin?: boolean;
  canteenName?: string;
  universityName?: string;
}

interface University {
  id: string;
  name: string;
  canteens: Canteen[];
  activeUsers: number;
  monthlyRevenue: number;
  subscriptionDate: string;
}

interface Canteen {
  id: string;
  name: string;
  dailyOrders: number;
  monthlyRevenue: number;
  status: 'active' | 'inactive';
}

const mockOrders: AdminOrder[] = [
  { id: '1234', customer: 'Иван Иванов', items: ['Плов', 'Салат'], total: 26000, time: '12:00', status: 'inProgress', paymentType: 'cash', pickupTime: '12:00' },
  { id: '1235', customer: 'Мария Петрова', items: ['Лагман'], total: 15000, time: '12:15', status: 'inProgress', paymentType: 'card', pickupTime: '12:15' },
  { id: '1236', customer: 'Алексей Сидоров', items: ['Манты', 'Салат'], total: 20000, time: '12:00', status: 'ready', paymentType: 'cash', pickupTime: '12:00' },
  { id: '1237', customer: 'Анна Козлова', items: ['Плов', 'Лагман'], total: 33000, time: '12:30', status: 'inProgress', paymentType: 'card', pickupTime: '12:30' },
];

const mockUsers: User[] = [
  { id: 'U001', name: 'Иван Иванов', phone: '+998 90 123 45 67', role: 'student', university: 'Национальный университет Узбекистана', registeredAt: '15.01.2024', totalOrders: 24 },
  { id: 'U002', name: 'Мария Петрова', phone: '+998 91 234 56 78', role: 'teacher', university: 'Ташкентский государственный технический университет', registeredAt: '10.01.2024', totalOrders: 18 },
  { id: 'U003', name: 'Алексей Сидоров', phone: '+998 93 345 67 89', role: 'student', university: 'Национальный университет Узбекистана', registeredAt: '20.01.2024', totalOrders: 31 },
  { id: 'U004', name: 'Анна Козлова', phone: '+998 94 456 78 90', role: 'student', university: 'Университет мировой экономики и дипломатии', registeredAt: '05.01.2024', totalOrders: 15 },
  { id: 'U005', name: 'Дмитрий Волков', phone: '+998 95 567 89 01', role: 'teacher', university: 'Ташкентский институт инженеров ирригации', registeredAt: '12.01.2024', totalOrders: 22 },
  { id: 'U006', name: 'Елена Морозова', phone: '+998 97 678 90 12', role: 'student', university: 'Национальный университет Узбекистана', registeredAt: '18.01.2024', totalOrders: 27 },
];

const salesData = [
  { name: 'Пн', sales: 24 },
  { name: 'Вт', sales: 32 },
  { name: 'Ср', sales: 28 },
  { name: 'Чт', sales: 41 },
  { name: 'Пт', sales: 38 },
  { name: 'Сб', sales: 15 },
  { name: 'Вс', sales: 12 },
];

const topDishes = [
  { name: 'Плов', count: 45 },
  { name: 'Лагман', count: 32 },
  { name: 'Манты', count: 28 },
  { name: 'Салат', count: 22 },
];

const mockUniversities: University[] = [
  {
    id: 'UNI001',
    name: 'Национальный университет Узбекистана',
    canteens: [
      { id: 'C001', name: 'Столовая №1 (Главный корпус)', dailyOrders: 45, monthlyRevenue: 12500000, status: 'active' },
      { id: 'C002', name: 'С��оловая №2 (Корпус А)', dailyOrders: 32, monthlyRevenue: 8900000, status: 'active' },
    ],
    activeUsers: 234,
    monthlyRevenue: 21400000,
    subscriptionDate: '01.09.2024',
  },
  {
    id: 'UNI002',
    name: 'Ташкентский государственный технический университет',
    canteens: [
      { id: 'C003', name: 'Столовая инженерного факультета', dailyOrders: 38, monthlyRevenue: 10200000, status: 'active' },
    ],
    activeUsers: 189,
    monthlyRevenue: 10200000,
    subscriptionDate: '15.09.2024',
  },
  {
    id: 'UNI003',
    name: 'Ташкентский институт инженеров ирригации',
    canteens: [
      { id: 'C004', name: 'Центральная столовая', dailyOrders: 28, monthlyRevenue: 7500000, status: 'active' },
    ],
    activeUsers: 156,
    monthlyRevenue: 7500000,
    subscriptionDate: '20.09.2024',
  },
  {
    id: 'UNI004',
    name: 'Университет мировой экономики и дипломатии',
    canteens: [
      { id: 'C005', name: 'Столовая главного корпуса', dailyOrders: 25, monthlyRevenue: 6800000, status: 'active' },
      { id: 'C006', name: 'Кафе студенческое', dailyOrders: 18, monthlyRevenue: 4200000, status: 'inactive' },
    ],
    activeUsers: 142,
    monthlyRevenue: 11000000,
    subscriptionDate: '10.10.2024',
  },
];

const superAdminSalesData = [
  { name: 'Пн', revenue: 850000 },
  { name: 'Вт', revenue: 920000 },
  { name: 'Ср', revenue: 780000 },
  { name: 'Чт', revenue: 1050000 },
  { name: 'Пт', revenue: 980000 },
  { name: 'Сб', revenue: 620000 },
  { name: 'Вс', revenue: 510000 },
];

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
  onLogout, 
  isSuperAdmin = false,
  canteenName = 'Столовая №1 (Главный корпус)',
  universityName = 'Национальный университет Узбекистана'
}) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'orders' | 'users' | 'menu' | 'statistics' | 'clients'>(
    isSuperAdmin ? 'statistics' : 'orders'
  );
  const [filterStatus, setFilterStatus] = useState<'all' | 'ready' | 'inProgress' | 'expired'>('all');
  const [filterRole, setFilterRole] = useState<'all' | 'student' | 'teacher'>('all');
  const [orders, setOrders] = useState<AdminOrder[]>(mockOrders);
  const [users, setUsers] = useState<User[]>(mockUsers);

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === filterStatus);

  const handleMarkAsReady = (id: string) => {
    setOrders(orders.map(order => 
      order.id === id ? { ...order, status: 'ready' as const } : order
    ));
  };

  const handleDeleteOrder = (id: string) => {
    setOrders(orders.filter(order => order.id !== id));
  };

  const getStatusBadge = (status: AdminOrder['status']) => {
    const badges = {
      ready: { bg: 'bg-green-100', text: 'text-green-700', label: t('ready'), icon: '🟢' },
      inProgress: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: t('inProgress'), icon: '🟡' },
      expired: { bg: 'bg-gray-100', text: 'text-gray-700', label: t('expired'), icon: '⚫' },
    };
    const badge = badges[status];
    return (
      <span className={`${badge.bg} ${badge.text} px-3 py-1 rounded-full inline-flex items-center gap-1 text-sm`}>
        <span>{badge.icon}</span>
        <span>{badge.label}</span>
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFD580]">
      {/* Header */}
      <div className="bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <Logo size="md" />
              {isSuperAdmin && (
                <span className="px-3 py-1 bg-[#F97316] text-white rounded-full text-sm">Super Admin</span>
              )}
            </div>
            {!isSuperAdmin && (
              <div className="text-sm text-[#78350F]">
                <p>{universityName}</p>
                <p>{canteenName}</p>
              </div>
            )}
          </div>
          <div className="flex items-center gap-4">
            <LanguageToggle />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F97316] rounded-full flex items-center justify-center text-white">
                A
              </div>
              <button
                onClick={onLogout}
                className="bg-[#FFF8E1] text-[#F97316] px-4 py-2 rounded-[16px] flex items-center gap-2 active:scale-95 transition-transform"
              >
                <LogOut className="w-4 h-4" />
                {t('logout')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Tabs */}
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-2 mb-6 inline-flex gap-2 overflow-x-auto">
          {isSuperAdmin ? (
            <>
              <button
                onClick={() => setActiveTab('statistics')}
                className={`px-6 py-3 rounded-[16px] transition-all whitespace-nowrap ${
                  activeTab === 'statistics'
                    ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                    : 'bg-transparent text-[#78350F]'
                }`}
              >
                📊 {t('statistics')}
              </button>
              <button
                onClick={() => setActiveTab('clients')}
                className={`px-6 py-3 rounded-[16px] transition-all whitespace-nowrap ${
                  activeTab === 'clients'
                    ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                    : 'bg-transparent text-[#78350F]'
                }`}
              >
                🏛️ {t('clients')}
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setActiveTab('orders')}
                className={`px-6 py-3 rounded-[16px] transition-all whitespace-nowrap ${
                  activeTab === 'orders'
                    ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                    : 'bg-transparent text-[#78350F]'
                }`}
              >
                {t('orders')}
              </button>
              <button
                onClick={() => setActiveTab('menu')}
                className={`px-6 py-3 rounded-[16px] transition-all whitespace-nowrap ${
                  activeTab === 'menu'
                    ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                    : 'bg-transparent text-[#78350F]'
                }`}
              >
                {t('menu')}
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`px-6 py-3 rounded-[16px] transition-all whitespace-nowrap ${
                  activeTab === 'users'
                    ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                    : 'bg-transparent text-[#78350F]'
                }`}
              >
                {t('users')}
              </button>
              <button
                onClick={() => setActiveTab('statistics')}
                className={`px-6 py-3 rounded-[16px] transition-all whitespace-nowrap ${
                  activeTab === 'statistics'
                    ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                    : 'bg-transparent text-[#78350F]'
                }`}
              >
                {t('statistics')}
              </button>
            </>
          )}
        </div>

        {/* Super Admin Statistics Tab */}
        {activeTab === 'statistics' && isSuperAdmin && (
          <div className="space-y-6">
            {/* Overall Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 text-center">
                <p className="text-[#78350F] mb-2">🏛️ Университеты</p>
                <p className="text-[#F97316] text-3xl">{mockUniversities.length}</p>
              </div>
              <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 text-center">
                <p className="text-[#78350F] mb-2">🍽️ Столовые</p>
                <p className="text-[#F97316] text-3xl">{mockUniversities.reduce((sum, uni) => sum + uni.canteens.length, 0)}</p>
              </div>
              <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 text-center">
                <p className="text-[#78350F] mb-2">👥 Активных пользователей</p>
                <p className="text-[#F97316] text-3xl">{mockUniversities.reduce((sum, uni) => sum + uni.activeUsers, 0)}</p>
              </div>
              <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 text-center">
                <p className="text-[#78350F] mb-2">💰 Месячный доход</p>
                <p className="text-[#F97316] text-2xl">{mockUniversities.reduce((sum, uni) => sum + uni.monthlyRevenue, 0).toLocaleString()} {t('sum')}</p>
              </div>
            </div>

            {/* Weekly Revenue Chart */}
            <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6">
              <h3 className="mb-6 text-[#2D1B00] text-center">Недельная выручка</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={superAdminSalesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,158,11,0.2)" />
                  <XAxis dataKey="name" stroke="#78350F" />
                  <YAxis stroke="#78350F" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid rgba(245,158,11,0.2)',
                      borderRadius: '12px',
                      fontFamily: 'Poppins, sans-serif'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="revenue" fill="#F97316" radius={[8, 8, 0, 0]} name="Выручка (сум)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Clients Tab (Super Admin Only) */}
        {activeTab === 'clients' && isSuperAdmin && (
          <div className="space-y-6">
            {/* Universities List */}
            {mockUniversities.map((university) => (
              <div key={university.id} className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-[#2D1B00] mb-2">{university.name}</h3>
                    <div className="flex gap-4 text-sm text-[#78350F]">
                      <span>👥 {university.activeUsers} пользователей</span>
                      <span>💰 {university.monthlyRevenue.toLocaleString()} {t('sum')}/мес</span>
                      <span>📅 Подписка с {university.subscriptionDate}</span>
                    </div>
                  </div>
                </div>

                {/* Canteens List */}
                <div className="mt-4 space-y-3">
                  <p className="text-sm text-[#78350F]">Столовые ({university.canteens.length}):</p>
                  {university.canteens.map((canteen) => (
                    <div key={canteen.id} className="bg-[#FFF8E1] rounded-[16px] p-4 flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-[#2D1B00]">{canteen.name}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            canteen.status === 'active' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {canteen.status === 'active' ? '✓ Активна' : '○ Неактивна'}
                          </span>
                        </div>
                        <div className="flex gap-4 text-sm text-[#78350F]">
                          <span>📦 {canteen.dailyOrders} заказов/день</span>
                          <span>💰 {canteen.monthlyRevenue.toLocaleString()} {t('sum')}/мес</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Orders Tab (Canteen Admin Only) */}
        {activeTab === 'orders' && !isSuperAdmin && (
          <div>
            {/* Filter */}
            <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-4 mb-6 flex gap-3">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 rounded-[12px] transition-all ${
                  filterStatus === 'all'
                    ? 'bg-[#F97316] text-white'
                    : 'bg-[#FFF8E1] text-[#78350F]'
                }`}
              >
                {t('allOrders')}
              </button>
              <button
                onClick={() => setFilterStatus('inProgress')}
                className={`px-4 py-2 rounded-[12px] transition-all flex items-center gap-2 ${
                  filterStatus === 'inProgress'
                    ? 'bg-[#F97316] text-white'
                    : 'bg-[#FFF8E1] text-[#78350F]'
                }`}
              >
                🟡 {t('inProgress')}
              </button>
              <button
                onClick={() => setFilterStatus('ready')}
                className={`px-4 py-2 rounded-[12px] transition-all flex items-center gap-2 ${
                  filterStatus === 'ready'
                    ? 'bg-[#F97316] text-white'
                    : 'bg-[#FFF8E1] text-[#78350F]'
                }`}
              >
                🟢 {t('ready')}
              </button>
              <button
                onClick={() => setFilterStatus('expired')}
                className={`px-4 py-2 rounded-[12px] transition-all flex items-center gap-2 ${
                  filterStatus === 'expired'
                    ? 'bg-[#F97316] text-white'
                    : 'bg-[#FFF8E1] text-[#78350F]'
                }`}
              >
                ⚫ {t('expired')}
              </button>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] overflow-hidden">
              <table className="w-full">
                <thead className="bg-[#FFF8E1]">
                  <tr>
                    <th className="px-6 py-4 text-center text-[#78350F]">{t('orderNumber')}</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">{t('fullName')}</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">{t('menu')}</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">{t('pickupTime')}</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">{t('paymentType')}</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">{t('total')}</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">Статус</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-t border-[rgba(245,158,11,0.2)]">
                      <td className="px-6 py-4 text-center text-[#2D1B00]">#{order.id}</td>
                      <td className="px-6 py-4 text-center text-[#2D1B00]">{order.customer}</td>
                      <td className="px-6 py-4 text-center text-[#2D1B00]">{order.items.join(', ')}</td>
                      <td className="px-6 py-4 text-center text-[#2D1B00]">{order.pickupTime}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-2xl">
                          {order.paymentType === 'cash' ? '💵' : '💳'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-[#F97316]">{order.total.toLocaleString()} {t('sum')}</td>
                      <td className="px-6 py-4 text-center">{getStatusBadge(order.status)}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 justify-center">
                          {order.status === 'inProgress' && (
                            <button
                              onClick={() => handleMarkAsReady(order.id)}
                              className="bg-green-100 text-green-700 px-3 py-1 rounded-[8px] flex items-center gap-1 active:scale-95 transition-transform"
                            >
                              <CheckCircle className="w-4 h-4" />
                              {t('markAsReady')}
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteOrder(order.id)}
                            className="bg-red-100 text-red-700 px-3 py-1 rounded-[8px] flex items-center gap-1 active:scale-95 transition-transform"
                          >
                            <Trash2 className="w-4 h-4" />
                            {t('deleteOrder')}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab (Canteen Admin Only) */}
        {activeTab === 'users' && !isSuperAdmin && (
          <div>
            {/* Filter */}
            <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-4 mb-6 flex gap-3">
              <button
                onClick={() => setFilterRole('all')}
                className={`px-4 py-2 rounded-[12px] transition-all ${
                  filterRole === 'all'
                    ? 'bg-[#F97316] text-white'
                    : 'bg-[#FFF8E1] text-[#78350F]'
                }`}
              >
                {t('allUsers')}
              </button>
              <button
                onClick={() => setFilterRole('student')}
                className={`px-4 py-2 rounded-[12px] transition-all flex items-center gap-2 ${
                  filterRole === 'student'
                    ? 'bg-[#F97316] text-white'
                    : 'bg-[#FFF8E1] text-[#78350F]'
                }`}
              >
                🎓 {t('student')}
              </button>
              <button
                onClick={() => setFilterRole('teacher')}
                className={`px-4 py-2 rounded-[12px] transition-all flex items-center gap-2 ${
                  filterRole === 'teacher'
                    ? 'bg-[#F97316] text-white'
                    : 'bg-[#FFF8E1] text-[#78350F]'
                }`}
              >
                👨‍🏫 {t('teacher')}
              </button>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] overflow-hidden">
              <table className="w-full">
                <thead className="bg-[#FFF8E1]">
                  <tr>
                    <th className="px-6 py-4 text-center text-[#78350F]">ID</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">{t('fullName')}</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">{t('phoneNumber')}</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">{t('role')}</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">{t('registeredAt')}</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">{t('ordersCount')}</th>
                    <th className="px-6 py-4 text-center text-[#78350F]">Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {(filterRole === 'all' ? users : users.filter(u => u.role === filterRole)).map((user) => (
                    <tr key={user.id} className="border-t border-[rgba(245,158,11,0.2)]">
                      <td className="px-6 py-4 text-center text-[#2D1B00]">{user.id}</td>
                      <td className="px-6 py-4 text-center text-[#2D1B00]">{user.name}</td>
                      <td className="px-6 py-4 text-center text-[#2D1B00]">{user.phone}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          user.role === 'student' 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-purple-100 text-purple-700'
                        }`}>
                          {user.role === 'student' ? '🎓 ' : '👨‍🏫 '}
                          {t(user.role)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-[#78350F]">{user.registeredAt}</td>
                      <td className="px-6 py-4 text-center text-[#F97316]">{user.totalOrders}</td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => setUsers(users.filter(u => u.id !== user.id))}
                          className="bg-red-100 text-red-700 px-3 py-1 rounded-[8px] flex items-center gap-1 active:scale-95 transition-transform mx-auto"
                        >
                          <Trash2 className="w-4 h-4" />
                          {t('deleteUser')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Menu Tab (Canteen Admin Only) */}
        {activeTab === 'menu' && !isSuperAdmin && (
          <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-8 text-center">
            <p className="text-[#78350F]">{t('menu')} - В разработке</p>
          </div>
        )}

        {/* Statistics Tab (Canteen Admin Only) */}
        {activeTab === 'statistics' && !isSuperAdmin && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 text-center">
                <p className="text-[#78350F] mb-2">{t('totalOrders')}</p>
                <p className="text-[#F97316] text-3xl">190</p>
              </div>
              <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 text-center">
                <p className="text-[#78350F] mb-2">{t('totalUsers')}</p>
                <p className="text-[#F97316] text-3xl">{users.length}</p>
              </div>
              <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 text-center">
                <p className="text-[#78350F] mb-2">{t('revenue')}</p>
                <p className="text-[#F97316] text-3xl">3,420,000</p>
              </div>
              <div className="bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 text-center">
                <p className="text-[#78350F] mb-2">{t('activeOrders')}</p>
                <p className="text-[#F97316] text-3xl">{orders.filter(o => o.status === 'inProgress').length}</p>
              </div>
            </div>

            {/* Daily Sales Chart */}
            <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6">
              <h3 className="mb-6 text-[#2D1B00] text-center">{t('dailySales')}</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,158,11,0.2)" />
                  <XAxis dataKey="name" stroke="#78350F" />
                  <YAxis stroke="#78350F" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid rgba(245,158,11,0.2)',
                      borderRadius: '12px',
                      fontFamily: 'Poppins, sans-serif'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="sales" fill="#F97316" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Top Dishes */}
            <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6">
              <h3 className="mb-6 text-[#2D1B00] text-center">{t('topDishes')}</h3>
              <div className="space-y-4">
                {topDishes.map((dish, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-[#2D1B00] w-32">{dish.name}</span>
                    <div className="flex items-center gap-4 flex-1 justify-center">
                      <div className="w-48 bg-[#FFF8E1] rounded-full h-3 overflow-hidden">
                        <div 
                          className="bg-[#F97316] h-full rounded-full"
                          style={{ width: `${(dish.count / 50) * 100}%` }}
                        />
                      </div>
                      <span className="text-[#F97316] w-12 text-center">{dish.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
