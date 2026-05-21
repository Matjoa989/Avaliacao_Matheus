let idade = parseInt(prompt("Digite sua idade"));
let certificacao = prompt("Você possui uma certificação técnica de segurança? (S/N)");
let idadeMin = 18;

if(idade >= idadeMin){
    if(certificacao == "S"){
        alert(`Você pode entrar`);
    }
}else if(idade < idadeMin){
    if(certificacao == "N"){
        alert(`Você não pode entrar`);
    }
}else if(idade < idadeMin){
    if(certificacao == "S"){
        alert(`Você não pode entrar`);
    }
}else if(idade >= idadeMin){
     if(certificacao == "N"){
        alert(`Você não pode entrar`);
     }
}