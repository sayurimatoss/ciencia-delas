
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

    // Duplica os cartões para criar um loop contínuo
    carrossel.innerHTML += carrossel.innerHTML;

    let posicao = 0;

    const duracaoMovimento = 1200;
    const pausa = 2000;

    function animarCarrossel() {

        const primeiroCartao = carrossel.querySelector("article");

        const estilos = getComputedStyle(carrossel);
        const espacamento = parseFloat(estilos.columnGap) || 0;

        const larguraCartao = primeiroCartao.getBoundingClientRect().width;
        const deslocamento = larguraCartao + espacamento;

        const limite = carrossel.scrollWidth / 2;

        const inicio = posicao;
        const destino = posicao + deslocamento;

        const tempoInicial = performance.now();

        function mover(tempoAtual) {

            const progresso = Math.min(
                (tempoAtual - tempoInicial) / duracaoMovimento,
                1
            );

            // Movimento suave
            const movimentoSuave =
                0.5 - Math.cos(progresso * Math.PI) / 2;

            posicao = inicio + (destino - inicio) * movimentoSuave;

            carrossel.style.transform = `translateX(-${posicao}px)`;

            if (progresso < 1) {
                requestAnimationFrame(mover);
            } else {

                posicao = destino;

                // Reinicia sem interromper visualmente o movimento
                if (posicao >= limite - 1) {
                    posicao = 0;
                    carrossel.style.transform = "translateX(0)";
                }

                // Pequena pausa para leitura
                setTimeout(animarCarrossel, pausa);
            }
        }

        requestAnimationFrame(mover);
    }

    animarCarrossel();
}
