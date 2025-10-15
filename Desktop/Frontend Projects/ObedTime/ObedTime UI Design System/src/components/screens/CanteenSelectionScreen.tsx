import React, { useState } from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';
import { UtensilsCrossed, MapPin, ArrowLeft } from 'lucide-react';

interface CanteenSelectionScreenProps {
  onSelect: (canteen: string) => void;
  onBack: () => void;
}

const canteens = [
  { 
    name: 'Главный корпус - Столовая №1', 
    nameUz: 'Asosiy bino - Oshxona №1', 
    photo: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop',
    location: 'Главный корпус, 1 этаж', 
    locationUz: 'Asosiy bino, 1-qavat' 
  },
  { 
    name: 'Учебный корпус 2 - Кафе', 
    nameUz: "O'quv binosi 2 - Kafe", 
    photo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
    location: 'Корпус 2, 2 этаж', 
    locationUz: '2-bino, 2-qavat' 
  },
  { 
    name: 'Общежитие - Столовая', 
    nameUz: "Talabalar turar joyi - Oshxona", 
    photo: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop',
    location: 'Общежитие, цокольный этаж', 
    locationUz: "Yotoqxona, pastki qavat" 
  },
];

export const CanteenSelectionScreen: React.FC<CanteenSelectionScreenProps> = ({ onSelect, onBack }) => {
  const { t, language } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFD580] flex flex-col">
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
          
          <div className="w-10"></div>
        </div>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-6 pb-10">

        <h2 className="mb-6 text-[#2D1B00] text-center">{t('selectCanteen')}</h2>

        <div className="space-y-4 mb-6 flex-1">
          {canteens.map((canteen, index) => {
            const displayName = language === 'ru' ? canteen.name : canteen.nameUz;
            const displayLocation = language === 'ru' ? canteen.location : canteen.locationUz;
            return (
              <div
                key={index}
                className={`bg-white rounded-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 transition-all ${
                  selected === displayName ? 'ring-2 ring-[#F97316]' : ''
                }`}
              >
                <div className="flex flex-col items-center text-center mb-4">
                  <div className="w-full h-40 mb-4 rounded-2xl overflow-hidden shadow-md">
                    <img 
                      src={canteen.photo} 
                      alt={displayName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-[#2D1B00] mb-2">{displayName}</h3>
                  <p className="text-[#78350F] text-sm flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {displayLocation}
                  </p>
                </div>
                <button
                  onClick={() => setSelected(displayName)}
                  className={`w-full py-3 rounded-[16px] transition-all flex items-center justify-center ${
                    selected === displayName
                      ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                      : 'bg-[#FFF8E1] text-[#F97316] border border-[rgba(245,158,11,0.2)]'
                  }`}
                >
                  {selected === displayName ? '✓ Выбрано' : t('continue')}
                </button>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => selected && onSelect(selected)}
          disabled={!selected}
          className={`w-full py-4 rounded-[20px] transition-all flex items-center justify-center ${
            selected
              ? 'bg-[#F97316] text-white shadow-[0_4px_12px_rgba(249,115,22,0.3)] active:scale-95'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {t('continue')}
        </button>
      </div>
    </div>
  );
};
