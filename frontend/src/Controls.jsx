import { useState } from 'react';
import { DollarSign, Play } from 'lucide-react';

function Controls({ onDeposit, onSpin, isSpinning, balance }) {
  const [depositAmount, setDepositAmount] = useState('');
  const [lines, setLines] = useState(3);
  const [betPerLine, setBetPerLine] = useState(10);

  const handleDepositClick = () => {
    const amt = parseFloat(depositAmount);
    if (!isNaN(amt)) {
      onDeposit(amt);
      setDepositAmount('');
    }
  };

  const handleSpinClick = () => {
    onSpin(lines, betPerLine);
  };

  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col gap-5 border-t border-white/20 relative">
      
      {/* Deposit Section */}
      <div className="flex flex-col gap-2">
        <label className="text-sm text-gray-300 font-semibold uppercase tracking-wider">Add Funds</label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
            <input 
              type="number" 
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-8 pr-3 text-white focus:outline-none focus:border-[--color-casino-neon] transition-colors"
              placeholder="0.00"
            />
          </div>
          <button 
            onClick={handleDepositClick}
            className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg font-bold transition-colors border border-white/10"
          >
            Deposit
          </button>
        </div>
      </div>

      <hr className="border-white/10" />

      {/* Betting Controls */}
      <div className="flex flex-col gap-2">
        <label className="text-sm text-gray-300 font-semibold uppercase tracking-wider">Lines to Bet (1-3)</label>
        <div className="flex gap-2">
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              onClick={() => setLines(num)}
              className={`flex-1 py-2 rounded-lg font-bold border transition-all ${
                lines === num 
                  ? 'bg-[--color-casino-neon] text-black border-[--color-casino-neon] shadow-[0_0_15px_rgba(0,240,255,0.4)]' 
                  : 'bg-black/40 text-white border-white/10 hover:bg-white/10'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm text-gray-300 font-semibold uppercase tracking-wider">Bet Per Line</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><DollarSign size={16} /></span>
          <input 
            type="number" 
            value={betPerLine}
            onChange={(e) => setBetPerLine(parseFloat(e.target.value) || 0)}
            className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-9 pr-3 text-white focus:outline-none focus:border-[--color-casino-gold] transition-colors"
          />
        </div>
        <div className="text-xs text-gray-400 text-right mt-1">
          Total Bet: ${(lines * betPerLine).toFixed(2)}
        </div>
      </div>

      {/* Spin Button */}
      <button 
        onClick={handleSpinClick}
        disabled={isSpinning || balance < (lines * betPerLine)}
        className="mt-2 relative group overflow-hidden bg-gradient-to-r from-[--color-casino-red] to-orange-500 text-white font-black text-xl py-4 rounded-xl shadow-[0_0_20px_rgba(230,57,70,0.5)] hover:shadow-[0_0_30px_rgba(230,57,70,0.8)] transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1 active:translate-y-0"
      >
        <div className="absolute inset-0 bg-white/20 w-full translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
        <div className="flex items-center justify-center gap-2">
          {isSpinning ? 'SPINNING...' : 'SPIN NOW'} <Play fill="currentColor" size={20} />
        </div>
      </button>

    </div>
  );
}

export default Controls;
