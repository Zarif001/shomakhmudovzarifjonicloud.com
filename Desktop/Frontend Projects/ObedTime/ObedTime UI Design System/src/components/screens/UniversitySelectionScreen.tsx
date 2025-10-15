import React, { useState } from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';
import { GraduationCap } from 'lucide-react';

interface UniversitySelectionScreenProps {
  onSelect: (university: string) => void;
}

const universities = [
  { name: 'Ташкентский государственный экономический универитет', nameUz: "Toshkent Davlat Iqtisodiyot Universiteti", image: 'https://api.logobank.uz/media/logos_preview/TDIU-01.png' },
  { name: 'Ташкентский государственный юридический университет', nameUz: "Toshkent davlat yuridik universiteti", image: 'https://tsul.uz/front_assets/assets/img/logo_university/logo_ru.png' },
  { name: 'Ташкентский институт инженеров ирригации', nameUz: "Toshkent irrigatsiya muhandislari instituti", image: 'https://conmechydro.tiiame.uz/wp-content/uploads/2024/01/tiiame-jnhiujn.png' },
  { name: 'Университет мировой экономики и дипломатии', nameUz: "Jahon iqtisodiyoti va diplomatiya universiteti", image: 'https://admission.uwed.uz/assets/image/logo.png' },
];

export const UniversitySelectionScreen: React.FC<UniversitySelectionScreenProps> = ({ onSelect }) => {
  const { t, language } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFD580] flex flex-col">
      <div className="absolute top-6 right-6">
        <LanguageToggle />
      </div>

      <div className="flex-1 flex flex-col px-6 pt-20 pb-10">
        <div className="text-center mb-8">
          <Logo size="md" />
        </div>

        <h2 className="mb-6 text-[#2D1B00] text-center">{t('selectUniversity')}</h2>

        <div className="space-y-3 mb-6">
          {universities.map((university, index) => {
            const displayName = language === 'ru' ? university.name : university.nameUz;
            return (
              <button
                key={index}
                onClick={() => setSelected(displayName)}
                className={`w-full p-4 rounded-[16px] text-left transition-all flex items-center justify-between ${
                  selected === displayName
                    ? 'bg-[#F97316] text-white shadow-[0_2px_8px_rgba(249,115,22,0.3)]'
                    : 'bg-white text-[#2D1B00] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#FFF8E1] rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                    <img src={university.image}></img>
                  </div>
                  <span className="pr-2">{displayName}</span>
                </div>
                {selected === displayName && (
                  <span className="text-2xl">✓</span>
                )}
              </button>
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
