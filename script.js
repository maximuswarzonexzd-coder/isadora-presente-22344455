document.addEventListener("DOMContentLoaded", () => {
    const btnSurpresa = document.getElementById("btn-surpresa");
    const mensagemSecreta = document.getElementById("mensagem-secreta");
    const musica = document.getElementById("musica-fundo");
    const neveContainer = document.getElementById("neve");

    // ==========================================
    // 1. FUNÇÃO PARA CRIAR EFEITO DE NEVE (SUÍÇA)
    // ==========================================
    function criarFlocoDeNeve() {
        const floco = document.createElement("div");
        floco.classList.add("floco-neve");

        // Tamanhos variados para parecer real
        const tamanho = Math.random() * 5 + 2; // Entre 2px e 7px
        floco.style.width = `${tamanho}px`;
        floco.style.height = `${tamanho}px`;

        // Posição horizontal aleatória
        floco.style.left = Math.random() * 100 + "vw";

        // Velocidade da queda aleatória (mais suave/lenta)
        const duracao = Math.random() * 5 + 5; // Entre 5s e 10s
        floco.style.animationDuration = `${duracao}s`;

        // Opacidade variada para dar profundidade
        floco.style.opacity = Math.random() * 0.6 + 0.4;

        neveContainer.appendChild(floco);

        // Remove o floco depois que a animação termina para não pesar o site
        setTimeout(() => {
            floco.remove();
        }, duracao * 1000);
    }

    // Cria um novo floco a cada 150 milissegundos
    setInterval(criarFlocoDeNeve, 150);

    // ==========================================
    // 2. INTERAÇÃO DO BOTÃO E MÚSICA
    // ==========================================
    btnSurpresa.addEventListener("click", () => {
        // Tenta tocar a música (o navegador exige interação do usuário antes de tocar som)
        if (musica) {
            musica.volume = 0.5; // Volume em 50% para ficar confortável
            musica.play().catch(error => {
                console.log("A reprodução automática de áudio foi bloqueada pelo navegador, mas tocará em seguida.");
            });
        }

        // Mostra a mensagem secreta com efeito
        if (mensagemSecreta.classList.contains("oculto")) {
            mensagemSecreta.classList.remove("oculto");
            mensagemSecreta.classList.add("mostrar");
            
            // Altera o texto do botão após o clique
            btnSurpresa.textContent = "Estou aqui por você! ❤️";
            
            // Rola a tela suavemente para a mensagem aparecer por completo
            setTimeout(() => {
                mensagemSecreta.scrollIntoView({ behavior: "smooth" });
            }, 200);
        }
    });

    // Tenta tocar a música caso ela clique em qualquer outra parte do site antes do botão
    document.body.addEventListener("click", () => {
        if (musica && musica.paused) {
            musica.volume = 0.5;
            musica.play().catch(() => {});
        }
    }, { once: true }); // Executa apenas uma vez
});