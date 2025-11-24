let cardContainer = document.querySelector(".card-container");
let dados = [];
let input = document.querySelector("input");

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    let dadosFiltrados = dados.filter(dado => dado.nome.toLowerCase().includes(input.value.toLowerCase()) || dado.descricao.toLowerCase().includes(input.value.toLowerCase()));
    renderizarCards(dadosFiltrados);
}
function renderizarCards(dados) {
    cardContainer.innerHTML = "";
for (let dado of dados){
    let article = document.createElement("article");
    article.classList.add("card");
    article.innerHTML = `
    <h2>${dado.nome}</h2>
              <p>${dado.data_criacao
            
              }</p>
              <p>${dado.descricao}</p>
              <a href="${dado.link}" target="_blank">saiba mais</a>
    `;
    cardContainer.appendChild(article);
}

}