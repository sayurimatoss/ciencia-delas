
const cabecalho = document.getElementById("cabecalho");

window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
        cabecalho.classList.add("bg-white", "text-neutral-900");
        cabecalho.classList.remove("bg-transparent", "text-white");
    } else {
        cabecalho.classList.remove("bg-white", "text-neutral-900");
        cabecalho.classList.add("bg-transparent", "text-white");
    }
});
