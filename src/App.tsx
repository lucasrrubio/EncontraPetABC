import './App.css'
import { X } from 'lucide-react'
import { Sex, Species, Variants } from './utils/enums'
import AnimalCard from './components/animal-card/animal-card'
import Button from './components/button/button'
import Footer from './components/footer/footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <div className='border-2 border-purple-800 border-dashed'>  
        <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
        <Button variant={Variants.DESTRUCTIVE}>
          <X size={16}/>
          Ver mais
        </Button>
      </div>
      <Routes>
        <Route path='*' />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
