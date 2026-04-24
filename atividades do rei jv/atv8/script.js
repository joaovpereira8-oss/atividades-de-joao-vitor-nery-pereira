function converter() {
    let reais = parseFloat(document.getElementById("reais").value);
    let cotacao = parseFloat(document.getElementById("cotacao").value);

    if (isNaN(reais) || isNaN(cotacao) || cotacao <= 0) {
        alert("Digite valores válidos!");
        return;
    }

    let dolares = reais / cotacao;

    document.getElementById("resultado").innerText =
        "Valor em dólar: $" + dolares.toFixed(2);
}