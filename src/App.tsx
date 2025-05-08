import './App.css'
import AnimalCard from './components/animal-card/animal-card'
import { Sex, Species } from './utils/enums'

function App() {
  return (
    <>
      <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
    </>
  )
}

export default App
