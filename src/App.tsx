import './App.css'
import AnimalCard from './components/animal-card/animal-card'
import Footer from './components/footer/footer'
import { Sex, Species } from './utils/enums'

function App() {
  return (
    <div>
      <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />

      <Footer/>
    </div>
  )
}

export default App
