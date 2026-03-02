// COMP690 Odd or even
for (let i = 1; i <= 15; i++) {
    document.write('<br>')
    document.write(`${i}`)
    if((i % 2) == 1)                // Check if odd or even
        document.write(' Odd')
        else
        document.write(' Even')
    }
