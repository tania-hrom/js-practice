function myFunction(text, timeOut) {
    setTimeout(() => {
        console.log(`${text}`)
    }, timeOut)
}

myFunction(`Print my text`, 5000);
