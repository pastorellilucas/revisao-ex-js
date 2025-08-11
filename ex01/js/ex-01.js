// gerar o array
const numeros = [];

// colocar os números no array
for(let i = 0; i <= 9; i++){
    numeros.push(Math.ceil(Math.random()*100));
}

console.log(numeros);

// procurar por um número qualquer (50)
// usar um outro for que irá percorrer o array e para cada número ele irá verificar se existe esse número

// sortear um número a ser procurado
const numeroSorteado = (Math.ceil(Math.random()*100));

let totalEncontrados = 0;
numeros.forEach(numero => {
    if(numero === 50){
        totalEncontrados++;
    }
})

console.log(`Número Procurado = ${numeroSorteado}`);
console.log(`Total de Números encontrados = ${totalEncontrados}`);

// exibir quantos números existem entre 20 e 50
let numerosIntervalo = 0;
numeros.forEach(numero => {
    if ((numero >= 1) && (numero <= 5)) {
        numerosIntervalo++;
    }
})

console.log(`Quantidade de números entre 20 e 50 = ${numerosIntervalo}`);

// exibir os números pares
numeros.forEach(numero => {
    if (numero % 2 === 0) {
        console.log(numero);
    } else {
        console.log(`${numero} é ímpar`);
    }
})

