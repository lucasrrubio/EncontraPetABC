import React from 'react';
import Input from '../components/input/input';
import Button from '../components/button/button';
import LinkWrapper from '../components/link/link-wrapper';
import AnimalCard from '../components/animal-card/animal-card';
import useFetch from '../hooks/useFetch';
import { Variants } from '../utils/enums';
import { jsonData } from '../utils/types';

const Perdidos = () => {
  const {data, request } = useFetch();
  const url = 'http://localhost:5000/animais/perdidos';

  const options: object = {
    method: 'GET',
    headers: {
    'Content-Type': 'application/json',
    },
    cache: 'no-store',
  };

  React.useEffect(() => {
      async function fetchData() {
        const {response, json} = await request(url, options);
        console.log(response);
        console.log(json);
      };
      fetchData();
    }, [request])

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

          <div className="linha-acoes" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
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

          <div className="lista-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {data.length === 0 ? (
              <div className="estado-vazio">
                <p className="mensagem-vazio">Nenhum pet perdido foi encontrado até o momento.</p>
              </div>
              ) : (
              data.map(({nome, genero, especie, localDesaparecimento, dataDesaparecimento, image, publicacao}: jsonData) => (
            <AnimalCard
              key = {publicacao.id}
              name={nome}
              sex={genero}
              species={especie}
              local={localDesaparecimento}
              date={new Date(dataDesaparecimento).toLocaleString("pt-BR")}
              image={image}
            />)))
            }
          </div>
        </section>
      </main>
    </div>
  );
};

export default Perdidos;