import Hero from '../sections/hero/hero'
import Recents from '../sections/recents/recents'
import RegistrationForm from '../sections/registration-form/registration-form'
import RegistrationHeader from '../sections/registration-header/registration-header'

const Home = () => {
  fetch ("https://redesigned-winner-7vv95gj9wg6pcrg5q-5000.app.github.dev/").then(res => res.json).then((res) => console.log(res)) 
  return (
    <>
      <Hero />
      <main className="conteudo">
        <Recents text="Encontrados Recentemente" status="encontrado" />
        <Recents text="Perdidos Recentemente" status="perdido" />
      </main>
    </>
  );
}

export default Home