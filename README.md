# 🎰 Neon Slots - Slot Machine Project

Welcome to **Neon Slots**, an interactive, premium slot machine game implementation. This project contains two distinct versions:
1. A terminal-based command-line interface (CLI) backend game.
2. A beautiful, high-fidelity React frontend web application styled with Tailwind CSS v4, dynamic animations, and neon aesthetics.

---

## 📂 Project Structure

```text
Slot-Machine-JavaScript/
├── backend/
│   ├── package.json        # CLI dependencies (prompt-sync)
│   └── project.js          # Terminal-based Slot Machine game
├── frontend/
│   ├── package.json        # Web app dependencies (React 19, Vite 8, Tailwind v4, Lucide)
│   ├── src/
│   │   ├── App.jsx         # Main App state and layout
│   │   ├── App.css         # Secondary layouts and custom page styles
│   │   ├── SlotMachine.jsx # Slot reels rendering and spinning animations
│   │   ├── Controls.jsx    # Betting controls and deposit form
│   │   ├── Dashboard.jsx   # Wallet balance and winnings dashboard
│   │   ├── gameLogic.js    # Core slot machine mathematics and calculations
│   │   ├── index.css       # Tailwind CSS import, theme variables, and global styles
│   │   └── main.jsx        # App entry point
│   ├── index.html          # Web page wrapper
│   └── vite.config.js      # Vite build configurations
└── README.md               # Main project documentation (this file)
```

---

## 🎮 Game Rules & Mathematics

The game operates on a **3x3 grid** of symbols. Winnings are determined based on matching symbols across the chosen horizontal betting lines.

### Symbol Configurations

| Symbol | Count in Reel | Payout Multiplier | Rarity |
| :---: | :---: | :---: | :---: |
| 💎 | 2 | **5x** | Very Rare |
| 7️⃣ | 4 | **4x** | Rare |
| 🍒 | 6 | **3x** | Uncommon |
| 🍋 | 8 | **2x** | Common |

### How It Works:
1. **Deposit Funds**: Add virtual money to your balance.
2. **Select Lines**: Bet on 1, 2, or 3 horizontal lines (starting from the top row).
3. **Bet Amount**: Choose the amount to bet *per line*. The total bet is `Lines × Bet Per Line`.
4. **Spin**: The reels spin randomly based on symbol probabilities.
5. **Win Calculation**: If a horizontal line has three identical symbols, you win:
   $$\text{Winnings} = \text{Bet Per Line} \times \text{Symbol Multiplier}$$
6. **Repeat**: Play again if you have remaining balance!

---

## 🛠️ Installation & Setup

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### 💻 Running the Backend (CLI)

The backend is a pure JavaScript terminal implementation.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the required prompt library:
   ```bash
   npm install
   ```
3. Launch the game:
   ```bash
   node project.js
   ```

### 🌐 Running the Frontend (Web App)

The frontend is a modern React application built with Vite and Tailwind CSS.

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the package dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the local address printed in the terminal (usually `http://localhost:5173`) in your browser.

---

## 🎨 Tech Stack & Styling Details

### Backend
- **Node.js**
- **prompt-sync**: For synchronous input handling in the terminal interface.

### Frontend
- **React 19 & Vite 8**: High-performance UI rendering and hot module reloading.
- **Tailwind CSS v4**: Utility-first CSS using the new `@theme` configuration directives.
- **Lucide React**: Clean and modern vector icon system.
- **Custom CSS Effects**:
  - **Glassmorphism**: Translucent panels with backdrop-blur overlays (`glass-panel`).
  - **Reel Animations**: Blur and scroll animations simulating mechanical slot reels (`spinning-reel`).
  - **Neon Glows**: Shadow filters mapped directly to casino colors.
