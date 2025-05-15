import './index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.tsx';

import Home from './pages/Home.tsx';
import Perdidos from './pages/Perdidos.tsx';
import Encontrados from './pages/Encontrados.tsx';
import CadastroPerdido from './pages/CadastroPerdido.tsx';
import CadastroEncontrado from './pages/CadastroEncontrado.tsx';
import Registros from './pages/Registros.tsx';
import FluxoFocado from './FluxoFocado.tsx';

// detalhe.tsx

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '', element: <Home /> },
      { path: 'perdidos', element: <Perdidos /> },
      { path: 'encontrados', element: <Encontrados /> },
      { path: 'registros', element: <Registros /> },
    ]
  },
  {
    path: '/',
    element: <FluxoFocado />,
    children: [
      { path: 'perdidos/cadastrar', element: <CadastroPerdido /> },
      { path: 'encontrados/cadastrar', element: <CadastroEncontrado /> }
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
