import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/home.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/encontrados",
        element: ""
      },
      {
        path: "/encontrados/cadastrar",
        element: ""
      },
      {
        path: "/encontrados/:id",
        element: ""
      },{
        path: "/perdidos",
        element: ""
      },
      {
        path: "/perdidos/cadastrar",
        element: ""
      },
      {
        path: "/perdidos/:id",
        element: ""
      },
      {
        path: "/registros",
        element: ""
      },
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
