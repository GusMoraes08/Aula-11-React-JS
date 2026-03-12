import { Link } from "react-router-dom";

function MenuLivro() {
  return (
    <nav>
      <Link to="/">Livros</Link> | 
      <Link to="/autores">Autores</Link> | 
      <Link to="/sobre">Sobre</Link>
    </nav>
  );
}

export default MenuLivro;