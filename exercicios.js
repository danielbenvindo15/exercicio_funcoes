//Variáveis para parâmetros
let numero = 5;
let nome = "Daniel";
let idade = 18;
let nota1 = 10, nota2 = 7;
let preco = 5.00;

//Funcao recursiva
const quadradoConst = (numero) =>  numero * numero;

//Variáveis para resultado
let dobro = dobrar(numero);
let saudação = saudacao(nome);
let maiorDeIdade = ehMaiorDeIdade(idade);
let media = mediaDuasNotas(nota1, nota2);
let quadradoVar = quadrado(numero);
let quadradoArrow = quadradoConst(numero);
let precoTotal = calcularPreco(preco);
let apresentacao = apresentar(nome, idade);
let maior = maiorEnteTres(15, 5, 7);
let total = 15;
let total_local = adicionar(9);
let operacao = executarOperacao(9, 8, "-");
let saudacaoRecursiva = criarSaudacao("Bom dia", nome);



//Saída de Dados
console.log("Dobro: " + dobro)

console.log("Saudação: " + saudação)

console.log("Maior de Idade: " + maiorDeIdade)

console.log("Média: " + media)

console.log("Quadrado: " + quadradoVar)

console.log("Quadrado Arrow: " + quadradoArrow)

console.log("Preço: " + precoTotal)

console.log("Total global: " + total + " Total Local: " + total_local)

console.log(apresentacao)

console.log("Maior entre 3: " + maior)

console.log("Total operação: " + operacao)

console.log(saudacaoRecursiva)

//Funçoes
function dobrar(valor){
    return valor * 2
}

function saudacao(nome){
    return "Olá " + nome;
}

function ehMaiorDeIdade(idade){
    if (idade >= 18) {
        return true
    }else{
        return false
    }
}

function mediaDuasNotas(nota1, nota2){
    return (nota1 + nota2) / 2
}

function quadrado(valor) {
    return valor * valor
}


function calcularPreco(preco, quantidade = 1){
    return preco * quantidade;
}

function apresentar(nome, idade) {
    return ("Meu nome é " + nome + " e tenho " + idade + " anos.")
}

function maiorEnteTres(a, b, c) {
    if (a == b || a == c || b == c){
        return "Digite outro número"
    }
    else if (a > b && a > c) {
        return a;
    }else if (b > a && b > c){
        return b;
    }
}

function adicionar(valor){
    let total = valor

    return total;
}

function executarOperacao(a, b, OP) {
    if (OP == "*"){
        return a * b;
    }else if (OP == "+") {
        return a + b;
    }else if (OP == "-") {
        return a - b;
    }else{
        return "Operador inválido."
    }
}

function criarSaudacao(saudacao, nome) {
    return completaSaudacao(saudacao, nome);
}

function completaSaudacao(saudacao, nome) {
    return (saudacao + "! " + nome);
}
