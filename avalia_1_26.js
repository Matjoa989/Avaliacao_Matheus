let nome = prompt("Digite o nome do Insumo industrial");
let qtd = prompt("Digite a quantidade atual");
let qtdMinima = prompt("Digite a quantidade mínima");

let conta = qtdMinima - qtd;

if(qtd >= qtdMinima){
    alert(`A quantidade mínima de ${nome} já foi alcançada`);
} else{
    if(qtd < qtdMinima){
        alert(`Faltam ${conta} ${nome} para atingir o estoque mínimo`)
    }
}   
