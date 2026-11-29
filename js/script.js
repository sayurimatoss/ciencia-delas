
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

// CARROSSEL DE CURIOSIDADES

const carrossel = document.getElementById("carrossel");

if (carrossel) {
    if (carrossel) {

        // Duplica os cartões para criar um loop contínuo
        carrossel.innerHTML += carrossel.innerHTML;

        let velocidade = 0.5;
        let posicao = 0;

        function animarCarrossel() {

            posicao += velocidade;

            if (posicao >= carrossel.scrollWidth / 2) {
                posicao = 0;
            }

            carrossel.style.transform = `translateX(-${posicao}px)`;

            requestAnimationFrame(animarCarrossel);
        }

        animarCarrossel();

    }
}