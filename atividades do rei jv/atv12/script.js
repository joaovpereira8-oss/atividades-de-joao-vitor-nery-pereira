let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 0;

function verificar() {
    let palpite = parseInt(document.getElementById("palpite").value);

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        alert("Digite um número entre 1 e 100!");
        return;
    }

    tentativas++;
    let dica = document.getElementById("dica");
    let tent = document.getElementById("tentativas");

    if (palpite === numeroSecreto) {
        dica.innerText = "🎉 Acertou!";
    } else if (palpite < numeroSecreto) {
        dica.innerText = "O número é MAIOR";
    } else {
        dica.innerText = "O número é MENOR";
    }

    tent.innerText = "Tentativas: " + tentativas;
}

function reiniciar() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;

    document.getElementById("dica").innerText = "";
    document.getElementById("tentativas").innerText = "";
    document.getElementById("palpite").value = "";
}