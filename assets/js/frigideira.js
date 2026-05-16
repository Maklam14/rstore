
// -----------------------------
// FRIGIDEIRA - frigideira.html
// -----------------------------
if (document.body.classList.contains("page-frigideira")) {

  const selectTamanho = document.getElementById("tamanho-frigideira");
  const precoEl = document.querySelector(".preco");
  const btnWhats = document.getElementById("btn-whats");
  const galeria = document.getElementById("galeria-frigideira");
  const btnPrev = document.getElementById("prev-frigideira");
  const btnNext = document.getElementById("next-frigideira");

  const imagensPorTamanho = {
    "22": [
      "frigideira22_1",
      "frigideira22_2",
      "frigideira22_3"
    ],
    "30": [
      "frigideira30_1",
      "frigideira30_2",
      "frigideira30_3"
    ]
  };

  const descricaoPorTamanho = {
    "22": [
      "Tamanho 22 cm – ideal para porções individuais",
      "Revestimento antiaderente premium",
      "Cabo anatômico com toque confortável",
      "Distribuição uniforme de calor",
      "Fácil de limpar e altamente durável"
    ],
    "30": [
      "Tamanho 30 cm – ideal para refeições maiores",
      "Antiaderente de alta performance",
      "Cabo ergonômico resistente ao calor",
      "Base reforçada para melhor estabilidade",
      "Perfeita para grelhar, fritar e selar alimentos"
    ]
  };

  let index = 0;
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

    index = 0;
  }

  function mostrarImagem(i) {
    const imgs = galeria.querySelectorAll(".galeria-item");
    imgs.forEach(img => img.classList.remove("ativo"));
    if (imgs[i]) imgs[i].classList.add("ativo");
  }

  btnNext.addEventListener("click", () => {
    if (!imagensAtuais.length) return;
    index = (index + 1) % imagensAtuais.length;
    mostrarImagem(index);
  });

  btnPrev.addEventListener("click", () => {
    if (!imagensAtuais.length) return;
    index = (index - 1 + imagensAtuais.length) % imagensAtuais.length;
    mostrarImagem(index);
  });

  selectTamanho.addEventListener("change", () => {
    const preco = selectTamanho.value;
    const tamanho = selectTamanho.options[selectTamanho.selectedIndex].dataset.tamanho;

    precoEl.textContent = `R$ ${preco.replace(".", ",")}`;

    const mensagem = `Olá! Tenho interesse na Frigideira Antiaderente (Tamanho: ${tamanho} cm)`;
    btnWhats.href = `https://wa.me/5561994262451?text=${encodeURIComponent(mensagem)}`;

    montarGaleria(tamanho);
    mostrarImagem(0);

    const descEl = document.querySelector(".descricao");
    descEl.innerHTML = "";
    descricaoPorTamanho[tamanho].forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      descEl.appendChild(li);
    });
  });

  // Estado inicial
  montarGaleria("22");

  const mensagemInicial = `Olá! Tenho interesse na Frigideira Antiaderente (Tamanho: 22 cm)`;
  btnWhats.href = `https://wa.me/5561994262451?text=${encodeURIComponent(mensagemInicial)}`;

  const descEl = document.querySelector(".descricao");
  descEl.innerHTML = "";
  descricaoPorTamanho["22"].forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    descEl.appendChild(li);
  });

}
