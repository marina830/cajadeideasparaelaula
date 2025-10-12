import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// 🔹 Importá el contexto del carrito
import CartProvider from './context/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      {/* 🔹 Envolvemos toda la app con el proveedor del carrito */}
      <CartProvider>
        <App />
      </CartProvider>
    </HashRouter>
  </StrictMode>
)
