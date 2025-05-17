import Input from '../../components/input/input'
import Button from '../../components/button/button'
import { Variants } from '../../utils/enums'
import { FORM_POST } from '../../utils/api'
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import Select from '../../components/select/select'
import Option from '../../components/select/option'

const schema = z.object({
  especie: z.string().nonempty(),
  genero: z.string().nonempty(),
  nome: z.string().nonempty(),
  descricao: z.string().nonempty(),
  fotos: z.string().array().nonempty(),
  raca: z.string().nonempty(),
  porte: z.string().nonempty(),
  corPele: z.string().nonempty(),
  corOlhos: z.string().nonempty(),
  idade: z.coerce.number().int().positive(),
  endereco: z.string().nonempty(),
  data: z.string().date().nonempty(),
  referencia: z.string().nonempty(),
  contato: z.object({
    responsavel: z.string().nonempty(),
    cpf: z.string().nonempty(),
    numero: z.string().nonempty(),
  }),
  publicacao: z.object({
    status: z.string().nonempty(),
  })
});

type formFields = z.infer<typeof schema>;

type props = {
  title: string,
  subsection: string,
  type: string,
}

const RegistrationForm = ({title, subsection, type}: props) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting}
  } = useForm<formFields>({
    defaultValues: {
      nome: 'Desconhecido',
      fotos: [''],
      publicacao: {
        status: type,
      }
    },
    resolver: zodResolver(schema),
  });
  
  const navigate = useNavigate();

  const onSubmit: SubmitHandler<formFields> = async (data) => {
    try {
      console.log(data);
      const {url, options} = FORM_POST(data); 
      const response = await fetch(url, options);
      const json = await response.json();
      console.log(json);
    } catch (e) {
      console.error(e);
      setError("root", {
        message: "Erro ao enviar o formulário"
      });
    }
  }

  function handleCancel() {
    navigate('/'); // Redireciona para a home
  }
  
  return (
    <section className='flex flex-nowrap flex-col gap-6 px-30'>
      <h1 className='text-4xl font-extrabold leading-17 text-sky-950'>{title}</h1>
      <form action="" onSubmit={handleSubmit(onSubmit)} className='flex flex-nowrap flex-col gap-6'>
        <div className='flex flex-nowrap flex-col gap-6 w-full'>
          <div className='flex flex-nowrap flex-col gap-6 w-full'>
            <h2 className='text-base font-bold leading-6 text-sky-950'>Informações básicas</h2>
            <Select label='Espécie' error={errors.especie?.message} {...register("especie")}>
              <Option disabled selected value=''>Selecione uma opção</Option>
              <Option key='CACHORRO' value='Cachorro'>Cachorro</Option>
              <Option key='GATO' value='Gato'>Gato</Option>
              <Option key='PASSARO' value='Pássaro'>Pássaro</Option>
            </Select>
            <Select label='Gênero' error={errors.genero?.message} {...register("genero")}>
              <Option disabled selected value=''>Selecione uma opção</Option>
              <Option key='MACHO' value='Macho'>Macho</Option>
              <Option key='FEMEA' value='Fêmea'>Fêmea</Option>
            </Select>
            <Input label='Nome' error={errors.nome?.message} placeholder='Louro' {...register("nome")} />
            <Input label='Descrição' error={errors.descricao?.message} placeholder='Um papagaio falante' {...register("descricao")} />
          </div>
          <div className='flex flex-nowrap flex-col gap-6 w-full'>
            <h2 className='text-base font-bold leading-6 text-sky-950'>Foto do pet</h2>
            <Input label='Foto' error={errors.fotos?.message} type='url' placeholder='https://www.google.com.br' {...register("fotos.0")} />
          </div>
        </div>
        <div className='flex flex-nowrap flex-col gap-6'>
          <h2 className='text-base font-bold leading-6 text-sky-950'>Características físicas</h2>
          <div className='grid grid-cols-[repeat(auto-fill,minmax(25rem,1fr))] gap-6'>
            <Input label='Raça' error={errors.raca?.message} placeholder='Papagaio' {...register("raca")} />
            <Select label='Porte' error={errors.porte?.message} {...register("porte")}>
              <Option disabled selected value=''>Selecione uma opção</Option>
              <Option key='MINI' value='"Mini"'>Mini</Option>
              <Option key='PEQUENO' value='Pequeno'>Pequeno</Option>
              <Option key='MEDIO' value='Médio'>Médio</Option>
              <Option key='GRANDE' value='Grande'>Grande</Option>
              <Option key='GIGANTE' value='Gigante'>Gigante</Option>
            </Select>
            <Input label='Cor predominante' error={errors.corPele?.message} placeholder='Amarelo' {...register("corPele")} />
            <Input label='Cor dos olhos' error={errors.corOlhos?.message} placeholder='Preto' {...register("corOlhos")} />
            <Input label='Idade' error={errors.idade?.message} type='number' placeholder='20' {...register("idade")} />
          </div>
        </div>
        <div className='flex flex-nowrap flex-col gap-6'>
          <h2 className='text-base font-bold leading-6 text-sky-950'>{subsection}</h2>
          <Input label='Endereço' error={errors.endereco?.message} placeholder='Rua Fubangas' {...register("endereco")} />
          <div className='grid grid-cols-[repeat(auto-fill,minmax(25rem,1fr))] gap-6'>
            <Input label='Data' error={errors.data?.message} type='date' placeholder='xx/xx/xxxx' {...register("data")} />
            <Input label='Ponto de referência' error={errors.referencia?.message} placeholder='Perto do Projac' {...register("referencia")} />
          </div>
        </div>
        <div className='flex flex-nowrap flex-col gap-6'>
          <h2 className='text-base font-bold leading-6 text-sky-950'>Informações de contato</h2>
          <div className='grid grid-cols-[repeat(auto-fill,minmax(25rem,1fr))] gap-6'>
            <Input label='Nome do responsável' error={errors.contato?.responsavel?.message} placeholder='Marquinhos' {...register("contato.responsavel")} />
            <Input label='CPF' error={errors.contato?.cpf?.message} placeholder='xxx.xxx.xxx-xx' {...register("contato.cpf")} />
            <Input label='Telefone com WhatsApp' error={errors.contato?.numero?.message} type='tel' placeholder='(xx) xxxxx-xxxx' {...register("contato.numero")} />
          </div>
        </div>
        <div className='flex flex-nowrap flex-row justify-between items-center'>
          <Button onClick={handleCancel} type="button">Cancelar</Button>
          {
            errors.root && <div className='text-lg font-bold text-red-500'>{errors.root.message}</div>
          }
          <Button type="submit" disabled={isSubmitting} variant={Variants.SECONDARY}>
            {isSubmitting ? "Carregando..." : "Salvar"}
          </Button>
        </div>
      </form>
    </section>
  )
}

export default RegistrationForm
