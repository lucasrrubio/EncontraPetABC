import React from 'react'

const useCard = () => {
  

  const [nome, setNome] = React.useState<string>('');
  const [genero, setgenero] = React.useState<string>('');
  const [especie, setespecie] = React.useState<string>('');
  const [local, setLocal] = React.useState<string>('');
  const [data, setData] = React.useState<string>('');
  const [foto, setFoto] = React.useState<string>('');

  function parametros(name: string, sex: string, species: string, place: string, date: string, image: string){
    setNome(name);
    setgenero(sex);
    setespecie(species);
    setLocal(place);
    setData(new Date(date).toLocaleString("pt-BR"));
    setFoto(image);
  }
  
  
  return {
    nome, genero, especie, local, data, foto, parametros,
  };
}

export default useCard