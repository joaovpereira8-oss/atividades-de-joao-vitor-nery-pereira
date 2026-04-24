function calcular() {
    let numero = document.getElementById("numero").value;
    let operacao = document.getElementById("operacao").value;
    let resultado = document.getElementById("resultado");

    if (numero === "") {
        resultado.innerHTML = "Digite um número!";
        return;
    }

    numero = Number(numero);
    let texto = "";

    for (let i = 0; i <= 10; i++) {
        let conta;

        if (operacao === "multiplicacao") {
            conta = numero * i;
            texto += numero + " x " + i + " = " + conta + "<br>";
        }

        else if (operacao === "soma") {
            conta = numero + i;
            texto += numero + " + " + i + " = " + conta + "<br>";
        }

        else if (operacao === "subtracao") {
            conta = numero - i;
            texto += numero + " - " + i + " = " + conta + "<br>";
        }

        else if (operacao === "divisao") {
            if (i === 0) {
                texto += numero + " ÷ " + i + " = impossível<br>";
            } else {
                conta = (numero / i).toFixed(2);
                texto += numero + " ÷ " + i + " = " + conta + "<br>";
            }
        }
    }

    resultado.innerHTML = texto;
}