import { useState } from "react";
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { FORM_POST, REGISTER_GET } from '../utils/api'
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
  const { nome, genero, especie, local, data, foto, parametros } = useCard();

  const onSubmit: SubmitHandler<formFields> = async (data) => {
      try {
        console.log(data.CPF);
        const {url, options} = REGISTER_GET(data.CPF); 
        const response = await fetch(url, options);
        const json:jsonFormData[]  = await response.json();
        console.log(json);
        parametros(json[0].nome, json[0].genero, json[0].especie, json[0].localDesaparecimento, json[0].dataDesaparecimento, json[0].fotografias[0])
        setBuscou(true);
      } catch (e) {
        console.error(e);
        setError("root", {
          message: "Erro ao procurar"
        });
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
              !buscou ? (
                <p className="text-zinc-500">Nenhum registro encontrado para este CPF.</p>
              ) : (
                <div className='flex flex-nowrap flex-row gap-4 p-4 w-full rounded-lg bg-slate-200 shadow-lg'>
                  <img src={foto} alt={`foto de ${nome}`} className='rounded-lg' />
                  <div className='flex flex-nowrap flex-col gap-1 size-full'>
                    <h1 className='text-gray-900 font-bold leading-6'>{nome}</h1>
                    <div className='flex flex-nowrap flex-row items-center *:text-gray-500 *:text-xs *:font-medium'>
                      <p>{especie}</p>
                      <Dot className='stroke-gray-500' />
                      <p>{genero}</p>
                    </div>
                    <div className='flex flex-wrap flex-row justify-between *:flex *:flex-nowrap *:flex-row *:gap-1 *:items-center *:text-gray-900'>
                      <div>
                        <MapPin size={16} className='stroke-gray-500' />
                        <p>{local}</p>
                      </div>
                      <div>
                        <Clock size={16} className='stroke-gray-500' />
                        <p>{data}</p>
                      </div>
                    </div>
                  </div>
                  <Button disabled={isSubmitting} variant={Variants.DESTRUCTIVE}>
                      {isSubmitting ? "Carregando..." : "Desativar"}
                  </Button>
                </div>  
              )
            }
          </div>
      </section>
    </main>
  );
};

export default Registros;
