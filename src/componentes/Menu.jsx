import { Home, Search, PlusSquare, Heart } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Menu() {

  const linkClassName = ({ isActive }) =>
    `transition ${isActive ? "text-black" : "text-gray-400 hover:text-gray-600"}`;

  return (
      <nav className="sticky bottom-0 z-50 flex w-full items-center justify-between border-t border-gray-200 bg-white px-6 py-3">
      
     
      <NavLink to="/" className={linkClassName} aria-label="Inicio">
        <Home className="h-6 w-6" />
      </NavLink>
      
     
      <NavLink to="/search" className={linkClassName} aria-label="Buscar">
        <Search className="h-6 w-6" />
      </NavLink>
      
  
      <button
        type="button"
        aria-label="Crear publicacion"
        className="text-black"
      >
        <PlusSquare className="h-6 w-6" />
      </button>
      
     
      <NavLink to="/likes" className={linkClassName} aria-label="Notificaciones o Likes">
        <Heart className="h-6 w-6" />
      </NavLink>

   
      <NavLink to="/profile" className={linkClassName} aria-label="Perfil">
        <img
          src="https://i.pinimg.com/736x/6e/58/6e/6e586e805134af69c7a6ef91670f3ccc.jpg"
          alt="Perfil"
          className="h-6 w-6 rounded-full object-cover border border-gray-200"
        />
      </NavLink>
      
    </nav>
  );
}
