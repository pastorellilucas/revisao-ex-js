// fazer uma contagem entre 10 e 20
for(let i = 2; i <= 10; i++){
    console.log(i * 5);
}

let numero1 = Math.ceil (Math.random()*100);
let numero2 = Math.ceil (Math.random()*100);
// ordem crescente

if (numero1 > numero2) {
    console.log(numero2, numero1);
} else if (numero2 > numero1) {
    console.log(numero1, numero2);
} else {
    console.log(numero1, numero2);
}