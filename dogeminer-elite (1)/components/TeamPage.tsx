import React from 'react';
import { User } from '../types';
import { Users, Copy, Share2, Gift } from 'lucide-react';

interface TeamPageProps {
  user: User;
}

export const TeamPage: React.FC<TeamPageProps> = ({ user }) => {
  const referralLink = `https://t.me/dogeminerbot?start=${user.referralCode}`;

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink);
    alert('Referral link copied!');
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-center text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">Invite Friends</h2>
            <p className="text-blue-100 text-sm mb-6">Earn up to 5% commission from your friends' deposits across 5 levels!</p>
            
            <div className="bg-black/20 backdrop-blur-md rounded-xl p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                    <code className="text-xs bg-black/30 p-2 rounded flex-1 text-left truncate text-blue-200">{referralLink}</code>
                    <button onClick={copyLink} className="bg-white text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition-colors">
                        <Copy size={16} />
                    </button>
                </div>
                <button className="w-full bg-white/20 hover:bg-white/30 transition-colors py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2">
                    <Share2 size={16} /> Share Link
                </button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
          <div className="bg-telegram-secondary p-4 rounded-xl border border-white/5 text-center">
             <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-purple-500/20 mb-2">
                <Users className="text-purple-400" size={20} />
             </div>
             <p className="text-2xl font-bold">{user.teamCount}</p>
             <p className="text-xs text-telegram-hint">Total Partners</p>
          </div>
          <div className="bg-telegram-secondary p-4 rounded-xl border border-white/5 text-center">
             <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-500/20 mb-2">
                <Gift className="text-green-400" size={20} />
             </div>
             <p className="text-2xl font-bold">0.00</p>
             <p className="text-xs text-telegram-hint">Total Earned (USDT)</p>
          </div>
      </div>

      <div className="bg-telegram-secondary rounded-2xl p-5 border border-white/5">
         <h3 className="font-bold text-sm mb-4">Commission Rates</h3>
         <div className="space-y-3">
             {[
                 { lvl: 1, percent: '5%' },
                 { lvl: 2, percent: '1%' },
                 { lvl: 3, percent: '1%' },
                 { lvl: 4, percent: '1%' },
                 { lvl: 5, percent: '1%' }
             ].map((item) => (
                 <div key={item.lvl} className="flex justify-between items-center text-sm border-b border-white/5 pb-2 last:border-0 last:pb-0">
                     <span className="text-gray-400">Level {item.lvl}</span>
                     <span className="font-bold text-telegram-doge">{item.percent}</span>
                 </div>
             ))}
         </div>
      </div>
    </div>
  );
};