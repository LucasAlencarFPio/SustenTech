const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;
const items = document.querySelectorAll('.card');
const totalItems = items.length;
const itemsPerPage = 4;

function updateCarousel() {
  const offset = -(currentIndex * (100 / itemsPerPage));
  track.style.transform = `translateX(${offset}%)`;
}

nextBtn.addEventListener('click', () => {
  if (currentIndex < totalItems - itemsPerPage) {
    currentIndex++;
    updateCarousel();
  }
});

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateCarousel();
  }
});

// Carrossel de Materiais
const trackM = document.querySelector('.carousel-track-m');
const prevBtnM = document.querySelector('.prev-m');
const nextBtnM = document.querySelector('.next-m');

let currentIndexM = 0;
const itemsM = document.querySelectorAll('.card-m');
const totalItemsM = itemsM.length;
const itemsPerPageM = 4;

// Calcula o índice máximo que o carrossel pode atingir
// para exibir o último conjunto de cards sem cortes.
// Math.max(0, ...) garante que o índice mínimo seja 0,
// caso haja menos itens que itens por página.
const maxIndexM = Math.max(0, totalItemsM - itemsPerPageM);

function updateCarouselM() {
  const offset = -(currentIndexM * (100 / itemsPerPageM));
  trackM.style.transform = `translateX(${offset}%)`;
}

nextBtnM.addEventListener('click', () => {
  if (currentIndexM >= maxIndexM) {
    currentIndexM = 0; // Volta para o primeiro card
  } else {
    currentIndexM++; // Avança para o próximo card/grupo
  }
  updateCarouselM();
});

prevBtnM.addEventListener('click', () => {
  if (currentIndexM <= 0) {
    currentIndexM = maxIndexM; // Volta para o último conjunto de cards
  } else {
    currentIndexM--; // Volta para o card/grupo anterior
  }
  updateCarouselM();
});