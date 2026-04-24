function pegarValores() {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);

    if (isNaN(n1) || isNaN(n2)) {
        alert("Digite dois números válidos!");
        return null;
    }

    return { n1, n2 };
}

function somar() {
    let valores = pegarValores();
    if (!valores) return;

    let resultado = valores.n1 + valores.n2;
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}

function subtrair() {
    let valores = pegarValores();
    if (!valores) return;

    let resultado = valores.n1 - valores.n2;
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}

function multiplicar() {
    let valores = pegarValores();
    if (!valores) return;

    let resultado = valores.n1 * valores.n2;
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}

function dividir() {
    let valores = pegarValores();
    if (!valores) return;

    if (valores.n2 === 0) {
        alert("Não é possível dividir por zero!");
        return;
    }

    let resultado = valores.n1 / valores.n2;
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}