alert("ola, seja bem-vindo ao sistema de cálculo de média!");
let nome = prompt("informe seu nome: ");
let nota1 = parseFloat(prompt("informe a primeira nota: "));
let nota2 = parseFloat(prompt("informe a segunda nota: "));

const aprovaçao = 7;


let media = (nota1 + nota2) / 2;

if (media >= aprovaçao) {
    alert("Parabéns " + nome + ", você foi aprovado com média: " + media);
} else if (media<aprovaçao) {
    alert("Infelizmente " + nome + ", você foi reprovado com média: " + media);
}else{
    alert("Erro, tente novamente!");
}

if (media<aprovaçao) {
    notarec = parseFloat(prompt("Informe a nota de recuperação: "));
    if (notarec >= aprovaçao) {
        alert("Parabéns " + nome + ", você foi aprovado na recuperação com média: " + notarec);
    } else {
        alert("Infelizmente " + nome + ", você foi reprovado na recuperação com média: " + notarec);
    }
}



