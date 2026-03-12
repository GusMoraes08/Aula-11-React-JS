import { Link } from "react-router-dom";

export default function MenuLoja() {
  return (
    <nav>
      <Link to="/">Home</Link> | 
      <Link to="/vitrine">Vitrine</Link> | 
      <Link to="/sobre">Sobre</Link>
    </nav>
  );
}