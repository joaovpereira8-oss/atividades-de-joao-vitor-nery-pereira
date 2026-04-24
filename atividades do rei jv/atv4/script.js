function classificarIdade() {
    let idade = document.getElementById("idade").value;
    let resultado = document.getElementById("resultado");

    if (idade === "") {
        resultado.innerHTML = "Digite uma idade!";
        return;
    }

    idade = Number(idade);
    let classificacao = "";

    if (idade <= 12) {
        classificacao = "Criança";
    } 
    else if (idade <= 17) {
        classificacao = "Adolescente";
    } 
    else if (idade <= 59) {
        classificacao = "Adulto";
    } 
    else {
        classificacao = "Idoso";
    }

    resultado.innerHTML = "Classificação: " + classificacao;
}