import React from 'react';
import Input from '../components/input/input';
import Button from '../components/button/button';
import LinkWrapper from '../components/link/link-wrapper';
import AnimalCard from '../components/animal-card/animal-card';
import useFetch from '../hooks/useFetch';
import { Variants } from '../utils/enums';
import { jsonData } from '../utils/types';
import AnimalModal from '../components/animal-modal/AnimalModal';

const Encontrados = () => {
  const { data, request } = useFetch();
  const [selectedAnimal, setSelectedAnimal] = React.useState<any>(null); // State to hold the selected animal for modal
  const url = 'http://localhost:5000/animais/encontrados';

  const options: object = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  };

  // Fetch data when component mounts
  React.useEffect(() => {
    async function fetchData() {
      const { response, json } = await request(url, options);
      console.log(response);
      console.log(json);
    }
    fetchData();
  }, [request]);

  // Function to open the animal details modal
  const openAnimalDetails = (animal: any) => {
    setSelectedAnimal(animal);
  };

  // Function to close the modal
  const closeAnimalDetails = () => {
    setSelectedAnimal(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <main className="conteudo" style={{ flexGrow: 1, padding: '0 4rem' }}>
        <section className="secao-pets">
          <div className="cabecalho-secao" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
            <h1 className="titulo-secao" style={{ fontSize: '2rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              Pets Encontrados
            </h1>
            <p className="descricao-secao" style={{ color: '#555', fontSize: '1rem' }}>
              Veja abaixo os pets encontrados e cadastrados recentemente.
            </p>
          </div>

          <div
            className="linha-acoes"
            style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}
          >
            <div style={{ flex: 1, minWidth: '250px' }}>
              <Input label="Buscar" placeholder="Buscar por nome ou local..." />
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Button variant={Variants.SECONDARY}>Filtros</Button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Button variant={Variants.SECONDARY}>Ordenar por</Button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <LinkWrapper to="/perdidos/cadastrar" variant={Variants.PRIMARY}>
                Cadastrar novo pet
              </LinkWrapper>
            </div>
          </div>

          <div
            className="lista-cards"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}
          >
            {data &&
              data
                .filter((animal: jsonData) => animal.publicacao.status === 'encontrado') // Filter animals that are "found"
                .map(({ nome, genero, especie, localDesaparecimento, dataDesaparecimento, image, publicacao }: jsonData) => (
                  <AnimalCard
                    key={publicacao.id}
                    name={nome}
                    sex={genero}
                    species={especie}
                    local={localDesaparecimento}
                    date={new Date(dataDesaparecimento).toLocaleString('pt-BR')}
                    image={image}
                    onClick={() => openAnimalDetails({ nome, especie, genero, localDesaparecimento, dataDesaparecimento, image, publicacao })}
                  />
                ))}
          </div>
        </section>
      </main>

      {/* Animal Details Modal */}
      <AnimalModal animal={selectedAnimal} onClose={closeAnimalDetails} />
    </div>
  );
};

export default Encontrados;
