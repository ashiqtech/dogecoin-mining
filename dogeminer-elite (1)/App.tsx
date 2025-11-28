
import React, { useState, useEffect } from 'react';
import { Tab, User, VipLevel } from './types';
import { VIP_PLANS, DOGE_LOGO_URL, DOGE_TO_USDT_RATE } from './constants';
import { Layout } from './components/Layout';
import { AuthPage } from './components/AuthPage';
import { MiningPage } from './components/MiningPage';
import { LeaderboardPage } from './components/LeaderboardPage';
import { TeamPage } from './components/TeamPage';
import { UpgradePage } from './components/UpgradePage';
import { ProfilePage } from './components/ProfilePage';
import { User as UserIcon } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.MINE);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load from local storage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('doge_miner_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  // Save to local storage on change
  useEffect(() => {
    if (!isLoading && user) {
      localStorage.setItem('doge_miner_user', JSON.stringify(user));
    }
  }, [user, isLoading]);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('doge_miner_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    localStorage.removeItem('doge_miner_user');
    setUser(null);
    setActiveTab(Tab.MINE);
  };

  const handleMine = () => {
    if (!user) return;
    const now = Date.now();
    // 24 hours in ms = 86400000
    if (now - user.lastMineTime < 86400000) return;

    const minedAmount = user.miningRate;
    
    setUser(prev => {
        if (!prev) return null;
        return {
            ...prev,
            balanceDoge: prev.balanceDoge + minedAmount,
            // REMOVED AUTO SWAP: Users must manually swap DOGE to USDT
            lastMineTime: now
        }
    });
  };

  const handleSwap = (amountDoge: number) => {
    if (!user) return;
    if (amountDoge <= 0) {
        alert("Please enter a valid amount.");
        return;
    }
    if (amountDoge > user.balanceDoge) {
        alert("Insufficient DOGE balance.");
        return;
    }

    const usdtReceived = amountDoge * DOGE_TO_USDT_RATE;

    setUser(prev => {
        if (!prev) return null;
        return {
            ...prev,
            balanceDoge: prev.balanceDoge - amountDoge,
            balanceUsdt: prev.balanceUsdt + usdtReceived
        }
    });

    alert(`Successfully swapped ${amountDoge} DOGE to ${usdtReceived.toFixed(2)} USDT!`);
  };

  const handleUpgrade = (planLevel: VipLevel) => {
    if (!user) return;
    const plan = VIP_PLANS.find(p => p.level === planLevel);
    if (!plan) return;

    // Simulation: Check balance (assuming USDT is used for upgrades)
    if (user.balanceUsdt < plan.priceUsdt) {
        alert(`Insufficient USDT balance. You need ${plan.priceUsdt} USDT.`);
        return;
    }

    setUser(prev => {
        if (!prev) return null;
        return {
            ...prev,
            balanceUsdt: prev.balanceUsdt - plan.priceUsdt,
            vipLevel: planLevel,
            miningRate: plan.dailyRate
        }
    });
    
    alert(`Successfully upgraded to ${plan.name}!`);
    setActiveTab(Tab.MINE);
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center bg-telegram-bg text-telegram-text">Loading...</div>;

  // Render Auth Page if no user is logged in
  if (!user) {
    return <AuthPage onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case Tab.MINE:
        return <MiningPage user={user} onMine={handleMine} onNavigate={setActiveTab} />;
      case Tab.LEADERBOARD:
        return <LeaderboardPage />;
      case Tab.TEAM:
        return <TeamPage user={user} />;
      case Tab.UPGRADE:
        return <UpgradePage currentLevel={user.vipLevel} onUpgrade={handleUpgrade} />;
      case Tab.PROFILE:
        return <ProfilePage user={user} onLogout={handleLogout} onSwap={handleSwap} />;
      default:
        return <MiningPage user={user} onMine={handleMine} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="bg-telegram-bg min-h-screen text-telegram-text pb-24 font-sans">
        {/* Header - Simple Mobile Header */}
        <div className="sticky top-0 z-50 bg-telegram-secondary/90 backdrop-blur-md px-4 py-3 flex justify-between items-center border-b border-white/5 shadow-lg">
            <div className="flex items-center gap-2">
                 <img src={DOGE_LOGO_URL} alt="Doge" className="w-8 h-8 drop-shadow-md" />
                 <h1 className="font-bold text-lg tracking-wide text-yellow-500">DogeMiner</h1>
            </div>
            <div className="flex items-center gap-2 bg-black/20 px-3 py-1 rounded-full border border-white/5">
                <UserIcon size={14} className="text-telegram-hint" />
                <span className="text-sm font-medium truncate max-w-[120px]">
                  {user.username || user.email || user.id}
                </span>
            </div>
        </div>

        {/* Main Content */}
        <main className="max-w-md mx-auto min-h-[80vh]">
            {renderContent()}
        </main>

        {/* Bottom Navigation */}
        <Layout activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
