import Hero from '../sections/hero/hero'
import Recents from '../sections/recents/recents'

const Home = () => {
  return (
    <main>
      <Hero />
      <Recents text="Encontrados Recentemente">
          
      </Recents>
      <Recents text="Perdidos Recentemente">
          
      </Recents>
    </main>
  )
}

export default Home