const formulario = document.getElementById("formulario");

const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    mensagem.textContent = "Cadastro realizado! Em breve entraremos em contato.";

    mensagem.style.color = "#ff3333";

    formulario.reset();

});