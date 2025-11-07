/* script.js - controla carrosséis, dica do dia e comportamentos da home */
document.addEventListener('DOMContentLoaded', () => {
  /* ---------- CARROSSEL DE MATERIAIS (principal) ---------- */
  const track = document.querySelector('.carousel-track');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');

  let index = 0;
  const items = document.querySelectorAll('.card');
  const itemsPerPage = Math.floor(document.querySelector('.carousel-window').offsetWidth / 240) || 3; // calcula quantos cabem
  const totalItems = items.length;

  function update() {
    const offset = -(index * (240 + 14)); // largura item + gap
    track.style.transform = `translateX(${offset}px)`;
  }

  nextBtn && nextBtn.addEventListener('click', () => {
    if (index < totalItems - itemsPerPage) {
      index++;
      update();
    }
  });

  prevBtn && prevBtn.addEventListener('click', () => {
    if (index > 0) {
      index--;
      update();
    }
  });

  /* Ajuste ao redimensionar */
  window.addEventListener('resize', () => {
    // recalcula itens por página se necessário (simples: reseta posição)
    index = 0;
    track && (track.style.transform = `translateX(0px)`);
  });

  /* ---------- MINI CARROSSEL (taxas) ---------- */
  const miniTrack = document.querySelector('.mini-track');
  const miniPrev = document.querySelector('.mini-prev');
  const miniNext = document.querySelector('.mini-next');
  let miniIndex = 0;
  const miniItems = document.querySelectorAll('.mini-item');

  function updateMini() {
    const w = miniItems[0] ? miniItems[0].offsetWidth + 10 : 150;
    miniTrack.style.transform = `translateX(${-miniIndex * (w)}px)`;
  }

  miniNext && miniNext.addEventListener('click', () => {
    if (miniIndex < miniItems.length - 1) miniIndex++;
    else miniIndex = 0;
    updateMini();
  });

  miniPrev && miniPrev.addEventListener('click', () => {
    if (miniIndex > 0) miniIndex--;
    else miniIndex = miniItems.length - 1;
    updateMini();
  });

  /* auto-advance mini carousel a cada 5s (opcional) */
  setInterval(() => {
    if (miniItems.length > 0) {
      miniIndex = (miniIndex + 1) % miniItems.length;
      updateMini();
    }
  }, 5000);

  /* ---------- DICA DO DIA (aleatória) ---------- */
  const tips = [
    "Evite copos descartáveis: use uma garrafa reutilizável.",
    "Lave embalagens antes de reciclar para evitar contaminação.",
    "Doe roupas em bom estado para instituições locais.",
    "Reduza o consumo: compre apenas o necessário.",
    "Transforme restos de comida em adubo com uma composteira caseira.",
    "Prefira produtos com menor embalagem ou embalagem reciclável."
  ];
  const tipEl = document.getElementById('tipText');
  if (tipEl) {
    const idx = Math.floor(Math.random() * tips.length);
    tipEl.textContent = tips[idx];
  }

  /* ---------- Acessibilidade: teclas para mini carousel ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      miniPrev && miniPrev.click();
    } else if (e.key === 'ArrowRight') {
      miniNext && miniNext.click();
    }
  });

  /* ---------- pequenas proteções (se DOM parcial) ---------- */
  // garante que os botões não quebrem se elementos não existirem
  if (!track) console.warn('carousel principal não encontrado.');
  if (!miniTrack) console.warn('mini carousel não encontrado.');
});
