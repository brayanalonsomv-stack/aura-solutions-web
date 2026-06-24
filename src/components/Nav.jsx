import { NavLink } from 'react-router-dom'
import logoFull from '../assets/images/logo-full-final.png'

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <NavLink to="/" className="logo-link">
          <img src={logoFull} alt="Aura Solutions" className="logo-full" />
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Inicio</NavLink>
          <NavLink to="/servicios" className={({ isActive }) => isActive ? 'active' : ''}>Servicios</NavLink>
          <NavLink to="/casos-de-exito" className={({ isActive }) => isActive ? 'active' : ''}>Casos de éxito</NavLink>
          <NavLink to="/nosotros" className={({ isActive }) => isActive ? 'active' : ''}>Nosotros</NavLink>
          <NavLink to="/blog" className={({ isActive }) => isActive ? 'active' : ''}>Blog</NavLink>
          <NavLink to="/contacto" className={({ isActive }) => isActive ? 'active' : ''}>Contacto</NavLink>
        </div>
        <a className="nav-cta" href="https://wa.me/50688523243?text=Hola%2C%20quiero%20cotizar%20un%20proyecto" target="_blank" rel="noopener noreferrer">
          Hablemos de tu proyecto →
        </a>
      </div>
    </nav>
  )
}
