function calcularMedia() {
    let n1 = document.getElementById("nota1").value;
    let n2 = document.getElementById("nota2").value;
    let n3 = document.getElementById("nota3").value;
    let resultado = document.getElementById("resultado");

    if (n1 === "" || n2 === "" || n3 === "") {
        resultado.innerHTML = "Preencha todas as notas!";
        return;
    }

    n1 = Number(n1);
    n2 = Number(n2);
    n3 = Number(n3);

    let media = (n1 + n2 + n3) / 3;
    let situacao = "";

    if (media >= 7) {
        situacao = "Aprovado";
    } else {
        situacao = "Reprovado";
    }

    resultado.innerHTML = 
        "Média: " + media.toFixed(2) + "<br>" +
        "Situação: " + situacao;
}