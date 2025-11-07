// Dados dos guias (pode ser expandido futuramente)
const guiasData = {
  1: {
    titulo: "Como separar o lixo corretamente",
    imagem: "imgs/guia.png",
    texto: `
      <p>Separar o lixo corretamente é o primeiro passo para a reciclagem eficiente.</p>
      <p>Use sacos diferentes para papel, vidro, plástico, metal e lixo orgânico.</p>
      <p>Lave embalagens sujas antes de descartar — resíduos atrapalham o processo.</p>
      <p>Não jogue Pilhas, baterias e eletrônicos no lixo comum. Esses matériais devem ser levados a pontos de coleta específicos.</p>
      <p>Quando estiver na rua, preste atenção nas cores das latas de lixo quando for descartar algo.</p>
    `
  },
  2: {
    titulo: "O que não vai para a reciclagem",
    imagem: "imgs/guia2.png",
    texto: `
      <p>Nem tudo pode ir para a reciclagem.</p>
      <ul>
        <li>Papéis engordurados (ex: guardanapo usado).</li>
        <li>Espelhos.</li>
        <li>Papéis Sanitários.</li>
        <li>Embalagens mistas (plástico + alumínio) sem separação.</li>
        <li>Bitucas de Cigarros.</li>
        <li>Lâmpadas.</li>
        <li>Esponjas de aço.</li>
        <li>Latas de tinta e combustível.</li>
      </ul>
    `
  },
  3: {
    titulo: "Descarte em Ecoponto",
    imagem: "imgs/guia3.png",
    texto: `
      <p>Deve-se descartar nos ecopontos para</p>
  <ul>
    <li>Evitar problemas urbanos: Descartar lixo e entulho em locais impróprios contribui para enchentes, proliferação de vetores de doenças (insetos, ratos) e sujeira nas vias públicas.</li>
    <li>Reduzir gastos públicos: A prefeitura gasta menos com a limpeza urbana quando a população colabora descartando corretamente o lixo.</li>
    <li>Proteger o meio ambiente: A destinação adequada dos resíduos evita a contaminação do solo, da água e do ar.</li>
    <li>Promover a reciclagem: Os materiais descartados nos ecopontos são encaminhados para a reciclagem, transformando o "lixo" em novos produtos e economizando recursos naturais.</li>
</ul>
    `
  },

  4: {
    titulo: "Guia Simples Para Fazer uma Composteira",
    imagem: "imgs/guia4.png",
    texto: `
      <p>Lista de Materiais:</p>
  <ul>
    <li>3 Caixas plásticas com tampa (o tamanho pode variar de acordo com o seu interesse, mas as 3 devem ter o mesmo tamanho);</li>
    <li>Um objeto pontiagudo (para fazer furos);</li>
    <li>Uma torneirinha (Serve para coletar o chorume mas é, de certo modo, opcional);</li>
    <li>Terra;</li>
    <li>Restos de comida e matéria seca (Como folhas secas, serragem, papel picado).</li>
</ul>
    <p>Monte as Caixas:</p>
  <ul>
    <li>Caixa 1 (A que vai ficar mais embaixo): será o coletor de líquido (chorume);</li>
    <li>Faça um furo lateral embaixo para colocar a torneirinha, ou esvazie manualmente. Não faça furos no fundo desta caixa;</li>
    <li>Caixa 2 e 3 (As que irão ficar em cima da Caixa 1): serão as caixas de decomposição;</li>
    <li>Faça vários furinhos no fundo e nas laterais (para ventilação e passagem do líquido);</li>
    <li>Elas ficarão encaixadas sobre a caixa inferior.</li>
</ul>
    <p>Prepare o Interior das Caixas:</p>
  <ul>
    <li>Na primeira caixa de decomposição:</li>
    <li>Coloque uma camada de matéria seca (folhas secas, papel picado ou serragem);</li>
    <li>Acrescente restos de alimentos (frutas, legumes, cascas, café, etc.);</li>
    <li>Cubra novamente com matéria seca (isso evita mau cheiro e mosquinhas);</li>
    `
  }
};

// Referências
const guiaCards = document.querySelectorAll(".guia-card");
const modal = document.getElementById("guiaModal");
const closeBtn = document.getElementById("closeGuia");
const guiaTitulo = document.getElementById("guiaTitulo");
const guiaImagem = document.getElementById("guiaImagem");
const guiaTexto = document.getElementById("guiaTexto");

// Abrir guia
guiaCards.forEach(card => {
  card.addEventListener("click", () => {
    const id = card.getAttribute("data-guia");
    const guia = guiasData[id];

    guiaTitulo.textContent = guia.titulo;
    guiaImagem.src = guia.imagem;
    guiaTexto.innerHTML = guia.texto;

    modal.style.display = "flex";
    document.body.style.overflow = "hidden"; // trava rolagem do fundo
  });
});

// Fechar guia
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
});

// Fechar clicando fora
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});
