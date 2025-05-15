document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("cards-perdidos");
  const estadoVazio = document.getElementById("estado-vazio");

  try {
    const resposta = await fetch("http://localhost:5000/perdidos"); // ajuste a URL se necessário
    const dados = await resposta.json();

    if (!dados.length) {
      estadoVazio.style.display = "block";
      return;
    }

    estadoVazio.style.display = "none";

    dados.forEach(pet => {
      const card = document.createElement("div");
      card.className = "card-pet";
      card.innerHTML = `
        <div class="imagem-card">
          <img class="imagem-pet" src="${pet.imagem || 'img/imagem-default.png'}" alt="Imagem do pet" />
        </div>
        <div class="info-card">
          <div class="nome-pet">${pet.nome}</div>
          <div class="detalhes-pet">
            <span class="tag">${pet.especie}</span>
            <span class="tag">${pet.sexo}</span>
          </div>
          <div class="localizacao-hora">
            <div class="local">
              <img class="icone" src="img/mapa.svg" alt="" />
              <span class="texto-local">${pet.local || 'Não informado'}</span>
            </div>
            <div class="tempo">
              <img class="icone" src="img/relogio.svg" alt="" />
              <span class="texto-tempo">${new Date(pet.publicacao?.createdAt || pet.createdAt).toLocaleString("pt-BR")}</span>
            </div>
          </div>
        </div>
      `;
      container.appendChild(card);
    });

  } catch (error) {
    console.error("Erro ao carregar pets perdidos:", error);
    estadoVazio.style.display = "block";
    estadoVazio.innerHTML = `<p class="mensagem-vazio">Erro ao carregar os pets. Tente novamente mais tarde.</p>`;
  }
});
