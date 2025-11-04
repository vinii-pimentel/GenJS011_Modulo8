// Cria um array, do tipo number, chamado arrayCores e inicializa
import input = require("readline-sync");
const arrayCores: Array<string> = new Array<string>;

let cor;

console.log(`Insira o nome de 5 cores:`);

for(let i=0;i<5;i++){

    cor = input.question(`\n Digite o nome dar cor ${i+1}:\n`, {limitMessage: 'Digite o nome de um cor'});
    arrayCores[i]=cor;
}

console.log(`\nLista de Cores escolhidas:`);

for(let x of arrayCores){
    console.log(`${x}`);
}

console.log(`\nLista de Cores em ordem alfabética:`);
arrayCores.sort();

for(let x of arrayCores){
    console.log(`${x}`);
}
