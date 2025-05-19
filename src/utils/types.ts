export type Animal = {
  name: string;
  sex: string;
  species: string;
  local: string;
  date: string;
  image?: string;
};

type publicacao = {
  id: number,
  status: string,
}

export type jsonData = {
  nome: string,
  genero: string,
  especie: string,
  localDesaparecimento: string,
  dataDesaparecimento: string,
  fotografias: string[],
  publicacao: publicacao,
}

export type jsonFormData = {
  id: string,
  especie: string,
  raca: string,
  genero: string,
  nome: string,
  cor: string,
  corDosOlhos: string,
  porte: string,
  descricao: string,
  idade: string,
  dataDesaparecimento: string,
  localDesaparecimento: string,
  pontoDeReferencia: string,
  fotografias: string[],
  contato: {
    nome: string,
    telefone: string,
    CPF: string,
  },
  publicacao: {
    status: string,
  }
}