import './App.css'
import { Sex, Species } from './utils/enums'
import AnimalCard from './components/animal-card/animal-card'
import Footer from './components/footer/footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/header/header'
import Hero from './sections/hero/hero'
import Recents from './sections/recents/recents'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/select/select'
import Pagination from './components/pagination/pagination'
import LinkWrapper from './components/link/link-wrapper'
import PaginationItem from './components/pagination/paginationItem'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className='border-2 border-purple-800 border-dashed'>  
        <Hero />
        <Recents text="Encontrados Recentemente">
          <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
          <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
          <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
          <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
        </Recents>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione um valor" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">1</SelectItem>
            <SelectItem value="2">2</SelectItem>
            <SelectItem value="3">3</SelectItem>
            <SelectItem value="4">4</SelectItem>
          </SelectContent>
        </Select>
        <Pagination>
          <PaginationItem to="">1</PaginationItem>
          <PaginationItem to="">2</PaginationItem>
        </Pagination>
        <Recents text="Perdidos Recentemente">
          <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
          <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
          <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
          <AnimalCard name="Louro" sex={Sex.MACHO} species={Species.PASSARO} local='Santo André, SP' date="Há 10 horas" />
        </Recents>
      </div>
      <Routes>
        <Route path='*' />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
