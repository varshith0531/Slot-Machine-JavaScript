import { SYMBOL_VALUES } from './gameLogic';

const symbolColors = {
  '💎': 'drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]',
  '7️⃣': 'drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]',
  '🍒': 'drop-shadow-[0_0_10px_rgba(34,197,94,0.8)]',
  '🍋': 'drop-shadow-[0_0_10px_rgba(234,179,8,0.8)]',
};

function SlotMachine({ reels, isSpinning }) {
  return (
    <div className="bg-black/60 p-4 rounded-2xl border-4 border-[#333] shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] relative overflow-hidden">
      {/* Decorative Lights */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[--color-casino-neon] to-transparent opacity-50"></div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[--color-casino-neon] to-transparent opacity-50"></div>
      
      <div className="grid grid-cols-3 gap-2 md:gap-4 relative z-10">
        {reels[0].map((_, colIndex) => (
          <div key={colIndex} className="flex flex-col gap-2 md:gap-4">
            {reels.map((row, rowIndex) => (
              <div 
                key={`${rowIndex}-${colIndex}`} 
                className={`w-20 h-20 md:w-24 md:h-24 bg-[#111] rounded-xl flex flex-col items-center justify-center border border-white/5 shadow-inner ${isSpinning ? 'spinning-reel' : ''}`}
                style={{ animationDelay: `${colIndex * 0.1}s` }}
              >
                <span className={`text-4xl md:text-5xl font-black ${symbolColors[row[colIndex]]}`}>
                  {row[colIndex]}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
      
      {/* Winning Line Overlay - Static placeholder for aesthetic */}
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-red-500/20 z-0 shadow-[0_0_10px_rgba(255,0,0,0.5)]"></div>
    </div>
  );
}

export default SlotMachine;
