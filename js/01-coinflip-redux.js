// COMP690 Coin flip Redux
let coinFlip 
let numFlipStr = prompt('How many times do you want to flip the coin?') // Request how mny times flip
if(isNaN(numFlipStr)){                                                  // Validate if input is a number
    window.alert('You did not enter a number')                          // If any input is not a number show error message
}
numFlips = Number(numFlipStr)                                           // Convert string to number
for (let i = 1; i <= numFlips; i++) {
    let randomNum = Math.round(Math.random() )                          // Get a ramdom number number between 0.01 and 0.99, round to 0 or 1 
    if (randomNum === 0 )
        coinFlip = 'Heads'                                              // Set flip to Heads
 else {
        coinFlip = 'Tails'                                              // Set flip to Tails
    };
    document.write('<br>')
    document.write(`${coinFlip}`)
}