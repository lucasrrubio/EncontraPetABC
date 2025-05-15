import Hero from '../sections/hero/hero'
import Recents from '../sections/recents/recents'
import RegistrationForm from '../sections/registration-form/registration-form'
import RegistrationHeader from '../sections/registration-header/registration-header'

const Home = () => {
  return (
    <>
      <Hero />
      <main className="conteudo">
        <Recents text="Encontrados Recentemente" tipo="encontrado" />
        <Recents text="Perdidos Recentemente" tipo="perdido" />
      </main>
    </>
  );
}

export default Home