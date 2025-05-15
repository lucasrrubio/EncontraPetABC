import Hero from '../sections/hero/hero'
import Recents from '../sections/recents/recents'
import RegistrationForm from '../sections/registration-form/registration-form'
import RegistrationHeader from '../sections/registration-header/registration-header'

const Home = () => {

  fetch('http://localhost:5000/animais/encontrados', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
  }
})
.then(response => response.json())
.then(data => console.log(data));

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