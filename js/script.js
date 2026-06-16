const emailInput = document.querySelector("#email");
const senhaInput = document.querySelector("#senha");
const formulario = document.querySelector("form");

formulario.addEventListener("submit", (e) => {
e.preventDefault();

const email = emailInput.value.trim();
const senha = senhaInput.value.trim();

if (email === "" || senha === "") {
    alert("Preencha todos os campos!");
    return;
}

if (!email.includes("@")) {
    alert("Digite um e-mail válido!");
    return;
}

if (senha.length < 6) {
    alert("A senha deve ter pelo menos 6 caracteres!");
    return;
}

alert("Login realizado com sucesso!");


});