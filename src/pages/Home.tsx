import Hero from '../sections/hero/hero'
import Recents from '../sections/recents/recents'

const Home = () => {
  return (
    <>
      <Hero />
      <main className="conteudo">
        <Recents
          text="Encontrados Recentemente"
          url="http://localhost:5000/animais/encontrados"
          link="/encontrados"
        />
        <Recents
          text="Perdidos Recentemente"
          url="http://localhost:5000/animais/perdidos"
          link="/perdidos"
        />
      </main>
    </>
  );
}

export default Home
