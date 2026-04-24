function calcular() {
    let valor = parseFloat(document.getElementById("valor").value);

    if (isNaN(valor) || valor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    let desconto = 0;

    if (valor <= 100) {
        desconto = 0;
    } else if (valor <= 500) {
        desconto = 0.10;
    } else {
        desconto = 0.20;
    }

    let valorDesconto = valor * desconto;
    let valorFinal = valor - valorDesconto;

    document.getElementById("resultado").innerText =
        "Desconto: R$ " + valorDesconto.toFixed(2) +
        " | Valor final: R$ " + valorFinal.toFixed(2);
}