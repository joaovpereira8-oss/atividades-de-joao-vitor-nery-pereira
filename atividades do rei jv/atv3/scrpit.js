function calcularIMC() {
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;
    let resultado = document.getElementById("resultado");

    if (peso === "" || altura === "") {
        resultado.innerHTML = "Preencha todos os campos!";
        return;
    }

    peso = Number(peso);
    altura = Number(altura);

    let imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } 
    else if (imc <= 24.9) {
        classificacao = "Peso normal";
    } 
    else if (imc <= 29.9) {
        classificacao = "Sobrepeso";
    } 
    else {
        classificacao = "Obesidade";
    }

    resultado.innerHTML = 
        "IMC: " + imc.toFixed(2) + "<br>" +
        "Classificação: " + classificacao;
}