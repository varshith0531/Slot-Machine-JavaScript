import { useState, useEffect } from 'react';
import { Coins, AlertCircle } from 'lucide-react';
import { spin, transpose, getWinnings, SYMBOLS_COUNT } from './gameLogic';
import SlotMachine from './SlotMachine';
import Controls from './Controls';
import Dashboard from './Dashboard';

function App() {
  const [balance, setBalance] = useState(0);
  const [winnings, setWinnings] = useState(0);
  const [reels, setReels] = useState([
    ['💎', '7️⃣', '🍒'],
    ['🍋', '💎', '7️⃣'],
    ['🍒', '🍋', '💎']
  ]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [message, setMessage] = useState('Welcome to Neon Slots! Deposit to play.');

  const handleDeposit = (amount) => {
    if (amount > 0) {
      setBalance(balance + amount);
      setMessage(`Deposited $${amount}. Good luck!`);
    } else {
      setMessage('Invalid deposit amount.');
    }
  };

  const handleSpin = (lines, bet) => {
    if (balance <= 0) {
      setMessage('You have run out of money! Please deposit more.');
      return;
    }
    const totalBet = lines * bet;
    if (totalBet > balance) {
      setMessage('Insufficient balance for this bet.');
      return;
    }

    setBalance(balance - totalBet);
    setIsSpinning(true);
    setMessage('Spinning...');

    // Simulate spinning delay for animation
    setTimeout(() => {
      const spunReels = spin();
      const rows = transpose(spunReels);
      setReels(rows);
      
      const won = getWinnings(rows, bet, lines);
      setWinnings(won);
      setBalance((prev) => prev + won);
      
      if (won > 0) {
        setMessage(`Jackpot! You won $${won}!`);
      } else {
        setMessage('No win this time. Try again!');
      }
      setIsSpinning(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen p-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-4xl glass-panel rounded-3xl p-8 flex flex-col md:flex-row gap-8">
        
        {/* Left Side: Slot Machine */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[--color-casino-neon] to-[--color-casino-gold] drop-shadow-md tracking-wider">
            NEON SLOTS
          </h1>
          
          <SlotMachine reels={reels} isSpinning={isSpinning} />
          
          <div className="mt-8 text-center h-8">
            <p className={`text-lg font-semibold transition-opacity duration-300 ${winnings > 0 ? 'text-[--color-casino-gold] animate-pulse' : 'text-gray-300'}`}>
              {message}
            </p>
          </div>
        </div>

        {/* Right Side: Controls & Dashboard */}
        <div className="w-full md:w-80 flex flex-col gap-6">
          <Dashboard balance={balance} winnings={winnings} />
          <Controls 
            onDeposit={handleDeposit} 
            onSpin={handleSpin} 
            isSpinning={isSpinning} 
            balance={balance} 
          />
        </div>

      </div>
    </div>
  );
}

export default App;
