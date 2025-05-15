// src/api.js
const BASE_URL = 'http://localhost:5000';

// ——— ANIMAIS ———
export async function getAnimaisPerdidos(page = 0) {
  const res = await fetch(`${BASE_URL}/animais/perdidos?p=${page}`)

  if (!res.ok) {
    const text = await res.text(); // Mostra o HTML em texto para depurar
    throw new Error(`Erro na requisição: ${res.status} - ${text}`);
  }

  const data = await res.json(); // Agora é seguro
  // console.log(data);

  return data;
}

export async function getAnimaisEncontrados(page = 0) {
  const res = await fetch(`${BASE_URL}/animais/encontrados?p=${page}`);

  if (!res.ok) {
    const text = await res.text(); // Mostra o HTML em texto para depurar
    throw new Error(`Erro na requisição: ${res.status} - ${text}`);
  }

  const data = await res.json();
  return data;
}

export async function getAnimalById(id) {
  const res = await fetch(`${BASE_URL}/animais/${id}`);

  if (!res.ok) {
    const text = await res.text(); // Mostra o HTML em texto para depurar
    throw new Error(`Erro na requisição: ${res.status} - ${text}`);
  }

  const data = await res.json();
  return data;
}

export async function createAnimal({ 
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
  fotografias,
  contato,
  publicacao }) {

  const res = await fetch(`${BASE_URL}/animais`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ especie, raca, genero, nome, cor, corDosOlhos, porte, descricao, idade, dataDesaparecimento, localDesaparecimento, pontoDeReferencia, fotografias, contato, publicacao })
  });
  return res.json();
}

export async function updateAnimal(id, {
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
  fotografias,
  contato,
  publicacao }) {
  const res = await fetch(`${BASE_URL}/animais/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ especie, raca, genero, nome, cor, corDosOlhos, porte, descricao, idade, dataDesaparecimento, localDesaparecimento, pontoDeReferencia, fotografias, contato, publicacao })
  });
  return res.json();
}

export async function deleteAnimal(id) {
  const res = await fetch(`${BASE_URL}/animais/${id}`, {
    method: 'DELETE'
  });
  return res.json();
}

// ——— CONTATOS ———
export async function getContatos() {
  const res = await fetch(`${BASE_URL}/contatos`);

  if (!res.ok) {
    const text = await res.text(); // Mostra o HTML em texto para depurar
    throw new Error(`Erro na requisição: ${res.status} - ${text}`);
  }

  const data = await res.json();
  return data;
}

export async function getContatoById(id) {
  const res = await fetch(`${BASE_URL}/contatos/${id}`);
  
  if (!res.ok) {
    const text = await res.text(); // Mostra o HTML em texto para depurar
    throw new Error(`Erro na requisição: ${res.status} - ${text}`);
  }

  const data = await res.json();
  return data;
}

export async function getAnimaisPerdidosDoContato(id) {
  const res = await fetch(`${BASE_URL}/contatos/${id}/animais-perdidos`);
  
  if (!res.ok) {
    const text = await res.text(); // Mostra o HTML em texto para depurar
    throw new Error(`Erro na requisição: ${res.status} - ${text}`);
  }

  const data = await res.json();
  return data;
}

export async function getAnimaisEncontradosDoContato(id) {
  const res = await fetch(`${BASE_URL}/contatos/${id}/animais-encontrados`);
  
  if (!res.ok) {
    const text = await res.text(); // Mostra o HTML em texto para depurar
    throw new Error(`Erro na requisição: ${res.status} - ${text}`);
  }

  const data = await res.json();
  return data;
}

// Essa funcao nao foi testada em /backend/routes/contatos.js
export async function createContato({ nome, telefone, CPF }) {
  const res = await fetch(`${BASE_URL}/contatos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, telefone, CPF })
  });
  return res.json();
}

export async function updateContato(id, data) {
  const res = await fetch(`${BASE_URL}/contatos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteContato(id) {
  const res = await fetch(`${BASE_URL}/contatos/${id}`, {
    method: 'DELETE'
  });
  return res.json();
}

// ——— PUBLICAÇÕES ———
// Acho que essa funcao nao vai ter utilidade nenhuma
export async function getPublicacoes() {
  const res = await fetch(`${BASE_URL}/publicacoes`);
  return res.json();
}

export async function createPublicacao(data) {
  const res = await fetch(`${BASE_URL}/publicacoes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function uploadAnimalImage(animalId, file) {
  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(`${BASE_URL}/animais/${animalId}/foto`, {
    method: 'POST',
    body: formData
  });

  return res.json();
}
