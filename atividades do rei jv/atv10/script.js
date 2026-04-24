function analisar() {
    let texto = document.getElementById("texto").value;

    if (texto.trim() === "") {
        alert("Digite um texto!");
        return;
    }

    // Quantidade de caracteres (incluindo espaços)
    let caracteres = texto.length;

    // Quantidade de palavras
    let palavras = texto.trim().split(/\s+/).length;

    // Quantidade de letras maiúsculas
    let maiusculas = 0;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] >= 'A' && texto[i] <= 'Z') {
            maiusculas++;
        }
    }

    document.getElementById("caracteres").innerText = "Caracteres: " + caracteres;
    document.getElementById("palavras").innerText = "Palavras: " + palavras;
    document.getElementById("maiusculas").innerText = "Maiúsculas: " + maiusculas;
}