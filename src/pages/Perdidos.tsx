import React from 'react';
import Input from '../components/input/input';
import Button from '../components/button/button';
import LinkWrapper from '../components/link/link-wrapper';
import AnimalCard from '../components/animal-card/animal-card';
import useFetch from '../hooks/useFetch';
import { Variants } from '../utils/enums';
import AnimalModal from '../components/animal-modal/AnimalModal';
import { getAnimalById } from '../api-client/api';

const Perdidos = () => {
  const { data, request } = useFetch();
  const url = 'http://localhost:5000/animais/perdidos';

  const [animalSelecionado, setAnimalSelecionado] = React.useState(null);

  const abrirDetalhesAnimal = async (id: string) => {
    try {
      const animalDetalhado = await getAnimalById(id);
      setAnimalSelecionado(animalDetalhado);
    } catch (err) {
      console.error("Erro ao buscar detalhes do animal:", err);
    }
  };

  React.useEffect(() => {
    async function fetchData() {
      await request(url, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
      });
    }
    fetchData();
  }, [request]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <main className="conteudo" style={{ flexGrow: 1, padding: '0 4rem' }}>
        <section className="secao-pets">
          <div className="cabecalho-secao" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
            <h1 className="titulo-secao" style={{ fontSize: '2rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              Pets Perdidos
            </h1>
            <p className="descricao-secao" style={{ color: '#555', fontSize: '1rem' }}>
              Veja abaixo os pets que foram reportados como perdidos recentemente.
            </p>
          </div>

          <div className="linha-acoes" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ flex: 1, minWidth: '250px' }}>
              <Input label="Buscar" placeholder="Buscar por nome ou local..." />
            </div>
            <Button variant={Variants.SECONDARY}>Filtros</Button>
            <Button variant={Variants.SECONDARY}>Ordenar por</Button>
            <LinkWrapper to="/perdidos/cadastrar" variant={Variants.PRIMARY}>
              Cadastrar novo pet
            </LinkWrapper>
          </div>

          <div className="lista-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {data && data.map((animal) => {
              console.log("Animal renderizado:", animal); // 👈 Debug
              return (
                <AnimalCard
                  key={animal._id}
                  name={animal.nome}
                  sex={animal.genero}
                  species={animal.especie}
                  local={animal.localDesaparecimento}
                  date={new Date(animal.dataDesaparecimento).toLocaleString("pt-BR")}
                  image={animal.image}
                  onClick={() => abrirDetalhesAnimal(animal._id)} // ✅ Agora usa o _id correto!
                />
              );
            })}
          </div>

          {animalSelecionado && (
            <AnimalModal
              animal={animalSelecionado}
              onClose={() => setAnimalSelecionado(null)}
            />
          )}
        </section>
      </main>
    </div>
  );
};

export default Perdidos;
