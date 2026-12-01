const loginForm = document.querySelector("#login-form");

if (loginForm) {
    const nameInput = loginForm.querySelector("#name"); // Existe no criarconta, mas não no login
    const emailInput = loginForm.querySelector("#email");
    const passwordInput = loginForm.querySelector("#password");
    const passwordToggle = loginForm.querySelector(".password-toggle");

    // Alternar visibilidade da senha
    if (passwordToggle && passwordInput) {
        passwordToggle.addEventListener("click", () => {
            const isPasswordHidden = passwordInput.type === "password";
            passwordInput.type = isPasswordHidden ? "text" : "password";
            passwordToggle.textContent = isPasswordHidden ? "Ocultar" : "Mostrar";
            passwordToggle.setAttribute("aria-label", isPasswordHidden ? "Ocultar senha" : "Mostrar senha");
            passwordToggle.setAttribute("aria-pressed", String(isPasswordHidden));
        });
    }

    // Submissão com validação
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        // Limpa estado de erro anterior
        if (nameInput) nameInput.classList.remove("input-error");
        emailInput.classList.remove("input-error");
        passwordInput.classList.remove("input-error");

        // Validação do campo de Nome (apenas se existir na página)
        if (nameInput && !nameInput.value.trim()) {
            nameInput.classList.add("input-error");
            mostrarAlerta("Por favor, preencha o seu nome.", "Campo Obrigatório");
            nameInput.focus();
            return;
        }

        // Validação do campo de E-mail
        if (!emailInput.value.trim()) {
            emailInput.classList.add("input-error");
            mostrarAlerta("Por favor, preencha o seu e-mail.", "Campo Obrigatório");
            emailInput.focus();
            return;
        }

        // Validação do campo de Senha
        if (!passwordInput.value.trim()) {
            passwordInput.classList.add("input-error");
            mostrarAlerta("Por favor, digite a sua senha.", "Campo Obrigatório");
            passwordInput.focus();
            return;
        }

        // Sucesso: Redireciona para a página inicial
        window.location.href = "pagina_inicial.html";
    });
}

// Função do Alerta Estiloso
function mostrarAlerta(mensagem, titulo = "Aviso") {
    const alertOverlay = document.querySelector("#custom-alert");
    const alertTitle = document.querySelector(".alert-title");
    const alertMessage = document.querySelector("#alert-message");
    const closeBtn = document.querySelector("#alert-close-btn");

    if (alertOverlay && alertMessage) {
        alertTitle.textContent = titulo;
        alertMessage.textContent = mensagem;
        alertOverlay.classList.remove("hidden");

        closeBtn.onclick = () => {
            alertOverlay.classList.add("hidden");
        };

        alertOverlay.onclick = (e) => {
            if (e.target === alertOverlay) {
                alertOverlay.classList.add("hidden");
            }
        };
    }
}