import { getAnimaisEncontrados } from "../../api-client/api.js";

document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("cards-encontrados");
  const estadoVazio = document.getElementById("estado-vazio");

  try {
    const dados = await getAnimaisEncontrados(); // usa page=0 por padrão

    if (!dados || dados.length === 0) {
      estadoVazio.style.display = "block";
      return;
    }

    estadoVazio.style.display = "none";
    container.innerHTML = "";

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
              <span class="texto-local">${pet.local || 'Local não informado'}</span>
            </div>
            <div class="tempo">
              <img class="icone" src="img/relogio.svg" alt="" />
              <span class="texto-tempo">${formatarData(pet.publicacao?.createdAt || pet.createdAt)}</span>
            </div>
          </div>
        </div>
      `;
      container.appendChild(card);
    });

  } catch (error) {
    console.error("Erro ao carregar pets encontrados:", error);
    estadoVazio.style.display = "block";
    estadoVazio.innerHTML = `<p class="mensagem-vazio">Erro ao carregar os pets. Tente novamente mais tarde.</p>`;
  }
});

function formatarData(dataIso) {
  if (!dataIso) return "Data não disponível";
  const data = new Date(dataIso);
  return data.toLocaleString("pt-BR");
}
