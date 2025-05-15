import * as api from '../../api-client/api';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.formulario');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Coleta dados do formulário
    const especie = form.especie.value;
    const raca = form.raca.value;
    const genero = form.sexo.value;
    const nome = form.nome.value;
    const descricao = form.descricao.value;
    const porte = form.porte.value;
    const cor = form.corPelo.value;
    const corDosOlhos = form.corOlhos.value;
    const idade = form.idade.value;
    const dataDesaparecimento = form.data.value || undefined;
    const localDesaparecimento = form.endereco.value;
    const pontoDeReferencia = form.referencia.value;

    const telefone = form.telefone.value;
    const cpf = form.cpf.value;
    const tutor = form.tutor.value;
    const contato = {
      nome: tutor,
      telefone: telefone,
      CPF: cpf
    };

    const publicacao = {
      status: "encontrado"
    };

    const fileInput = document.getElementById('arquivo');
    const file = fileInput.files[0];

    try {
      // Cria o animal sem imagem
      const novoAnimal = await api.createAnimal({
        especie,
        raca,
        genero,
        nome,
        cor,
        corDosOlhos,
        porte,
        descricao,
        idade,
        dataDesaparecimento,
        localDesaparecimento,
        pontoDeReferencia,
        fotografias: [],
        contato,
        publicacao
      });

      console.log('Animal criado:', novoAnimal);

      if (file && novoAnimal._id) {
        const imagemResposta = await api.uploadAnimalImage(novoAnimal._id, file);
        console.log('Imagem salva:', imagemResposta);
      }

      alert("Animal criado com sucesso!");
      form.reset();
    } catch (error) {
      console.error('Erro ao criar animal:', error);
      alert("Erro ao criar animal");
    }
  });
});
