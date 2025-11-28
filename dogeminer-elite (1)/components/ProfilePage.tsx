
import React, { useState } from 'react';
import { User, VipLevel } from '../types';
import { ADMIN_WALLET, SUPPORT_LINK, DOGE_LOGO_URL, DOGE_TO_USDT_RATE } from '../constants';
import { Wallet, LogOut, ExternalLink, Copy, HelpCircle, ArrowDownCircle, ArrowUpCircle, RefreshCw, X } from 'lucide-react';

interface ProfilePageProps {
  user: User;
  onLogout: () => void;
  onSwap: (amount: number) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user, onLogout, onSwap }) => {
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showSwap, setShowSwap] = useState(false);
  
  // Withdraw State
  const [withdrawAddress, setWithdrawAddress] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawPassword, setWithdrawPassword] = useState('');
  
  // Deposit State
  const [txId, setTxId] = useState('');

  // Swap State
  const [swapAmount, setSwapAmount] = useState('');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user.vipLevel < VipLevel.VIP1) {
        alert("You must be at least VIP 1 to withdraw.");
        return;
    }
    if (withdrawPassword !== user.securityPassword) {
      alert("Incorrect Security Password.");
      return;
    }
    const amount = parseFloat(withdrawAmount);
    if (amount > user.balanceUsdt) {
        alert("Insufficient balance.");
        return;
    }
    // Simulation
    alert(`Withdrawal request for ${amount} USDT submitted successfully! Admin will approve shortly.`);
    setShowWithdraw(false);
    setWithdrawAmount('');
    setWithdrawAddress('');
    setWithdrawPassword('');
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      alert(`Deposit request with TxID ${txId} submitted! Admin will verify.`);
      setShowDeposit(false);
      setTxId('');
  }

  const handleSwapSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSwap(parseFloat(swapAmount));
      setShowSwap(false);
      setSwapAmount('');
  }

  return (
    <div className="p-4 space-y-6">
       {/* Profile Header */}
       <div className="flex items-center gap-4 bg-telegram-secondary p-4 rounded-2xl border border-white/5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-500 to-yellow-600 flex items-center justify-center p-1">
                 <img src={DOGE_LOGO_URL} className="w-full h-full object-contain" alt="User" />
            </div>
            <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold truncate text-white">{user.username || user.email || user.id}</h2>
                <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${user.vipLevel > 0 ? 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30' : 'bg-gray-700 text-gray-400 border-gray-600'}`}>
                        VIP {user.vipLevel}
                    </span>
                    <span className="text-xs text-telegram-hint truncate">ID: {user.id}</span>
                </div>
            </div>
       </div>

       {/* Wallet Actions - 3 Columns */}
       <div className="grid grid-cols-3 gap-3">
            <button 
                onClick={() => setShowDeposit(true)}
                className="bg-[#2c2c2e] hover:bg-[#3a3a3c] p-3 rounded-xl border border-white/5 flex flex-col items-center gap-2 transition-colors group"
            >
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                    <ArrowDownCircle className="text-green-500" size={20} />
                </div>
                <span className="font-medium text-xs">Deposit</span>
            </button>

            <button 
                onClick={() => setShowSwap(true)}
                className="bg-[#2c2c2e] hover:bg-[#3a3a3c] p-3 rounded-xl border border-white/5 flex flex-col items-center gap-2 transition-colors group"
            >
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                    <RefreshCw className="text-blue-500" size={20} />
                </div>
                <span className="font-medium text-xs">Swap</span>
            </button>

            <button 
                onClick={() => setShowWithdraw(true)}
                className="bg-[#2c2c2e] hover:bg-[#3a3a3c] p-3 rounded-xl border border-white/5 flex flex-col items-center gap-2 transition-colors group"
            >
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center group-hover:bg-red-500/30 transition-colors">
                    <ArrowUpCircle className="text-red-500" size={20} />
                </div>
                <span className="font-medium text-xs">Withdraw</span>
            </button>
       </div>

       {/* Stats Grid */}
       <div className="grid grid-cols-2 gap-3">
           <div className="bg-telegram-secondary p-4 rounded-xl border border-white/5">
                <p className="text-xs text-telegram-hint mb-1">Mined Balance</p>
                <p className="text-xl font-bold text-white flex items-center gap-1">
                    {user.balanceDoge.toFixed(1)} <span className="text-xs font-normal text-yellow-500">DOGE</span>
                </p>
           </div>
           <div className="bg-telegram-secondary p-4 rounded-xl border border-white/5">
                <p className="text-xs text-telegram-hint mb-1">Wallet Balance</p>
                <p className="text-xl font-bold text-white">${user.balanceUsdt.toFixed(2)} <span className="text-xs font-normal text-gray-400">USDT</span></p>
           </div>
       </div>

       {/* Menu List */}
       <div className="bg-telegram-secondary rounded-xl overflow-hidden border border-white/5">
            <a href={SUPPORT_LINK} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors border-b border-white/5">
                <div className="flex items-center gap-3">
                    <HelpCircle size={20} className="text-blue-400" />
                    <span className="text-sm font-medium">Support Center</span>
                </div>
                <ExternalLink size={16} className="text-telegram-hint" />
            </a>
            <div 
                onClick={onLogout}
                className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors cursor-pointer text-red-400"
            >
                <div className="flex items-center gap-3">
                    <LogOut size={20} />
                    <span className="text-sm font-medium">Log Out</span>
                </div>
            </div>
       </div>

       {/* Deposit Modal */}
       {showDeposit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#1c1c1e] w-full max-w-sm rounded-2xl border border-white/10 p-6 space-y-4 relative">
                <button onClick={() => setShowDeposit(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X size={20} /></button>
                <h3 className="text-xl font-bold text-center">Deposit USDT (BEP20)</h3>
                <div className="bg-white/5 p-4 rounded-xl text-center break-all text-xs font-mono text-telegram-hint border border-dashed border-white/10 relative">
                    {ADMIN_WALLET}
                    <button 
                        onClick={() => copyToClipboard(ADMIN_WALLET)}
                        className="absolute top-2 right-2 p-1.5 bg-blue-500/20 rounded-md hover:bg-blue-500/30 transition-colors"
                    >
                        <Copy size={12} className="text-blue-400" />
                    </button>
                </div>
                <p className="text-xs text-center text-yellow-500 bg-yellow-500/10 p-2 rounded-lg">
                    Only send USDT on the BEP20 (BSC) network. Other tokens may be lost.
                </p>
                
                <form onSubmit={handleDepositSubmit} className="space-y-4">
                    <div>
                        <label className="text-xs text-telegram-hint block mb-1">Transaction ID (TxID)</label>
                        <input 
                            type="text" 
                            required
                            value={txId}
                            onChange={(e) => setTxId(e.target.value)}
                            placeholder="Enter transaction hash..."
                            className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500"
                        />
                    </div>
                    <button type="submit" className="w-full py-3 rounded-xl text-sm font-bold bg-telegram-button text-white">I have paid</button>
                </form>
            </div>
        </div>
       )}

       {/* Swap Modal */}
       {showSwap && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#1c1c1e] w-full max-w-sm rounded-2xl border border-white/10 p-6 space-y-4 relative">
                <button onClick={() => setShowSwap(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X size={20} /></button>
                <h3 className="text-xl font-bold text-center">Swap DOGE to USDT</h3>
                
                <div className="bg-telegram-secondary p-3 rounded-xl flex items-center justify-between border border-white/5">
                    <span className="text-xs text-telegram-hint">Market Rate</span>
                    <span className="text-sm font-bold">1 DOGE ≈ ${DOGE_TO_USDT_RATE} USDT</span>
                </div>

                <form onSubmit={handleSwapSubmit} className="space-y-4">
                    <div className="bg-black/20 p-4 rounded-xl border border-white/10">
                        <div className="flex justify-between mb-2">
                             <label className="text-xs text-telegram-hint">From (DOGE)</label>
                             <span className="text-xs text-telegram-hint">Bal: {user.balanceDoge.toFixed(2)}</span>
                        </div>
                        <input 
                            type="number" 
                            required
                            min="1"
                            max={user.balanceDoge}
                            value={swapAmount}
                            onChange={(e) => setSwapAmount(e.target.value)}
                            placeholder="0.00"
                            className="w-full bg-transparent text-xl font-bold focus:outline-none"
                        />
                    </div>

                    <div className="flex justify-center -my-2 relative z-10">
                         <div className="bg-[#2c2c2e] p-2 rounded-full border border-white/10">
                            <ArrowDownCircle className="text-blue-500" size={20} />
                         </div>
                    </div>

                    <div className="bg-black/20 p-4 rounded-xl border border-white/10">
                        <div className="flex justify-between mb-2">
                             <label className="text-xs text-telegram-hint">To (USDT)</label>
                        </div>
                        <div className="text-xl font-bold text-white">
                            {(parseFloat(swapAmount || '0') * DOGE_TO_USDT_RATE).toFixed(2)}
                        </div>
                    </div>

                    <button type="submit" className="w-full py-3 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20">
                        Confirm Swap
                    </button>
                </form>
            </div>
        </div>
       )}

       {/* Withdraw Modal */}
       {showWithdraw && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#1c1c1e] w-full max-w-sm rounded-2xl border border-white/10 p-6 space-y-4 relative">
                <button onClick={() => setShowWithdraw(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X size={20} /></button>
                <h3 className="text-xl font-bold text-center">Withdraw Funds</h3>
                <form onSubmit={handleWithdrawSubmit} className="space-y-4">
                    <div>
                        <label className="text-xs text-telegram-hint block mb-1">Amount (USDT)</label>
                        <div className="relative">
                            <input 
                                type="number" 
                                required
                                min="5"
                                value={withdrawAmount}
                                onChange={(e) => setWithdrawAmount(e.target.value)}
                                placeholder="Min 5 USDT"
                                className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 pr-12"
                            />
                            <button 
                                type="button" 
                                onClick={() => setWithdrawAmount(user.balanceUsdt.toString())}
                                className="absolute right-4 top-3 text-xs text-blue-400 font-bold"
                            >
                                MAX
                            </button>
                        </div>
                        <p className="text-[10px] text-telegram-hint mt-1 text-right">Available: {user.balanceUsdt.toFixed(2)} USDT</p>
                    </div>
                    <div>
                        <label className="text-xs text-telegram-hint block mb-1">Wallet Address (BEP20)</label>
                        <input 
                            type="text" 
                            required
                            value={withdrawAddress}
                            onChange={(e) => setWithdrawAddress(e.target.value)}
                            placeholder="0x..."
                            className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500"
                        />
                        <p className="text-[10px] text-yellow-500/70 mt-1">Make sure to use a BEP20 (BSC) address.</p>
                    </div>
                    <div>
                        <label className="text-xs text-telegram-hint block mb-1">Security Password</label>
                        <input 
                            type="password" 
                            required
                            maxLength={6}
                            value={withdrawPassword}
                            onChange={(e) => setWithdrawPassword(e.target.value)}
                            placeholder="****"
                            className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500"
                        />
                    </div>
                    <button type="submit" className="w-full py-3 rounded-xl text-sm font-bold bg-telegram-button text-white">Withdraw</button>
                </form>
            </div>
        </div>
       )}
    </div>
  );
};
