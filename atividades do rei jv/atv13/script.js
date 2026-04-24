function cadastrar() {
    let nome = document.getElementById("nome").value.trim();
    let idade = parseInt(document.getElementById("idade").value);
    let email = document.getElementById("email").value.trim();

    if (nome === "" || isNaN(idade) || email === "") {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    let resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        Nome: ${nome} <br>
        Idade: ${idade} <br>
        E-mail: ${email}
    `;
}