
const botaoIdioma = document.getElementById("btn-idioma");

function alterarIdioma() {
    const idiomaAtual = localStorage.getItem("idioma") || "pt";
    const novoIdioma = idiomaAtual === "pt" ? "en" : "pt";

    localStorage.setItem("idioma", novoIdioma);
    aplicarIdioma(novoIdioma);
}

function aplicarIdioma(idioma) {
    document.documentElement.lang = idioma === "en" ? "en" : "pt-BR";

    document.querySelectorAll("[data-pt][data-en]").forEach(elemento => {
        elemento.textContent = elemento.dataset[idioma];
    });

    if (botaoIdioma) {
        botaoIdioma.textContent = idioma === "pt" ? "EN" : "PT";
    }
}

if (botaoIdioma) {
    botaoIdioma.addEventListener("click", alterarIdioma);
}

aplicarIdioma(localStorage.getItem("idioma") || "pt");
