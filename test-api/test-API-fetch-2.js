import * as api from '../api-client/api.js';

(async () => {
  // TESTE PUT /animais
  const atualizado = await api.createAnimal({
    especie: 'cachorro',
    porte: 'médio',
    descricao: 'Amigável',
    contato: { nome: 'Clara Silva', telefone: '21988887777', CPF: '22222222222' },
    publicacao: { status: 'perdido' }
  });
  console.log('Atualizou:', atualizado);
})();