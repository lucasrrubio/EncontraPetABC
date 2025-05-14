import './App.css'
import { X } from 'lucide-react'
import { Sex, Species, Variants } from './utils/enums'
import AnimalCard from './components/animal-card/animal-card'
import Button from './components/button/button'
import Footer from './components/footer/footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/header/header'
import Hero from './sections/hero/hero'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className='border-2 border-purple-800 border-dashed'>  
        <Hero />
        <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
      </div>
      <Routes>
        <Route path='*' />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
