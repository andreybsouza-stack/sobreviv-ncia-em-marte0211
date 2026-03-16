let oxigenio = Number(prompt("Insira a quantidade de oxigenio restante(litros):"));
let pessoas = Number(prompt("Insira a quantidade de pessoas em Marte"));
const ConsumoDiario = 15; //litros por pessoa

let ConsumoBase = pessoas * ConsumoDiario;
let DiasRestantes = oxigenio / ConsumoBase;

alert(`Relatorio de Marte: ${DiasRestantes.toFixed(0)} dias restantes`); 

alert ("oie");