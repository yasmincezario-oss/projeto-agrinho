// Aguarda o carregamento completo do DOM antes de associar os eventos
document.addEventListener("DOMContentLoaded", () => {
    
    // Seleção de elementos do DOM
    const btnTheme = document.getElementById("btn-theme");
    const btnCalcular = document.getElementById("btn-calcular");
    const resultSection = document.getElementById("result-section");
    const feedbackTitle = document.getElementById("feedback-title");
    const feedbackText = document.getElementById("feedback-text");
    const progressBar = document.getElementById("progress-bar");

    // 1. Alternador de Tema (Modo Escuro / Claro) para UX
    btnTheme.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        if (currentTheme === "dark") {
            document.documentElement.removeAttribute("data-theme");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
        }
    });

    // 2. Lógica para processar dados e calcular pontuação
    btnCalcular.addEventListener("click", () => {
        const nomeUsuario = document.getElementById("username").value.trim();
        
        // Validação simples para evitar campos vazios
        if (nomeUsuario === "") {
            alert("Por favor, insira seu nome para ver o resultado personalizado!");
            return;
        }

        // Seleciona todos os checkboxes marcados
        const checkboxes = document.querySelectorAll(".check-group input[type='checkbox']");
        let pontuacaoTotal = 0;

        // Calcula a pontuação dinamicamente
        checkboxes.forEach((cb) => {
            if (cb.checked) {
                pontuacaoTotal += parseInt(cb.value);
            }
        });

        // Atualização em tempo real do DOM e Feedback Visual
        exibirResultado(nomeUsuario, pontuacaoTotal);
    });

    // Função interna para renderizar o resultado de forma coesa com o tema
    function exibirResultado(nome, pontos) {
        resultSection.classList.remove("hidden");
        feedbackTitle.innerText = `Parabéns, ${nome}!`;
        
        // Altera o texto dependendo da pontuação obtida
        if (pontos === 0) {
            feedbackText.innerText = "Você ainda não ativou práticas sustentáveis. Pequenas mudanças no manejo de água e solo geram um futuro melhor!";
        } else if (pontos <= 50) {
            feedbackText.innerText = "Bom começo! Sua fazenda simulada já demonstra equilíbrio, mas implementar energia limpa e reuso pode alavancar a sustentabilidade.";
        } else {
            feedbackText.innerText = "Excelente! Suas escolhas garantem um Agro Forte e um Futuro Sustentável, unindo alta produtividade à preservação ambiental!";
        }

        // Atualiza graficamente a barra de progresso do DOM
        progressBar.style.width = `${pontos}%`;
        progressBar.innerText = `${pontos}% de Equilíbrio`;
    }
});