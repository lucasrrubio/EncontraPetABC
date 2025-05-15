import Hero from '../sections/hero/hero'
import Recents from '../sections/recents/recents'
import RegistrationForm from '../sections/registration-form/registration-form'
import RegistrationHeader from '../sections/registration-header/registration-header'

const Home = () => {
  return (
    <main>
      <Hero />
      <Recents text="Encontrados Recentemente">
          
      </Recents>
      <Recents text="Perdidos Recentemente">
          
      </Recents>
      <RegistrationHeader to='' />
      <RegistrationForm title='Cadastrar Pet Encontrado' subsection='Onde e quando foi encontrado'/>
    </main>
  )
}

export default Home