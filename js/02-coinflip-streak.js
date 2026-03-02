// COMP690 "Coin Flip Streak" game
let coinFlip 
while (true) {
    let randomNum = Math.round(Math.random() )                          // Get a ramdom number number between 0.01 and 0.99, round to 0 or 1 
    if (randomNum === 0 )
        {
        coinFlip = 'Heads'                                              // Set flip to Heads
        document.write('<br>')
        document.write(`${coinFlip}`)
        }
    else {
        {
        coinFlip = 'Tails'                                              // Set flip to Tails
        document.write('<br>')
        document.write(`${coinFlip}`)
        break
        }
    };
}

