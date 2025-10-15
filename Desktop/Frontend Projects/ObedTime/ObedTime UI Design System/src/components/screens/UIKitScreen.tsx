import React from 'react';
import { Logo } from '../Logo';
import { LanguageToggle } from '../LanguageToggle';
import { useLanguage } from '../LanguageContext';
import { Plus, ShoppingCart, CheckCircle, User, Bell, ArrowLeft } from 'lucide-react';

export const UIKitScreen: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFD580] p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="mb-4 text-[#2D1B00]">ObedTime UI Kit</h1>
          <p className="text-[#78350F]">Complete design system components</p>
        </div>

        {/* Logo & Branding */}
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 mb-6">
          <h3 className="mb-4 text-[#2D1B00]">Logo & Branding</h3>
          <div className="flex flex-wrap gap-6 items-center">
            <Logo size="sm" />
            <Logo size="md" />
            <Logo size="lg" />
          </div>
        </div>

        {/* Colors */}
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 mb-6">
          <h3 className="mb-4 text-[#2D1B00]">Color Palette</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="w-full h-20 bg-[#F97316] rounded-[16px] mb-2"></div>
              <p className="text-[#2D1B00]">Primary</p>
              <code className="text-xs text-[#78350F]">#F97316</code>
            </div>
            <div>
              <div className="w-full h-20 bg-[#FCD34D] rounded-[16px] mb-2"></div>
              <p className="text-[#2D1B00]">Secondary</p>
              <code className="text-xs text-[#78350F]">#FCD34D</code>
            </div>
            <div>
              <div className="w-full h-20 bg-[#FFF8E1] rounded-[16px] border border-[rgba(245,158,11,0.2)] mb-2"></div>
              <p className="text-[#2D1B00]">Background</p>
              <code className="text-xs text-[#78350F]">#FFF8E1</code>
            </div>
            <div>
              <div className="w-full h-20 bg-[#FFD580] rounded-[16px] mb-2"></div>
              <p className="text-[#2D1B00]">Gradient End</p>
              <code className="text-xs text-[#78350F]">#FFD580</code>
            </div>
          </div>
        </div>

        {/* Typography */}
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 mb-6">
          <h3 className="mb-4 text-[#2D1B00]">Typography - Poppins</h3>
          <div className="space-y-3">
            <h1 className="text-[#2D1B00]">Heading 1</h1>
            <h2 className="text-[#2D1B00]">Heading 2</h2>
            <h3 className="text-[#2D1B00]">Heading 3</h3>
            <h4 className="text-[#2D1B00]">Heading 4</h4>
            <p className="text-[#2D1B00]">Body text - Regular</p>
            <p className="text-[#78350F]">Muted text</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 mb-6">
          <h3 className="mb-4 text-[#2D1B00]">Buttons</h3>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <button className="bg-[#F97316] text-white px-6 py-3 rounded-[20px] shadow-[0_4px_12px_rgba(249,115,22,0.3)] active:scale-95 transition-transform">
                Primary Button
              </button>
              <button className="bg-white text-[#F97316] px-6 py-3 rounded-[20px] shadow-[0_2px_8px_rgba(0,0,0,0.08)] active:scale-95 transition-transform">
                Secondary Button
              </button>
              <button className="bg-[#FFF8E1] text-[#F97316] px-6 py-3 rounded-[16px] border border-[rgba(245,158,11,0.2)] active:scale-95 transition-transform">
                Outlined Button
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="bg-[#F97316] text-white p-3 rounded-full shadow-[0_4px_12px_rgba(249,115,22,0.3)] active:scale-95 transition-transform">
                <Plus className="w-5 h-5" />
              </button>
              <button className="bg-white text-[#F97316] p-3 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.08)] active:scale-95 transition-transform">
                <ShoppingCart className="w-5 h-5" />
              </button>
              <button className="bg-[#FFF8E1] text-[#F97316] p-2 rounded-full">
                <Bell className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Input Fields */}
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 mb-6">
          <h3 className="mb-4 text-[#2D1B00]">Input Fields</h3>
          <div className="space-y-4 max-w-md">
            <div>
              <label className="block mb-2 text-[#78350F]">Text Input</label>
              <input
                type="text"
                placeholder="Enter text..."
                className="w-full px-4 py-3 bg-[#FFF8E1] border border-[rgba(245,158,11,0.2)] rounded-[16px] text-[#2D1B00] placeholder:text-[#78350F]/50 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              />
            </div>
            <div>
              <label className="block mb-2 text-[#78350F]">Dropdown</label>
              <select className="w-full px-4 py-3 bg-[#FFF8E1] border border-[rgba(245,158,11,0.2)] rounded-[16px] text-[#2D1B00] focus:outline-none focus:ring-2 focus:ring-[#F97316]">
                <option>12:00</option>
                <option>12:15</option>
                <option>12:30</option>
              </select>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 mb-6">
          <h3 className="mb-4 text-[#2D1B00]">Cards</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#FFF8E1] rounded-[20px] p-4 border border-[rgba(245,158,11,0.2)]">
              <h4 className="mb-2 text-[#2D1B00]">Card Title</h4>
              <p className="text-[#78350F]">Card content with soft background</p>
            </div>
            <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
              <h4 className="mb-2 text-[#2D1B00]">Elevated Card</h4>
              <p className="text-[#78350F]">Card with shadow elevation</p>
            </div>
          </div>
        </div>

        {/* Status Badges */}
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 mb-6">
          <h3 className="mb-4 text-[#2D1B00]">Status Badges</h3>
          <div className="flex flex-wrap gap-3">
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full inline-flex items-center gap-2">
              🟢 {t('ready')}
            </span>
            <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full inline-flex items-center gap-2">
              🟡 {t('inProgress')}
            </span>
            <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full inline-flex items-center gap-2">
              ⚫ {t('expired')}
            </span>
          </div>
        </div>

        {/* Language Toggle */}
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 mb-6">
          <h3 className="mb-4 text-[#2D1B00]">Language Toggle</h3>
          <LanguageToggle />
        </div>

        {/* Icons */}
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 mb-6">
          <h3 className="mb-4 text-[#2D1B00]">Icons (Lucide React)</h3>
          <div className="flex flex-wrap gap-4">
            <div className="flex flex-col items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-[#F97316]" />
              <span className="text-xs text-[#78350F]">ShoppingCart</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Plus className="w-6 h-6 text-[#F97316]" />
              <span className="text-xs text-[#78350F]">Plus</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <CheckCircle className="w-6 h-6 text-[#F97316]" />
              <span className="text-xs text-[#78350F]">CheckCircle</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <User className="w-6 h-6 text-[#F97316]" />
              <span className="text-xs text-[#78350F]">User</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Bell className="w-6 h-6 text-[#F97316]" />
              <span className="text-xs text-[#78350F]">Bell</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ArrowLeft className="w-6 h-6 text-[#F97316]" />
              <span className="text-xs text-[#78350F]">ArrowLeft</span>
            </div>
          </div>
        </div>

        {/* Shadows */}
        <div className="bg-white rounded-[24px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6">
          <h3 className="mb-4 text-[#2D1B00]">Shadow System</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.08)] p-4 text-center">
              <p className="text-[#78350F]">Small Shadow</p>
              <code className="text-xs">0_2px_8px</code>
            </div>
            <div className="bg-white rounded-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-4 text-center">
              <p className="text-[#78350F]">Medium Shadow</p>
              <code className="text-xs">0_4px_12px</code>
            </div>
            <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-4 text-center">
              <p className="text-[#78350F]">Large Shadow</p>
              <code className="text-xs">0_4px_16px</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
