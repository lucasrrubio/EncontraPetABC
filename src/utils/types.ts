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
}

export type jsonData = {
  nome: string,
  genero: string,
  especie: string,
  localDesaparecimento: string,
  dataDesaparecimento: string,
  image: string,
  publicacao: publicacao,
}