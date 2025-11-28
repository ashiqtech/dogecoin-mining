import React from 'react';
import { Tab } from '../types';
import { Pickaxe, Trophy, Users, TrendingUp, User } from 'lucide-react';

interface LayoutProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const Layout: React.FC<LayoutProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: Tab.MINE, label: 'Mine', icon: Pickaxe },
    { id: Tab.LEADERBOARD, label: 'Top', icon: Trophy },
    { id: Tab.TEAM, label: 'Team', icon: Users },
    { id: Tab.UPGRADE, label: 'Upgrade', icon: TrendingUp },
    { id: Tab.PROFILE, label: 'Me', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-telegram-secondary border-t border-white/10 pb-safe pt-2 px-2 z-50">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center p-2 min-w-[64px] transition-all duration-200 ${
                isActive ? 'text-telegram-button' : 'text-telegram-hint hover:text-white'
              }`}
            >
              <item.icon
                size={24}
                className={`mb-1 transition-transform duration-200 ${isActive ? 'scale-110 stroke-[2.5px]' : 'scale-100'}`}
              />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
      {/* iOS Home Indicator Spacer */}
      <div className="h-4 w-full"></div>
    </div>
  );
};