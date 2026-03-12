import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './Home.jsx'
import Vitrine from './Vitrine.jsx'
import Sobre from './SobreLoja.jsx'
import NotFound from './NotFoundLoja.jsx'
import MenuLoja from './MenuLoja.jsx'
import MenuLivro from ".MenuLivro.jsx";
import Livros from "./Livros.jsx";
import Autores from "./Autores.jsx";
import SobreLivro from "./SobreLivro.jsx";
import NotFoundLivro from "./NotFoundLivro.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Home />
    <Vitrine />
    <Sobre />
    <NotFound />
    <MenuLoja />
    <MenuLivro />
    <Livros />
    <Autores />
    <SobreLivro />
    <NotFoundLivro />
  </StrictMode>
)