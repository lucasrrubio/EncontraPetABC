import { X } from 'lucide-react'
import './App.css'
import AnimalCard from './components/animal-card/animal-card'
import Button from './components/button/button'
import { Sex, Species, Variants } from './utils/enums'

// <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />

function App() {
  return (
    <>
      
      <Button variant={Variants.PRIMARY} text = "Ver mais">
        <X size={16}/>
      </Button>
    </>
  )
}

export default App
