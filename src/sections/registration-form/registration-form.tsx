import React from 'react'
import Input from '../../components/input/input'
import Button from '../../components/button/button'
import useForm from '../../hooks/useForm'
import { Select, SelectContent, SelectTrigger, SelectValue } from '../../components/select/select'
import { Variants } from '../../utils/enums'

type props = {
  title: string,
  subsection: string,
}

const RegistrationForm = ({title, subsection}: props) => {
  const name = useForm();
  const description = useForm();
  const address = useForm();
  const date = useForm();
  const reference = useForm();
  const ownerName = useForm();
  const cpf = useForm();
  const phoneNumber = useForm();
  
  async function handleSubmit (event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    
    /*
      API
    */
  }
  
  return (
    <section className='flex flex-nowrap flex-col gap-6 px-30'>
      <h1 className='text-4xl font-extrabold leading-17 text-sky-950'>{title}</h1>
      <form action="" onSubmit={handleSubmit} className='flex flex-nowrap flex-col gap-6'>
        <div className='grid grid-cols-2 gap-6'>
          <div className='flex flex-nowrap flex-col gap-6 w-full'>
            <h2 className='text-base font-bold leading-6 text-sky-950'>Informações básicas</h2>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder='Espécie' />
              </SelectTrigger>
              <SelectContent>

              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder='Gênero' />
              </SelectTrigger>
              <SelectContent>

              </SelectContent>
            </Select>
            <Input label='Nome' name='name' {...name} />
            <Input label='Descrição' name='description' {...description} />
          </div>
          <div className='flex flex-nowrap flex-col gap-6 w-full'>
            <h2 className='text-base font-bold leading-6 text-sky-950'>Foto do pet</h2>
            
          </div>
        </div>
        <div className='flex flex-nowrap flex-col gap-6'>
          <h2 className='text-base font-bold leading-6 text-sky-950'>Características físicas</h2>
          <div className='grid grid-cols-[repeat(auto-fill,minmax(25rem,1fr))] gap-6'>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder='Raça' />
              </SelectTrigger>
              <SelectContent>

              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder='Porte' />
              </SelectTrigger>
              <SelectContent>

              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder='Cor predominante' />
              </SelectTrigger>
              <SelectContent>

              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder='Cor dos olhos' />
              </SelectTrigger>
              <SelectContent>

              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder='idade' />
              </SelectTrigger>
              <SelectContent>

              </SelectContent>
            </Select>
          </div>
        </div>
        <div className='flex flex-nowrap flex-col gap-6'>
          <h2 className='text-base font-bold leading-6 text-sky-950'>{subsection}</h2>
          <Input label='Endereço' name='address' {...address} />
          <div className='grid grid-cols-[repeat(auto-fill,minmax(25rem,1fr))] gap-6'>
            <Input label='Data' name='date' {...date} />
            <Input label='Ponto de referência' name='reference' {...reference} />
          </div>
        </div>
        <div className='flex flex-nowrap flex-col gap-6'>
          <h2 className='text-base font-bold leading-6 text-sky-950'>Informações de contato</h2>
          <div className='grid grid-cols-[repeat(auto-fill,minmax(25rem,1fr))] gap-6'>
            <Input label='Nome do responsável' name='ownerName' {...ownerName} />
            <Input label='CPF' name='cpf' {...cpf} />
            <Input label='Telefone com WhatsApp' name='phoneNumber' {...phoneNumber} />
          </div>
        </div>
        <div className='flex flex-nowrap flex-row justify-between'>
          <Button>Cancelar</Button>
          <Button variant={Variants.SECONDARY}>Salvar</Button>
        </div>
      </form>
    </section>
  )
}

export default RegistrationForm