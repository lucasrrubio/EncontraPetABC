import { useState } from "react";
import Input from '../components/input/input';
import AnimalCard from '../components/animal-card/animal-card';
import { getContatos, getAnimaisPerdidosDoContato, getAnimaisEncontradosDoContato } from '../api-client/api';

const Registros = () => {
  const [cpf, setCpf] = useState("");
  const [registros, setRegistros] = useState<any[]>([]);
  const [buscou, setBuscou] = useState(false);

  const buscarRegistros = async (e: React.FormEvent) => {
    e.preventDefault();
    setBuscou(false);
    setRegistros([]);

    try {
      const contatos = await getContatos();
      const contato = contatos.find((c: any) => c.CPF === cpf);

      if (!contato) {
        setRegistros([]);
        setBuscou(true);
        return;
      }

      const [perdidos, encontrados] = await Promise.all([
        getAnimaisPerdidosDoContato(contato.id),
        getAnimaisEncontradosDoContato(contato.id),
      ]);

      setRegistros([...perdidos, ...encontrados]);
    } catch (error) {
      console.error("Erro ao buscar registros:", error);
    } finally {
      setBuscou(true);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <main className="conteudo" style={{ flexGrow: 1, padding: '0 4rem' }}>
        <section className="secao-pets">
          <div className="cabecalho-secao" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
            <h1 className="titulo-secao" style={{ fontSize: '2rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              Buscar meus registros
            </h1>
            <p className="descricao-secao" style={{ color: '#555', fontSize: '1rem' }}>
              Informe o CPF usado nos cadastros para visualizar seus anúncios.
            </p>
          </div>

          <form onSubmit={buscarRegistros} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '250px' }}>
              <Input label="CPF" placeholder="Digite seu CPF" value={cpf} onChange={(e) => setCpf(e.target.value)} />
            </div>
          </form>

          {buscou && (
            <div className="lista-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
              {registros.length === 0 ? (
                <div className="estado-vazio">
                  <p className="mensagem-vazio">Nenhum registro encontrado para este CPF.</p>
                </div>
              ) : (
                registros.map((pet, i) => (
                  <AnimalCard
                    key={i}
                    name={pet.nome}
                    sex={pet.sexo || pet.genero}
                    species={pet.especie}
                    local={pet.localDesaparecimento || pet.pontoDeReferencia || "Local não informado"}
                    date={pet.dataDesaparecimento || new Date(pet.createdAt || '').toLocaleString("pt-BR")}
                    image={pet.fotografias?.[0]}
                  />
                ))
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Registros;
