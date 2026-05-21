let salarioBruto = parseInt(prompt("Digite seu salário bruto"));
let tempo = parseInt(prompt("Digite quantos anos você esta nessa empresa"));
let bonus1 = salarioBruto * 0.10;
let salarioFinal1 = (salarioBruto + bonus1);
let bonus2 = salarioBruto * 0.05;
let salarioFinal2 = salarioBruto + bonus2;

if (tempo > 5){
    alert(`O seu salário bruto é de ${salarioBruto} e o seu tempo de empresa é de ${tempo} então você recebeu num bônus de ${bonus1}, e o valor final do seu salário é de ${salarioFinal1}`);
}
if(tempo <= 5){
     alert(`O seu salário bruto é de ${salarioBruto} e o seu tempo de empresa é de ${tempo} então você recebeu num bônus de ${bonus1}, e o valor final do seu salário é de ${salarioFinal1}`);
}
