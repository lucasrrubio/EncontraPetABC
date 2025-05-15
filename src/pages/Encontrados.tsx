import { useEffect, useState } from "react";
import { getAnimaisEncontrados } from '../api-client/api';
import Input from '../components/input/input';
import Button from '../components/button/button';
import LinkWrapper from '../components/link/link-wrapper';
import { Variants } from '../utils/enums';
import AnimalCard from '../components/animal-card/animal-card';

const Encontrados = () => {
  const [dados, setDados] = useState<any[]>([]);

  useEffect(() => {
    getAnimaisEncontrados()
      .then((res: any[]) => setDados(res))
      .catch((err: unknown) => console.error("Erro ao carregar pets encontrados:", err));
  }, []);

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

          <div className="linha-acoes" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ flex: 1, minWidth: '250px' }}>
              <Input label="Buscar" placeholder="Buscar por nome ou local..." />
            </div>
            <Button variant={Variants.SECONDARY}>Filtros</Button>
            <Button variant={Variants.SECONDARY}>Ordenar por</Button>
            <LinkWrapper to="/encontrados/cadastrar" variant={Variants.PRIMARY}>
              Cadastrar novo pet
            </LinkWrapper>
          </div>

          <div className="lista-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {dados.length === 0 ? (
              <div className="estado-vazio">
                <p className="mensagem-vazio">Nenhum pet encontrado foi cadastrado até o momento.</p>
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

export default Encontrados;