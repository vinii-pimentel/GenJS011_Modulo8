// Cria um array, do tipo number, chamado setCores e inicializa
import input = require("readline-sync");
const setNum: Set<number> = new Set<number>([2,5,1,3,4,9,7,8,10,6]);

let num;

num = input.questionInt(`\n Digite numero que deseja buscar:`, {limitMessage: 'Digite um numero!'});

if (setNum.has(num)==true){
    console.log(`\nO numero ${num} foi encontrado!`);
}
else{
    console.log(`\nO numero ${num} não foi encontrado!`);
}