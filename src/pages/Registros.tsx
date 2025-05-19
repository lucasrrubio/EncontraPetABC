import { useState } from "react";
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { REGISTER_GET, REGISTER_DELETE } from '../utils/api'
import { Variants } from '../utils/enums';
import Button from '../components/button/button';
import Input from '../components/input/input';
import AnimalCard from '../components/animal-card/animal-card';
import { jsonFormData } from "../utils/types";
import useCard from "../hooks/useCard";
import { Clock, Dot, MapPin } from "lucide-react";

const schema = z.object({
  CPF: z.string().length(11).nonempty(),
});

type formFields = z.infer<typeof schema>;

const Registros = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<formFields>({
    resolver: zodResolver(schema),
  });
  const [buscou, setBuscou] = useState(false);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [cpf, setCpf] = useState<string>("");
  const { nome, genero, especie, local, data, foto, parametros } = useCard();

  const onSubmit: SubmitHandler<formFields> = async (data) => {
    try {
      console.log(data.CPF);
      const {url, options} = REGISTER_GET(data.CPF); 
      const response = await fetch(url, options);
      const json:jsonFormData[]  = await response.json();
      console.log(json);
      parametros(json[0].nome, json[0].genero, json[0].especie, json[0].localDesaparecimento, json[0].dataDesaparecimento, json[0].fotografias[0])
      setCpf(data.CPF);
      setBuscou(true);
    } catch (e) {
      console.error(e);
      setError("root", {
        message: "Erro ao procurar"
      });
    }
  }

  const onDelete = async () => {
    try {
      setDeleting(true);
      const {url, options} = REGISTER_DELETE(cpf); 
      const response = await fetch(url, options);
      const json  = await response.json();
      console.log(json);
    } catch (e) {
      console.error(e);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <main className="size-full">
      <section className="flex flex-nowrap flex-col px-16">
        <div className="my-8">
          <h1 className="text-4xl font-semibold mb-2 text-sky-950">Buscar meus registros</h1>
          <p className="text-base text-zinc-500">
            Informe o CPF usado para cadastrar para visualizar seu anúncio.
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-nowrap flex-row items-center gap-4 mb-8">
          <Input error={errors.CPF?.message} placeholder="Digite seu CPF" {...register('CPF')} />
          <Button disabled={isSubmitting} variant={Variants.SECONDARY}>
            {isSubmitting ? "Carregando..." : "Procurar"}
          </Button>
        </form>
        <div className="flex flex-nowrap flex-col gap-8">
            {
              buscou ? (
                <div className='flex flex-nowrap flex-row justify-between items-center gap-4 p-4 w-full rounded-lg bg-slate-200 shadow-lg'>
                  <AnimalCard image={foto}  name={nome} sex={genero} species={especie} local={local} date={new Date(data).toLocaleString("pt-BR",{ year: 'numeric', month: 'long', day: 'numeric' })} />
                  <Button disabled={deleting} onClick={onDelete} variant={Variants.DESTRUCTIVE}>
                      {deleting ? "Carregando..." : "Desativar"}
                  </Button>
                </div>
              ) : (
                <p className="text-zinc-500">Nenhum registro encontrado para este CPF.</p>
              )
            }
          </div>
      </section>
    </main>
  );
};

export default Registros;
