import React from 'react';
import { MOCK_LEADERBOARD } from '../constants';
import { Trophy, Medal } from 'lucide-react';

export const LeaderboardPage: React.FC = () => {
  return (
    <div className="p-4 space-y-6 pb-24">
       <div className="text-center">
            <h2 className="text-2xl font-bold mb-1">Top Miners</h2>
            <p className="text-telegram-hint text-sm">Best performers this week</p>
       </div>

       {/* Top 3 Podium */}
       <div className="flex justify-center items-end gap-2 mb-8 mt-4">
            {/* 2nd Place */}
            <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full border-2 border-gray-400 bg-gray-800 flex items-center justify-center relative mb-2">
                     <span className="font-bold text-xl text-gray-300">2</span>
                     <Medal className="absolute -bottom-2 text-gray-400 bg-gray-900 rounded-full p-0.5" size={20} />
                </div>
                <span className="text-xs font-bold text-gray-300 mb-0.5 max-w-[80px] truncate">{MOCK_LEADERBOARD[1].name}</span>
                <span className="text-[10px] text-telegram-hint">{MOCK_LEADERBOARD[1].amount}</span>
                <div className="w-20 h-24 bg-gradient-to-t from-gray-800 to-gray-700/50 rounded-t-lg mt-2"></div>
            </div>

            {/* 1st Place */}
            <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full border-2 border-yellow-400 bg-yellow-900/30 flex items-center justify-center relative mb-2">
                    <Trophy className="text-yellow-400" size={32} />
                    <div className="absolute -top-6 text-yellow-500 animate-bounce">👑</div>
                </div>
                <span className="text-sm font-bold text-yellow-400 mb-0.5 max-w-[100px] truncate">{MOCK_LEADERBOARD[0].name}</span>
                <span className="text-xs text-telegram-hint font-medium">{MOCK_LEADERBOARD[0].amount}</span>
                <div className="w-24 h-32 bg-gradient-to-t from-yellow-600/40 to-yellow-500/10 rounded-t-lg mt-2 border-t border-yellow-500/20"></div>
            </div>

            {/* 3rd Place */}
            <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full border-2 border-orange-700 bg-orange-900/20 flex items-center justify-center relative mb-2">
                     <span className="font-bold text-xl text-orange-700">3</span>
                     <Medal className="absolute -bottom-2 text-orange-700 bg-gray-900 rounded-full p-0.5" size={20} />
                </div>
                <span className="text-xs font-bold text-orange-600 mb-0.5 max-w-[80px] truncate">{MOCK_LEADERBOARD[2].name}</span>
                <span className="text-[10px] text-telegram-hint">{MOCK_LEADERBOARD[2].amount}</span>
                <div className="w-20 h-20 bg-gradient-to-t from-orange-900/40 to-orange-800/10 rounded-t-lg mt-2"></div>
            </div>
       </div>

       {/* List */}
       <div className="bg-telegram-secondary rounded-2xl overflow-hidden border border-white/5">
           {MOCK_LEADERBOARD.slice(3).map((user, index) => (
             <div key={user.id} className="flex items-center justify-between p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                 <div className="flex items-center gap-4">
                     <span className="w-6 text-center text-sm font-bold text-telegram-hint">#{index + 4}</span>
                     <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">
                        {user.name.substring(0, 1)}
                     </div>
                     <span className="font-medium text-sm">{user.name}</span>
                 </div>
                 <span className="font-bold text-sm text-telegram-doge">{user.amount}</span>
             </div>
           ))}
       </div>
    </div>
  );
};