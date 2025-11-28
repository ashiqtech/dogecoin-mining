
import { VipLevel, VipPlan } from './types';

export const ADMIN_WALLET = "0x6276807869ff608bf0d2a02e10136969bd4353c4";
export const SUPPORT_LINK = "https://t.me/dogecoinmininghepcenter20261";
export const DOGE_TO_USDT_RATE = 0.10;
export const DOGE_LOGO_URL = "https://upload.wikimedia.org/wikipedia/en/d/d0/Dogecoin_Logo.png";

export const VIP_PLANS: VipPlan[] = [
  {
    level: VipLevel.FREE,
    name: "Free Starter",
    priceUsdt: 0,
    dailyRate: 1,
    durationDays: 365,
    benefits: ["Basic Mining Speed", "No Withdrawal"]
  },
  {
    level: VipLevel.VIP1,
    name: "VIP 1 Miner",
    priceUsdt: 15,
    dailyRate: 5,
    durationDays: 60,
    benefits: ["5x Speed", "Withdrawals Enabled", "Priority Support"]
  },
  {
    level: VipLevel.VIP2,
    name: "VIP 2 Pro",
    priceUsdt: 30,
    dailyRate: 12,
    durationDays: 120,
    benefits: ["12x Speed", "Lower Fees", "Team Bonus 2%"]
  },
  {
    level: VipLevel.VIP3,
    name: "VIP 3 Whale",
    priceUsdt: 60,
    dailyRate: 30,
    durationDays: 240,
    benefits: ["30x Speed", "Instant Withdraw", "Team Bonus 5%"]
  }
];

export const MOCK_LEADERBOARD = [
  { id: 1, name: "CryptoKing99", amount: "5,430 USDT" },
  { id: 2, name: "DogeMaster", amount: "4,120 USDT" },
  { id: 3, name: "ElonFan", amount: "3,890 USDT" },
  { id: 4, name: "ToTheMoon", amount: "2,450 USDT" },
  { id: 5, name: "MinerX", amount: "1,200 USDT" },
  { id: 6, name: "DiamondHands", amount: "980 USDT" },
  { id: 7, name: "Satoshi_V", amount: "850 USDT" },
  { id: 8, name: "HodlGang", amount: "720 USDT" },
  { id: 9, name: "AltcoinGem", amount: "640 USDT" },
  { id: 10, name: "Web3User", amount: "500 USDT" },
];
