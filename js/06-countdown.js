// COMP690 Countdown
let countStr = prompt('Countdown from what number?') // Request number to countdown from
if(isNaN(countStr)){                                 // Validate if input is a number
    window.alert('You did not enter a number')       // If any input is not a number show error message
}
countNum = Number(countStr)                         // Convert string to number
if(countNum < 1){                                   // Validate if input is greater than cero
    window.alert('Number has to be greater than 0')  
}
for (let i = countNum; i >= 0; i--) {               // For Loop
    document.write('<br>')
    document.write(`${i}`)                          // Display countdown
}