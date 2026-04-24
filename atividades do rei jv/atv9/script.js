function verificarSenha() {
    let senha = document.getElementById("senha").value;
    let resultado = document.getElementById("resultado");

    if (senha.length === 0) {
        alert("Digite uma senha!");
        return;
    }

    if (senha.length < 6) {
        resultado.innerText = "Senha FRACA";
        resultado.style.color = "red";
    } else if (senha.length < 10) {
        resultado.innerText = "Senha MÉDIA";
        resultado.style.color = "orange";
    } else {
        resultado.innerText = "Senha FORTE";
        resultado.style.color = "green";
    }
}