import { Plus, Search } from 'lucide-react'
import LinkWrapper from '../../components/link/link-wrapper'
import salsicha from './salsicha.png'
import { Variants } from '../../utils/enums'

const Hero = () => {
  return (
    <section className='flex flex-wrap flex-row gap-5 justify-around items-center bg-slate-200 rounded-b-4xl'>
      <div className='flex flex-nowrap flex-col gap-15 size-fit'>
        <div className='flex flex-nowrap flex-col gap-5'>
          <h1 className='text-6xl font-extrabold leading-17 text-sky-950'>
            Ajude encontrar<br />pets perdidos
          </h1>
          <p className='font-medium leading-6 text-sky-950'>
            Conectamos pessoas que perderam seus pets com<br />aqueles que podem ajudar a encontrá-los.
          </p>
        </div>
        <div className='flex flex-nowrap flex-row gap-4'>
          <LinkWrapper to="/perdidos/cadastrar">
            <span>
              Perdi um pet
            </span>
            <Search size={24}/>
          </LinkWrapper>
          <LinkWrapper to="/encontrados/cadastrar" variant={Variants.SECONDARY}>
            <span>
              Encontrei um pet
            </span>
            <Plus size={24}/>
          </LinkWrapper>
        </div>
      </div>
      <img src={salsicha} alt="Imagem de cachorro" />
    </section>
  )
}


export default Hero