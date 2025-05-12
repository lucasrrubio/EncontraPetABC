import './App.css'
import { X } from 'lucide-react'
import { Sex, Species, Variants } from './utils/enums'
import AnimalCard from './components/animal-card/animal-card'
import Button from './components/button/button'
import Footer from './components/footer/footer'

function App() {
  return (
    <div>
      <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
      <Button variant={Variants.PRIMARY} text = "Ver mais">
        <X size={16}/>
      </Button>
      <Footer/>
    </div>
  )
}

export default App
