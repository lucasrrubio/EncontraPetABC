import './App.css'
import { Outlet } from 'react-router-dom'

const FluxoFocado = () => (
  <main style={{ minHeight: '100vh' }}>
    <Outlet />
  </main>
);

export default FluxoFocado