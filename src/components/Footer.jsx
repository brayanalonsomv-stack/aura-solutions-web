import { Link } from 'react-router-dom'
import logoFull from '../assets/images/logo-full-final.png'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-about">
            <img src={logoFull} alt="Aura Solutions" className="logo-full" style={{ marginBottom: 14 }} />
            <p>Impulsamos negocios con estrategias digitales, tecnología e inteligencia artificial para crecer de forma sostenible.</p>
            <div className="footer-socials">
              <a className="fsoc" href="https://wa.me/50688523243" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg className="icon" viewBox="0 0 24 24"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.93.55 3.73 1.5 5.26L2 22l4.97-1.6a9.8 9.8 0 0 0 5.07 1.4c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h5>Servicios</h5>
            <ul>
              <li><Link to="/servicios">Diseño web</Link></li>
              <li><Link to="/servicios">E-commerce</Link></li>
              <li><Link to="/servicios">SEO</Link></li>
              <li><Link to="/servicios">Estrategia digital</Link></li>
              <li><Link to="/servicios">Automatización con IA</Link></li>
            </ul>
          </div>
          <div>
            <h5>Enlaces</h5>
            <ul>
              <li><Link to="/casos-de-exito">Casos de éxito</Link></li>
              <li><Link to="/nosotros">Nosotros</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/faq">Preguntas frecuentes</Link></li>
              <li><Link to="/contacto">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <h5>Contacto</h5>
            <div className="footer-contact-item">
              <svg className="icon" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
              hola@aurasolutions.cr
            </div>
            <div className="footer-contact-item">
              <svg className="icon" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/></svg>
              +506 8852-3243
            </div>
            <div className="footer-contact-item">
              <svg className="icon" viewBox="0 0 24 24"><path d="M12 21s7-6.6 7-11.5A7 7 0 0 0 5 9.5C5 14.4 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.4"/></svg>
              Heredia, Costa Rica
            </div>
            <a className="footer-wa" href="https://wa.me/50688523243" target="_blank" rel="noopener noreferrer">
              <svg className="icon" viewBox="0 0 24 24"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.93.55 3.73 1.5 5.26L2 22l4.97-1.6a9.8 9.8 0 0 0 5.07 1.4c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2z"/></svg>
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
        <div className="footer-bottom">© 2026 Aura Solutions. Todos los derechos reservados.</div>
      </div>
    </footer>
  )
}
