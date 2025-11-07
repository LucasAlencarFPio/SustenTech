document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btnEnviar");
  const msg = document.getElementById("msgEnviado");
  const email = document.getElementById("email");
  const texto = document.getElementById("mensagem");

  btn.addEventListener("click", () => {
    if (email.value.trim() === "" || texto.value.trim() === "") {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    msg.classList.remove("hidden");

    // Limpa campos (opcional)
    email.value = "";
    texto.value = "";
  });
});
