import { useEffect, useState } from "react";
import { getAnimaisPerdidos } from '../api-client/api';
import Input from '../components/input/input';
import Button from '../components/button/button';
import LinkWrapper from '../components/link/link-wrapper';
import { Variants } from '../utils/enums';
import AnimalCard from '../components/animal-card/animal-card';

const Perdidos = () => {
  const [dados, setDados] = useState<any[]>([]);

  useEffect(() => {
    getAnimaisPerdidos()
      .then((res: any[]) => setDados(res))
      .catch((err: unknown) => console.error("Erro ao carregar pets perdidos:", err));
  }, []);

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
            {dados.length === 0 ? (
              <div className="estado-vazio">
                <p className="mensagem-vazio">Nenhum pet perdido foi encontrado até o momento.</p>
              </div>
            ) : (
              dados.map((pet, i) => (
                <AnimalCard
                  key={i}
                  name={pet.nome}
                  sex={pet.sexo}
                  species={pet.especie}
                  local={pet.local || pet.endereco || "Local não informado"}
                  date={new Date(pet.createdAt || pet.publicacao?.createdAt || '').toLocaleString("pt-BR")}
                  image={pet.image}
                />
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Perdidos;