
import input = require("readline-sync");
const arrayNum: Array<number> = new Array<number>(2,5,1,3,4,9,7,8,10,6);

let num;

num = input.questionInt(`\n Digite numero que deseja buscar:`, {limitMessage: 'Digite um numero!'});

if (arrayNum.includes(num)==true){
    console.log("\nA posição do numero é: " + arrayNum.indexOf(num));
}
else{
    console.log(`\nO numero ${num} não foi encontrado!`);
}