
import input = require("readline-sync");
const setNum: Set<number> = new Set<number>;

let num;

for(let i=0;i<10;i++){
    num = input.questionInt(`\n Digite numero que deseja inserir no set:`, {limitMessage: 'Digite um numero!'});
    setNum.add(num);
}

console.log("\nListar dados do Set:");

for(let i of setNum)
{
    console.log(i);
}