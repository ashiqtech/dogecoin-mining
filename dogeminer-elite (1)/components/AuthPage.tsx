
import React, { useState } from 'react';
import { User, VipLevel } from '../types';
import { Mail, Send, Lock, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { DOGE_LOGO_URL } from '../constants';

interface AuthPageProps {
  onLogin: (user: User) => void;
}

type AuthMethod = 'telegram' | 'gmail';

export const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [method, setMethod] = useState<AuthMethod>('telegram');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    securityPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic Validation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }
    if (formData.securityPassword.length < 4) {
      alert("Security password must be at least 4 digits.");
      return;
    }

    // Create User Object
    const newUser: User = {
      id: "user_" + Math.floor(Math.random() * 1000000),
      username: method === 'telegram' ? formData.username : undefined,
      email: method === 'gmail' ? formData.email : undefined,
      securityPassword: formData.securityPassword,
      balanceDoge: 0,
      balanceUsdt: 0,
      vipLevel: VipLevel.FREE,
      lastMineTime: 0,
      miningRate: 1, // Default Free Plan Rate
      referralCode: "DOGE" + Math.floor(Math.random() * 10000),
      teamCount: 0
    };

    onLogin(newUser);
  };

  return (
    <div className="min-h-screen bg-[#1c1c1e] text-white p-6 flex flex-col justify-center animate-fade-in">
      
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 mx-auto mb-4 drop-shadow-2xl">
          <img src={DOGE_LOGO_URL} alt="Doge Logo" className="w-full h-full object-contain animate-pulse-slow" />
        </div>
        <h1 className="text-2xl font-bold tracking-wide mb-1 text-yellow-500">DogeMiner Elite</h1>
        <p className="text-gray-400 text-sm">Start your cloud mining journey</p>
      </div>

      {/* Auth Method Tabs */}
      <div className="bg-[#2c2c2e] p-1 rounded-xl flex mb-6 border border-white/5">
        <button
          onClick={() => setMethod('telegram')}
          className={`flex-1 py-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
            method === 'telegram' 
              ? 'bg-[#0088cc] text-white shadow-md' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Send size={16} /> Signup with Telegram
        </button>
        <button
          onClick={() => setMethod('gmail')}
          className={`flex-1 py-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
            method === 'gmail' 
              ? 'bg-red-500 text-white shadow-md' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Mail size={16} /> Signup with Gmail
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Identity Field */}
        <div>
          <label className="text-xs text-gray-400 ml-1 mb-1 block">
            {method === 'telegram' ? 'Telegram Username' : 'Gmail Address'}
          </label>
          <div className="relative">
            <div className="absolute left-4 top-3.5 text-gray-500">
              {method === 'telegram' ? <Send size={18} /> : <Mail size={18} />}
            </div>
            <input
              type={method === 'telegram' ? 'text' : 'email'}
              required
              className="w-full bg-[#2c2c2e] border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500 transition-colors"
              placeholder={method === 'telegram' ? '@username' : 'example@gmail.com'}
              value={method === 'telegram' ? formData.username : formData.email}
              onChange={(e) => setFormData(prev => ({
                ...prev, 
                [method === 'telegram' ? 'username' : 'email']: e.target.value
              }))}
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="text-xs text-gray-400 ml-1 mb-1 block">Login Password</label>
          <div className="relative">
            <div className="absolute left-4 top-3.5 text-gray-500">
              <Lock size={18} />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              className="w-full bg-[#2c2c2e] border border-white/5 rounded-xl py-3 pl-12 pr-12 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500 transition-colors"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3.5 text-gray-500 hover:text-white"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="text-xs text-gray-400 ml-1 mb-1 block">Confirm Password</label>
          <div className="relative">
            <div className="absolute left-4 top-3.5 text-gray-500">
              <Lock size={18} />
            </div>
            <input
              type="password"
              required
              minLength={6}
              className="w-full bg-[#2c2c2e] border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500 transition-colors"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
            />
          </div>
        </div>

        {/* Security Password */}
        <div>
          <label className="text-xs text-gray-400 ml-1 mb-1 block">Security Password (For Withdrawals)</label>
          <div className="relative">
            <div className="absolute left-4 top-3.5 text-gray-500">
              <ShieldCheck size={18} />
            </div>
            <input
              type="password"
              required
              minLength={4}
              maxLength={6}
              inputMode="numeric"
              className="w-full bg-[#2c2c2e] border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500 transition-colors"
              placeholder="123456"
              value={formData.securityPassword}
              onChange={(e) => setFormData(prev => ({ ...prev, securityPassword: e.target.value }))}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-bold py-4 rounded-xl shadow-lg shadow-yellow-500/20 active:scale-[0.98] transition-all mt-4"
        >
          Sign Up Now
        </button>

      </form>

      <p className="text-center text-xs text-gray-500 mt-6">
        By signing up, you agree to our Terms of Service.
      </p>
    </div>
  );
};
