
import React, { useState, useEffect } from 'react';
import { User, Tab } from '../types';
import { Zap, Timer, ChevronRight } from 'lucide-react';
import { VIP_PLANS, DOGE_LOGO_URL, DOGE_TO_USDT_RATE } from '../constants';

interface MiningPageProps {
  user: User;
  onMine: () => void;
  onNavigate: (tab: Tab) => void;
}

export const MiningPage: React.FC<MiningPageProps> = ({ user, onMine, onNavigate }) => {
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [canMine, setCanMine] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const now = Date.now();
      const nextMineTime = user.lastMineTime + 86400000; // 24 hours in ms
      const diff = nextMineTime - now;

      if (diff <= 0) {
        setCanMine(true);
        setTimeLeft("00:00:00");
      } else {
        setCanMine(false);
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTimeLeft(
          `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        );
      }
    };

    updateTimer(); // Initial call
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [user.lastMineTime]);

  // Calculate progress for the progress ring
  const calculateProgress = () => {
    if (canMine) return 100;
    const now = Date.now();
    const startTime = user.lastMineTime;
    const endTime = startTime + 86400000;
    const totalDuration = endTime - startTime;
    const elapsed = now - startTime;
    return Math.min(100, (elapsed / totalDuration) * 100);
  };
  
  const currentPlanName = VIP_PLANS.find(p => p.level === user.vipLevel)?.name || "Free";

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      
      {/* Balance Card - Click to go to Profile (Wallet) */}
      <div 
        onClick={() => onNavigate(Tab.PROFILE)}
        className="bg-gradient-to-br from-[#2c2c2e] to-[#1c1c1e] p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        <div className="relative z-10 flex flex-col items-center">
            <span className="text-telegram-hint text-sm font-medium uppercase tracking-wider mb-2">Mined Balance</span>
            <div className="flex items-center gap-2 mb-1">
                <img src={DOGE_LOGO_URL} alt="Doge" className="w-8 h-8" />
                <div className="text-4xl font-bold text-white">
                    {user.balanceDoge.toFixed(2)} <span className="text-lg text-yellow-500">DOGE</span>
                </div>
            </div>
            <div className="text-sm text-telegram-hint flex items-center gap-2">
                ≈ {(user.balanceDoge * DOGE_TO_USDT_RATE).toFixed(2)} USDT
            </div>
            <div className="absolute bottom-4 right-4 text-white/10">
                <ChevronRight />
            </div>
        </div>
      </div>

      {/* Mining Status */}
      <div className="flex justify-between gap-4">
         <div className="flex-1 bg-telegram-secondary p-4 rounded-2xl border border-white/5 flex flex-col items-center">
             <div className="bg-blue-500/20 p-2 rounded-full mb-2">
                <Zap size={20} className="text-blue-400" />
             </div>
             <span className="text-xs text-telegram-hint">Hash Rate</span>
             <span className="font-bold text-lg">{user.miningRate} <span className="text-xs text-yellow-500">DOGE/24h</span></span>
         </div>
         <div className="flex-1 bg-telegram-secondary p-4 rounded-2xl border border-white/5 flex flex-col items-center">
             <div className="bg-purple-500/20 p-2 rounded-full mb-2">
                <Timer size={20} className="text-purple-400" />
             </div>
             <span className="text-xs text-telegram-hint">Cycle</span>
             <span className="font-bold text-lg">24 <span className="text-xs text-gray-400">Hours</span></span>
         </div>
      </div>

      {/* Main Action Circle */}
      <div className="relative flex justify-center py-6">
        {/* Glow effect */}
        <div className={`absolute inset-0 bg-yellow-500/20 blur-[60px] rounded-full transform scale-75 transition-opacity duration-1000 ${canMine ? 'opacity-100' : 'opacity-20'}`}></div>
        
        <button
          onClick={onMine}
          disabled={!canMine}
          className={`relative w-64 h-64 rounded-full flex flex-col items-center justify-center transition-all duration-300 transform active:scale-95 border-8 shadow-2xl ${
            canMine 
              ? 'bg-gradient-to-b from-yellow-400 to-yellow-600 border-yellow-300/30 hover:scale-105 cursor-pointer' 
              : 'bg-[#242426] border-[#3a3a3c] cursor-not-allowed'
          }`}
        >
          {canMine ? (
            <>
                <img src={DOGE_LOGO_URL} alt="Mine" className="w-16 h-16 mb-2 animate-bounce" />
                <span className="text-2xl font-bold text-white drop-shadow-md">START</span>
                <span className="text-sm font-medium text-white/80 mt-1">Mining</span>
            </>
          ) : (
             <>
                 <div className="absolute inset-0 rounded-full border-8 border-yellow-500/30 clip-path-circle" style={{ clipPath: `circle(${calculateProgress()}% at 50% 50%)`}}></div>
                 <img src={DOGE_LOGO_URL} alt="Mining" className="w-12 h-12 mb-2 opacity-50 grayscale" />
                 <span className="text-3xl font-mono font-bold text-white tracking-wider">{timeLeft}</span>
                 <span className="text-xs text-telegram-hint mt-2">Mining in progress...</span>
             </>
          )}
        </button>
      </div>

      {/* Current Plan Banner */}
      <div 
        onClick={() => onNavigate(Tab.UPGRADE)}
        className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-xl p-4 flex items-center justify-between cursor-pointer active:opacity-80 transition-opacity"
      >
        <div className="flex flex-col">
            <span className="text-xs text-blue-300 font-medium uppercase">Current Plan</span>
            <span className="text-lg font-bold text-white">{currentPlanName}</span>
        </div>
        <div className="flex items-center gap-1 text-blue-400">
            <span className="text-sm font-medium">Upgrade</span>
            <ChevronRight size={16} />
        </div>
      </div>

    </div>
  );
};
