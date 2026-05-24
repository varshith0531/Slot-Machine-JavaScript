import { Wallet, Trophy } from 'lucide-react';

function Dashboard({ balance, winnings }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      
      {/* Balance Card */}
      <div className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-[--color-casino-neon]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="flex items-center gap-2 text-gray-300 mb-1 z-10">
          <Wallet size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">Balance</span>
        </div>
        <div className="text-2xl font-black text-white z-10">
          ${balance.toFixed(2)}
        </div>
      </div>

      {/* Winnings Card */}
      <div className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-[--color-casino-gold]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="flex items-center gap-2 text-[--color-casino-gold] mb-1 z-10">
          <Trophy size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">Last Win</span>
        </div>
        <div className={`text-2xl font-black z-10 ${winnings > 0 ? 'text-[--color-casino-gold] drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]' : 'text-gray-500'}`}>
          ${winnings.toFixed(2)}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
