document.addEventListener("DOMContentLoaded", () => {
  const especieSelect = document.getElementById("especie");
  const sexoSelect = document.getElementById("sexo");
  const racaSelect = document.getElementById("raca");
  const porteSelect = document.getElementById("porte");
  const corPeloSelect = document.getElementById("cor-pelo");
  const corOlhosSelect = document.getElementById("cor-olhos");
  const idadeSelect = document.getElementById("idade");
  const inputArquivo = document.getElementById("arquivo");
  const previewContainer = document.getElementById("preview-imagem");
  const form = document.querySelector("form");

  const opcoes = {
    especie: ["Cachorro", "Gato", "Passarinho"],
    sexo: ["Macho", "Fêmea"],
    racas: {
      cachorro: ["SRD", "Poodle", "Golden Retriever", "Labrador", "Bulldog", "Beagle", "Shih Tzu", "Pinscher", "Dachshund", "Yorkshire", "Husky Siberiano", "Chihuahua", "Outro"],
      gato: ["SRD", "Persa", "Siamês", "Maine Coon", "Sphynx", "Angorá", "Ragdoll", "British Shorthair", "Bengal", "Outro"],
      passarinho: ["Calopsita", "Papagaio", "Periquito", "Canário", "Agapornis", "Arara", "Outro"]
    },
    porte: ["Pequeno", "Médio", "Grande"],
    cores: ["Preto", "Branco", "Marrom", "Caramelo", "Cinza", "Dourado", "Mesclado", "Amarelo", "Laranja", "Bege", "Outro"],
    coresOlhos: ["Preto", "Castanho", "Azul", "Verde", "Mel", "Vermelho", "Outro"],
    idades: ["Filhote", "Jovem", "Adulto", "Idoso"]
  };

  function preencherSelect(select, placeholder, valores) {
    select.innerHTML = `<option disabled selected>${placeholder}</option>`;
    valores.forEach(valor => {
      const option = document.createElement("option");
      option.value = valor.toLowerCase();
      option.textContent = valor;
      select.appendChild(option);
    });
  }

  preencherSelect(especieSelect, "Espécie", opcoes.especie);
  preencherSelect(sexoSelect, "Sexo", opcoes.sexo);
  preencherSelect(porteSelect, "Porte", opcoes.porte);
  preencherSelect(corPeloSelect, "Cor predominante", opcoes.cores);
  preencherSelect(corOlhosSelect, "Cor dos olhos", opcoes.coresOlhos);
  preencherSelect(idadeSelect, "Idade", opcoes.idades);
  preencherSelect(racaSelect, "Raça", []);

  especieSelect.addEventListener("change", () => {
    const especieSelecionada = especieSelect.value.toLowerCase();
    const racas = opcoes.racas[especieSelecionada] || ["SRD", "Outro"];
    preencherSelect(racaSelect, "Raça", racas);
  });

  inputArquivo?.addEventListener("change", (e) => {
    const arquivo = e.target.files[0];
    if (arquivo && arquivo.type.startsWith("image/")) {
      const leitor = new FileReader();
      leitor.onload = () => {
        previewContainer.innerHTML = `<img src="${leitor.result}" alt="Pré-visualização da imagem" style="max-height: 240px; object-fit: cover;" />`;
      };
      leitor.readAsDataURL(arquivo);
    } else {
      previewContainer.innerHTML = "";
    }
  });

  async function redimensionarImagem(file, larguraMax = 600) {
    return new Promise((resolve) => {
      const leitor = new FileReader();
      leitor.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const proporcao = larguraMax / img.width;
          canvas.width = larguraMax;
          canvas.height = img.height * proporcao;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.8)); // qualidade 80%
        };
        img.src = e.target.result;
      };
      leitor.readAsDataURL(file);
    });
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const arquivo = inputArquivo?.files[0];

      const pet = {
        tipo: window.location.href.includes("encontrado") ? "encontrado" : "perdido",
        especie: especieSelect.value,
        sexo: sexoSelect.value,
        nome: formData.get("nome") || "",
        descricao: formData.get("descricao") || "",
        imagem: "",
        raca: racaSelect.value,
        porte: porteSelect.value,
        corPelo: corPeloSelect.value,
        corOlhos: corOlhosSelect.value,
        idade: idadeSelect.value,
        local: formData.get("endereco") || "",
        referencia: formData.get("referencia") || "",
        data: formData.get("data") || "",
        horario: new Date().toLocaleString("pt-BR"),
        telefone: formData.get("telefone") || "",
        tutor: formData.get("tutor") || "",
        cpf: formData.get("cpf") || ""
      };

      try {
        if (arquivo && arquivo.type.startsWith("image/")) {
          pet.imagem = await redimensionarImagem(arquivo);
        }

        const registros = JSON.parse(localStorage.getItem("registros")) || [];
        registros.push(pet);
        localStorage.setItem("registros", JSON.stringify(registros));

        window.location.href = pet.tipo === "perdido" ? "perdidos.html" : "encontrados.html";
      } catch (err) {
        alert("Erro ao salvar o pet. Tente novamente.");
        console.error(err);
      }
    });
  }
});
