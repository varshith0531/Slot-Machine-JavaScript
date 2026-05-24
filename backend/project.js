// 1. Deposit some money-completed
// 2. Determine number of lines to bet on
// 3. collect the bet amount
// 4. spin the slot machine
// 5. check if the user won
// 6. give the user their winnings
// 7. play again

// this was the old stylr of writing function
// function deposit(){

// }
// deposit()

const prompt= require("prompt-sync")();

const ROWS=3;
const COLS=3;

const SYMBOLS_COUNT={
    A: 2,
    B: 4,
    C: 6,
    D: 8
}

const SYMBOL_VALUES={
    A: 5,
    B: 4,
    C: 3,
    D: 2
}

const deposit=()=>{
    while (true){
    const deposit_amount=prompt("Deposit Amount: ");
    const numberDepositAmount= parseFloat(deposit_amount);

    if (isNaN(numberDepositAmount)|| numberDepositAmount<=0){
        console.log("Invalid deposit amount, Try again.");
    }else{
        return numberDepositAmount;
    }
}

};

const getNumberOfLines=()=>{
    while (true){
    const numberOfLines=prompt("number of lines to bet on (1-3): ")
    const intNumberOfLines= parseFloat(numberOfLines);

    if (isNaN(intNumberOfLines)|| intNumberOfLines<=0 || intNumberOfLines>3){
        console.log("Invalid number of lines, Try again.")
    }else{
        return intNumberOfLines;
    }
}
};

const getBet=(balance,numberOfLines)=>{
    while(true){
        const bet=prompt("Bet amount per line: ");
        const intBet= parseFloat(bet);
        if(isNaN(intBet) || intBet<=0 || intBet > balance/numberOfLines){
            console.log("Invalid bet amount, Try again.");
        }else{
            return intBet;
        }
    }
};

const spin=()=>{
    const symbols=[];
    for(const [symbol,count] of Object.entries(SYMBOLS_COUNT)){
        for(let i=0;i<count;i++){
            symbols.push(symbol);
        }
    }
    const reels=[[],[],[]];
    for(let i=0;i<COLS;i++){
        const reelSymbols=[...symbols];
        for(let j=0;j<ROWS;j++){
            const randomIndex=Math.floor(Math.random()*reelSymbols.length);
            const selectedSymbol=reelSymbols[randomIndex];
            reels[i].push(selectedSymbol);
            reelSymbols.splice(randomIndex,1);
        }
    }
    return reels;
};

const transpose=(reels)=>{
    const rows=[];
    for(let i=0;i<ROWS;i++){
        rows.push([]);
        for(let j=0;j<COLS;j++){
            rows[i].push(reels[j][i]);
        }
    }
    return rows;
};

const printRows=(rows)=>{
    for(const row of rows){
        let rowString="";
        for(const[i,symbol] of row.entries()){
            rowString += symbol
            if(i != row.length-1){
                rowString += " | ";
            }
        }
        console.log(rowString)
    }
};

const getWinnings=(rows,bet,numberOfLines)=>{
    let winnings=0;
    for(let row=0;row<numberOfLines;row++){
        const symbols=rows[row];
        let allSame=true;
        for(const symbol of symbols){
            if(symbol != symbols[0]){
                allSame=false;
                break;
            }
        }
        if(allSame){
            winnings += bet * SYMBOL_VALUES[symbols[0]];
        }
    }
    return winnings;

};

const game=()=>{
    let balance = deposit();
    while (true){
        console.log("You have a balance of $" + balance.toString());
        const numberOfLines = getNumberOfLines();
        const bet= getBet(balance,numberOfLines);
        balance-= bet*numberOfLines;
        const reels=spin();
        const rows=transpose(reels);
        printRows(rows);
        const winnings=getWinnings(rows,bet,numberOfLines);
        balance+=winnings;
        console.log("You won, $" + winnings.toString());
        if(balance<=0){
            console.log("You ran out of money!");
            break;
        }else{
            const playAgain=prompt("Do you want to play again? (y/n): ");
            if(playAgain != "y"){
                break;
            }
        }
}
};
game();