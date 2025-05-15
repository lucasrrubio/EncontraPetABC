import * as api from '../api-client/api.js';

(async () => {
//   TESTE GET /animais/perdidos
//   const page0 = await api.getAnimaisPerdidos(0);
//   console.log(JSON.stringify(page0, null, 2));

  // TESTE POST /animais 
  // nao vai dar para testar pela forma que o nodemon funciona
  // mas usando o postman o endpoint ta certo
  const novo = await api.updateAnimal({
    especie: 'cachorro',
    porte: 'médio',
    descricao: 'Amigável',
    contato: { nome: 'Ana Silva', telefone: '21988887777', CPF: '22222222222' },
    publicacao: { status: 'perdido' }
  });
  console.log('Criou:', novo);

})();