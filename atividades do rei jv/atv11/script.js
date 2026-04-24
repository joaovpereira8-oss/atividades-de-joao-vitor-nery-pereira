let intervalo;

function iniciar() {
    let numero = parseInt(document.getElementById("numero").value);

    if (isNaN(numero) || numero < 0) {
        alert("Digite um número válido (maior ou igual a 0)!");
        return;
    }

    // Limpa contagem anterior, se existir
    clearInterval(intervalo);

    let resultado = document.getElementById("resultado");
    resultado.innerText = numero;

    intervalo = setInterval(() => {
        numero--;
        resultado.innerText = numero;

        if (numero <= 0) {
            clearInterval(intervalo);
            resultado.innerText = "Fim!";
        }
    }, 1000); // 1 segundo
}