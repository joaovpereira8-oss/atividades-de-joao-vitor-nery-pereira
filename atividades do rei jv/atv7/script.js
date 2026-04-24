function verificar() {
    let numero = parseInt(document.getElementById("numero").value);

    if (isNaN(numero)) {
        alert("Digite um número válido!");
        return;
    }

    let resultado = document.getElementById("resultado");

    if (numero % 2 === 0) {
        resultado.innerText = "O número é PAR";
    } else {
        resultado.innerText = "O número é ÍMPAR";
    }
}