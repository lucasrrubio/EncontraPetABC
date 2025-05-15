import Hero from '../sections/hero/hero'
import Recents from '../sections/recents/recents'
import RegistrationHeader from '../sections/registration-header/registration-header'

const Home = () => {
  return (
    <main>
      <Hero />
      <RegistrationHeader to='' />
      <Recents text="Encontrados Recentemente">
          
      </Recents>
      <Recents text="Perdidos Recentemente">
          
      </Recents>
    </main>
  )
}

export default Home