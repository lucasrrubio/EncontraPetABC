import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/header/header'
import Home from './pages/home'
import Footer from './components/footer/footer'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className='border-2 border-purple-800 border-dashed'>  
        <Home />
        <Routes>
          <Route path='*' />
        </Routes>
      </div>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
