import React from 'react'
import Input from '../../components/input/input'
import Button from '../../components/button/button'
import useForm from '../../hooks/useForm'
import { Variants } from '../../utils/enums'
import { FORM_POST } from '../../utils/api'
import { jsonFormData } from '../../utils/types'
import { useNavigate } from 'react-router-dom'  // Importação do useNavigate

type props = {
  title: string,
  subsection: string,
  type: string,
}

const RegistrationForm = ({title, subsection, type}: props) => {
  const especie = useForm();
  const genero = useForm();
  const nome = useForm();
  const descricao = useForm();

  const foto = useForm();

  const raca = useForm();
  const porte = useForm();
  const corPele = useForm();
  const corOlhos = useForm();
  const idade = useForm();
  
  const endereco = useForm();
  const data = useForm();
  const referencia = useForm();

  const responsavel = useForm();
  const cpf = useForm();
  const numero = useForm();

  const navigate = useNavigate(); // Hook para navegação

  async function handleSubmit (event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    
    const jsonString: jsonFormData = {
      especie: especie.value,
      raca: raca.value,
      genero: genero.value,
      nome: nome.value,
      cor: corPele.value,
      corDosOlhos: corOlhos.value,
      porte: porte.value,
      descricao: descricao.value,
      idade: idade.value,
      dataDesaparecimento: data.value,
      localDesaparecimento: endereco.value,
      pontoDeReferencia: referencia.value,
      fotografias: [foto.value],
      contato: {
        nome: responsavel.value,
        telefone: numero.value,
        CPF: cpf.value,
      },
      publicacao: {
        status: "perdido",
      }
    }

    const {url, options} = FORM_POST(jsonString);
    
    const response = await fetch(url, options);
    const json = await response.json();
    console.log(json)
  }

  function handleCancel() {
    navigate('/'); // Redireciona para a home
  }
  
  return (
    <section className='flex flex-nowrap flex-col gap-6 px-30'>
      <h1 className='text-4xl font-extrabold leading-17 text-sky-950'>{title}</h1>
      <form action="" onSubmit={handleSubmit} className='flex flex-nowrap flex-col gap-6'>
        <div className='grid grid-cols-2 gap-6'>
          <div className='flex flex-nowrap flex-col gap-6 w-full'>
            <h2 className='text-base font-bold leading-6 text-sky-950'>Informações básicas</h2>
            <Input label='Espécie' name='especie' {...especie} />
            <Input label='Gênero' name='genero' {...genero} />
            <Input label='Nome' name='nome' {...nome} />
            <Input label='Descrição' name='descricao' {...descricao} />
          </div>
          <div className='flex flex-nowrap flex-col gap-6 w-full'>
            <h2 className='text-base font-bold leading-6 text-sky-950'>Foto do pet</h2>
            <Input label='Foto' name='foto' {...foto} />
          </div>
        </div>
        <div className='flex flex-nowrap flex-col gap-6'>
          <h2 className='text-base font-bold leading-6 text-sky-950'>Características físicas</h2>
          <div className='grid grid-cols-[repeat(auto-fill,minmax(25rem,1fr))] gap-6'>
            <Input label='Raça' name='raca' {...raca} />
            <Input label='Porte' name='porte' {...porte} />
            <Input label='Cor predominante' name='corPele' {...corPele} />
            <Input label='Cor dos olhos' name='corOlhos' {...corOlhos} />
            <Input label='Idade' name='idade' {...idade} />
          </div>
        </div>
        <div className='flex flex-nowrap flex-col gap-6'>
          <h2 className='text-base font-bold leading-6 text-sky-950'>{subsection}</h2>
          <Input label='Endereço' name='endereco' {...endereco} />
          <div className='grid grid-cols-[repeat(auto-fill,minmax(25rem,1fr))] gap-6'>
            <Input label='Data' name='data' {...data} />
            <Input label='Ponto de referência' name='referencia' {...referencia} />
          </div>
        </div>
        <div className='flex flex-nowrap flex-col gap-6'>
          <h2 className='text-base font-bold leading-6 text-sky-950'>Informações de contato</h2>
          <div className='grid grid-cols-[repeat(auto-fill,minmax(25rem,1fr))] gap-6'>
            <Input label='Nome do responsável' name='responsavel' {...responsavel} />
            <Input label='CPF' name='cpf' {...cpf} />
            <Input label='Telefone com WhatsApp' name='numero' {...numero} />
          </div>
        </div>
        <div className='flex flex-nowrap flex-row justify-between'>
  <Button
    onClick={handleCancel}
    type="button"
    variant={Variants.SECONDARY}
    className="hover:bg-gray-300 hover:text-gray-900 transition-colors duration-200"
  >
    Cancelar
  </Button>
  <Button
    type="submit"
    variant={Variants.SECONDARY}
    className="hover:bg-gray-300 hover:text-gray-900 transition-colors duration-200"
  >
    Salvar
  </Button>
</div>

      </form>
    </section>
  )
}

export default RegistrationForm
