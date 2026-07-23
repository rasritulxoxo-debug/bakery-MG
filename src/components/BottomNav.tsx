import React from 'react';
import { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const navItems: { id: TabType; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'แดชบอร์ด', icon: 'dashboard' },
    { id: 'inventory', label: 'คลังวัตถุดิบ', icon: 'inventory_2' },
    { id: 'recipes', label: 'สูตรขนม', icon: 'menu_book' },
    { id: 'sales', label: 'ยอดขาย', icon: 'payments' },
    { id: 'users', label: 'สิทธิ์ผู้ใช้', icon: 'admin_panel_settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 rounded-t-2xl bg-white shadow-[0_-4px_16px_0_rgba(144,77,0,0.12)] border-t border-slate-100 flex justify-around items-center h-20 px-2 pb-safe max-w-4xl mx-auto">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer ${
              isActive
                ? 'bg-[#e6e3d3] text-[#1c1c13] rounded-full px-3.5 sm:px-5 py-1.5 font-semibold shadow-xs'
                : 'text-slate-500 hover:text-slate-800 px-2 sm:px-4 py-1'
            }`}
          >
            <span 
              className={`material-symbols-outlined text-xl sm:text-2xl ${isActive ? 'fill-1 text-[#8d4b00]' : ''}`}
            >
              {item.icon}
            </span>
            <span className="text-[10px] sm:text-[11px] leading-tight font-medium mt-0.5 whitespace-nowrap">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
