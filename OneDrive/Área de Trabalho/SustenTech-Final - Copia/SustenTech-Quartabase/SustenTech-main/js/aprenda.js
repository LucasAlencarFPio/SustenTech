// Sistema de busca inteligente na biblioteca "Aprenda Mais"
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const cards = document.querySelectorAll(".aprenda-card");

  // Função para normalizar o texto (remove acentos e coloca em minúsculas)
  const normalize = (text) =>
    text
      .normalize("NFD")                 // separa letras e acentos
      .replace(/[\u0300-\u036f]/g, "")  // remove acentos
      .toLowerCase();

  // Atualiza os cards conforme a pesquisa
  searchInput.addEventListener("input", () => {
    const term = normalize(searchInput.value);

    cards.forEach(card => {
      const keywords = normalize(card.dataset.keywords || "");
      const title = normalize(card.querySelector("h3").textContent);
      const description = normalize(card.querySelector("p").textContent);

      // Se o termo estiver contido em qualquer parte do texto, mostra o card
      if (
        term === "" ||
        keywords.includes(term) ||
        title.includes(term) ||
        description.includes(term)
      ) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
