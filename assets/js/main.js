// -----------------------------
// CARROSSEL
// -----------------------------
if (document.body.classList.contains("page-panelas")) {

const imagens = document.querySelectorAll(".galeria-item");
const btnPrev = document.querySelector(".galeria-btn.prev");
const btnNext = document.querySelector(".galeria-btn.next");

let index = 0;

function mostrarImagem(i) {
  imagens.forEach(img => img.classList.remove("ativo"));
  imagens[i].classList.add("ativo");
}

btnNext.addEventListener("click", () => {
  index = (index + 1) % imagens.length;
  mostrarImagem(index);
});

btnPrev.addEventListener("click", () => {
  index = (index - 1 + imagens.length) % imagens.length;
  mostrarImagem(index);
});

// -----------------------------
// VARIAÇÕES DE COR + PREÇO + WHATSAPP + IMAGENS
// -----------------------------
const selectCor = document.getElementById("cor");
const precoEl = document.querySelector(".preco");
const btnWhats = document.getElementById("btn-whats");
const imagensGaleria = document.querySelectorAll(".galeria-item");

selectCor.addEventListener("change", () => {
  const preco = selectCor.value;
  const cor = selectCor.options[selectCor.selectedIndex].dataset.cor;

  // Atualiza o preço
  precoEl.textContent = `R$ ${preco.replace(".", ",")}`;

  // Atualiza o link do WhatsApp
  const mensagem = `Olá! Tenho interesse no produto: Jogo de caçarolas 5 peças alumínio fundido no valor de 259,90 (Cor: ${cor})`;
  btnWhats.href = `https://wa.me/5561994262451?text=${encodeURIComponent(mensagem)}`;

  // Troca as imagens do carrossel
  if (cor === "Preto Fosco") {
    imagensGaleria[0].src = "assets/img/produtos/kitpreto1.jpg";
    imagensGaleria[1].src = "assets/img/produtos/kitpreto2.jpg";
    imagensGaleria[2].src = "assets/img/produtos/kitpreto3.jpg";
  } else {
    imagensGaleria[0].src = "assets/img/produtos/kitbatido1.jpg";
    imagensGaleria[1].src = "assets/img/produtos/kitbatido2.jpg";
    imagensGaleria[2].src = "assets/img/produtos/kitbatido3.jpg";
  }

  // Reinicia o carrossel na primeira imagem
  index = 0;
  mostrarImagem(index);
});
}
// -----------------------------
// LENÇÓIS - lencol.html
// -----------------------------
if (document.body.classList.contains("page-lencol")) {
  const selectTamanho = document.getElementById("tamanho");
  const precoEl = document.querySelector(".preco");
  const btnWhats = document.getElementById("btn-whats");
  const galeria = document.getElementById("galeria-lencol");
  const btnPrev = document.getElementById("prev-lencol");
  const btnNext = document.getElementById("next-lencol");

  const imagensPorTamanho = {
    Solteiro: [
      "solteiroamarelo",
      "solteiroamerica",
      "solteiroazul",
      "solteiroazul2",
      "solteirobege",
      "solteirofada",
      "solfeitoflores",
      "solteirolaranja",
      "solteirolimoeiro",
      "solteirominnie",
      "solteiropreto",
      "solteirorosa",
      "solteiroroxo",
      "solteiroverde",
      "solteiroverde2",
      "solteirovermelho"
    ],
    Casal: [
      "casalazul",
      "casalazulescuro",
      "casaletiopia",
      "casalflorado",
      "casaljardim",
      "casalrosapink",
      "casalvermelho"
    ],
    Queen: [
      "queenazul",
      "queenazulbebe",
      "queenetiopia",
      "queenflorado",
      "queenmarrom",
      "queenrosapink",
      "queenverdepastel"
    ],
    King: [
      "king6",
      "king7",
      "kingfloresazuis",
      "kinglaranja",
      "kingociosa",
      "kingrosapink",
      "kingverdepastel"
    ],
    Superking: [
      "superkingazulbebe",
      "superkingrosapink",
      "superkingroxopastel",
      "superkingverdepastel"
    ]
  };

const descricaoPorTamanho = {
  Solteiro: [
    "Tamanho Solteiro – 88 x 188 cm",
    "Ideal para colchões de até 30 cm de altura",
    "Tecido macio e respirável",
    "Elástico reforçado que garante melhor fixação",
    "Acabamento resistente e durável"
  ],
  Casal: [
    "Tamanho Casal – 138 x 188 cm",
    "Ideal para colchões de até 30 cm de altura",
    "Toque suave e confortável",
    "Elástico reforçado em toda a volta",
    "Alta durabilidade e não desbota"
  ],
  Queen: [
    "Tamanho Queen – 158 x 198 cm",
    "Ideal para colchões de até 35 cm de altura",
    "Tecido macio e resistente",
    "Elástico reforçado para melhor ajuste",
    "Perfeito para noites de sono mais confortáveis"
  ],
  King: [
    "Tamanho King – 193 x 203 cm",
    "Ideal para colchões de até 35 cm de altura",
    "Toque suave e respirável",
    "Elástico reforçado em toda a volta",
    "Alta resistência e durabilidade"
  ],
  Superking: [
    "Tamanho Super King – 203 x 203 cm",
    "Ideal para colchões de até 40 cm de altura",
    "Tecido macio e confortável",
    "Elástico reforçado para fixação perfeita",
    "Ideal para quem busca máximo conforto"
  ]
};


  let indexLencol = 0;
  let imagensAtuais = [];

  function montarGaleria(tamanho) {
    galeria.innerHTML = "";
    const lista = imagensPorTamanho[tamanho] || [];
    imagensAtuais = lista.map(nome => `assets/img/produtos/${nome}.jpg`);

    imagensAtuais.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      img.classList.add("galeria-item");
      if (i === 0) img.classList.add("ativo");
      galeria.appendChild(img);
    });

    indexLencol = 0;
  }

  function mostrarImagemLencol(i) {
    const imgs = galeria.querySelectorAll(".galeria-item");
    imgs.forEach(img => img.classList.remove("ativo"));
    if (imgs[i]) imgs[i].classList.add("ativo");
  }

  btnNext.addEventListener("click", () => {
    if (!imagensAtuais.length) return;
    indexLencol = (indexLencol + 1) % imagensAtuais.length;
    mostrarImagemLencol(indexLencol);
  });

  btnPrev.addEventListener("click", () => {
    if (!imagensAtuais.length) return;
    indexLencol = (indexLencol - 1 + imagensAtuais.length) % imagensAtuais.length;
    mostrarImagemLencol(indexLencol);
  });

 selectTamanho.addEventListener("change", () => {
  const preco = selectTamanho.value;
  const tamanho = selectTamanho.options[selectTamanho.selectedIndex].dataset.tamanho;

  precoEl.textContent = `R$ ${preco.replace(".", ",")}`;

  const mensagem = `Olá! Tenho interesse no Jogo de Lençol (Tamanho: ${tamanho})`;
  btnWhats.href = `https://wa.me/5561994262451?text=${encodeURIComponent(mensagem)}`;

  montarGaleria(tamanho);
  mostrarImagemLencol(0);

  // ATUALIZA DESCRIÇÃO (CORRETO)
  const descEl = document.querySelector(".descricao");
  descEl.innerHTML = ""; // limpa antes

  descricaoPorTamanho[tamanho].forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    descEl.appendChild(li);
  });
});
 selectTamanho.addEventListener("change", () => {
  const preco = selectTamanho.value;
  const tamanho = selectTamanho.options[selectTamanho.selectedIndex].dataset.tamanho;

  precoEl.textContent = `R$ ${preco.replace(".", ",")}`;

  const mensagem = `Olá! Tenho interesse no Jogo de Lençol (Tamanho: ${tamanho})`;
  btnWhats.href = `https://wa.me/5561994262451?text=${encodeURIComponent(mensagem)}`;

  montarGaleria(tamanho);
  mostrarImagemLencol(0);

  // ATUALIZA DESCRIÇÃO (CORRETO)
  const descEl = document.querySelector(".descricao");
  descEl.innerHTML = ""; // limpa antes

  descricaoPorTamanho[tamanho].forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    descEl.appendChild(li);
  });
});


// Estado inicial: Solteiro
montarGaleria("Solteiro");

const mensagemInicial = `Olá! Tenho interesse no Jogo de Lençol (Tamanho: Solteiro)`;
btnWhats.href = `https://wa.me/5561994262451?text=${encodeURIComponent(mensagemInicial)}`;

// Descrição inicial (somente UMA VEZ)
const descEl = document.querySelector(".descricao");
descEl.innerHTML = ""; // limpa antes de adicionar
descricaoPorTamanho["Solteiro"].forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  descEl.appendChild(li);
});
}

