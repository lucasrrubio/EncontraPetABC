import './App.css'
import { Outlet } from 'react-router-dom'
import Header from './components/header/header'
import Footer from './components/footer/footer'

function App() {
  return (
    <div>
      <Header />
      <div className='border-2 border-purple-800 border-dashed'>  
        <Outlet />
      </div>
      <Footer/>
    </div>
  )
}

export default App
