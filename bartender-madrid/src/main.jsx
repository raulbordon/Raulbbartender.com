import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css'

// ✅ NUEVO: tus estilos (identidad primero, layout después)
import './styles/theme.css'
import './styles/typography.css'
import './styles/components.css'
import './App.css'

import App from './App'

// Pages...
import Home from './pages/Home'
import Consultoria from './pages/Consultoria'
import Formacion from './pages/Formacion'
import InspiracionEstilo from './pages/InspiracionEstilo'
import Contacto from './pages/Contacto'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <App />,
      children: [
        { index: true, element: <Home /> },
        { path: 'consultoria', element: <Consultoria /> },
        { path: 'formacion', element: <Formacion /> },
        { path: 'inspiracion-estilo', element: <InspiracionEstilo /> },
        { path: 'contacto', element: <Contacto /> },
      ],
    },
  ],
  {
    future: {
      v7_startTransition: true,
    },
  }
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)