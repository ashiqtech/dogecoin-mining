import React from 'react';
import { VipLevel, VipPlan } from '../types';
import { VIP_PLANS } from '../constants';
import { Rocket, Check, Star, Shield, Clock } from 'lucide-react';

interface UpgradePageProps {
  currentLevel: VipLevel;
  onUpgrade: (level: VipLevel) => void;
}

export const UpgradePage: React.FC<UpgradePageProps> = ({ currentLevel, onUpgrade }) => {
  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-500/20 mb-2">
            <Rocket className="text-blue-400" size={24} />
        </div>
        <h2 className="text-2xl font-bold">Boost Your Earnings</h2>
        <p className="text-telegram-hint text-sm">Upgrade to VIP to increase mining speed and enable withdrawals.</p>
      </div>

      <div className="space-y-4">
        {VIP_PLANS.filter(p => p.level !== VipLevel.FREE).map((plan) => {
           const isCurrent = currentLevel === plan.level;
           const isLocked = currentLevel < plan.level; // Simplified logic

           return (
            <div 
                key={plan.level} 
                className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isCurrent 
                    ? 'bg-[#1c1c1e] border-green-500/50 shadow-[0_0_20px_rgba(34,197,94,0.15)]' 
                    : 'bg-telegram-secondary border-white/5 hover:border-blue-500/30'
                }`}
            >
                {isCurrent && (
                    <div className="absolute top-3 right-3 bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                        <Check size={12} /> ACTIVE
                    </div>
                )}

                <div className="p-5">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                {plan.name}
                                {plan.level === VipLevel.VIP3 && <Star size={16} className="text-yellow-400 fill-yellow-400" />}
                            </h3>
                            <div className="text-telegram-hint text-xs mt-1 flex items-center gap-1">
                                <Clock size={12} /> Duration: {plan.durationDays} Days
                            </div>
                        </div>
                        <div className="text-right">
                             <div className="text-2xl font-bold text-telegram-doge">${plan.priceUsdt}</div>
                             <div className="text-xs text-telegram-hint">USDT</div>
                        </div>
                    </div>

                    <div className="bg-black/20 rounded-xl p-3 mb-4 flex items-center justify-between">
                         <div className="text-sm text-telegram-hint">Daily Income</div>
                         <div className="font-bold text-white">{plan.dailyRate} DOGE</div>
                    </div>

                    <ul className="space-y-2 mb-6">
                        {plan.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                                <div className="min-w-[16px]">
                                    <Check size={16} className="text-blue-500" />
                                </div>
                                {benefit}
                            </li>
                        ))}
                    </ul>

                    <button
                        disabled={isCurrent}
                        onClick={() => onUpgrade(plan.level)}
                        className={`w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-95 ${
                            isCurrent
                            ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                            : 'bg-telegram-button text-white hover:bg-blue-600 shadow-lg shadow-blue-500/20'
                        }`}
                    >
                        {isCurrent ? 'Current Plan' : 'Purchase Plan'}
                    </button>
                </div>
            </div>
           );
        })}
      </div>
      
      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-3">
        <Shield className="text-blue-400 shrink-0 mt-1" size={20} />
        <div>
            <h4 className="font-bold text-sm text-blue-100">Safe & Secure</h4>
            <p className="text-xs text-blue-200/70 mt-1">All deposits are verified by admin. Mining contracts are guaranteed for the duration specified.</p>
        </div>
      </div>
    </div>
  );
};