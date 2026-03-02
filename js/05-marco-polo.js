// COMP690 Marco Polo
for (let i = 1; i <= 100; i++) {
    document.write('<br>')
    document.write(`${i}`)
    if((i % 3 == 0) && (i % 5 == 0)){       // Write Marco Polo if multiple of 3 or 5
        document.write(' Marco Polo')
    }
    else if (i % 3 === 0){
        document.write(' Marco')            // Write Marco if multiple of 3
    }
    else
    {
        if ((i % 5 === 0))
        document.write(' Polo')             // Write Polo if multiple of 5
    }
}