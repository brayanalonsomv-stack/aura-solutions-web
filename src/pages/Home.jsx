import { Link } from 'react-router-dom'
import heroImg from '../assets/images/hero-dashboard.jpg'
import logoFull from '../assets/images/logo-full-final.png'

export default function Home() {
  return (
    <>
      <section className="hero" id="inicio">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">AGENCIA DIGITAL</div>
            <h1>Impulsamos tu negocio con estrategias digitales que <span>generan resultados.</span></h1>
            <p className="hero-sub">Diseño web, marketing digital, automatizaciones e inteligencia artificial para ayudarte a crecer de forma sostenible.</p>
            <div className="cta-row">
              <a className="btn-primary" href="https://wa.me/50688523243?text=Hola%2C%20quiero%20cotizar%20un%20proyecto" target="_blank" rel="noopener noreferrer">
                Cuéntanos tu proyecto →
              </a>
              <Link className="btn-secondary" to="/servicios">Ver servicios</Link>
            </div>
            <div className="hero-trust">
              <div className="ht-item"><svg className="icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 9h6v6H9z"/></svg><div className="t">Proyectos a medida</div></div>
              <div className="ht-item"><svg className="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M3 12h3M18 12h3M12 3v3M12 18v3"/></svg><div className="t">Enfoque en resultados reales</div></div>
              <div className="ht-item"><svg className="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg><div className="t">Acompañamiento cercano</div></div>
              <div className="ht-item"><svg className="icon" viewBox="0 0 24 24"><path d="M4 17l5-5 4 4 7-7"/></svg><div className="t">Estrategias escalables</div></div>
            </div>
          </div>

          <div className="hv-stage">
            <img src={heroImg} alt="Dashboard de marketing digital con resultados, conectado a WordPress, Google, Meta, Shopify e IA" style={{ width: '100%', maxWidth: 520, height: 'auto', display: 'block', margin: '0 auto' }} />
          </div>
        </div>
      </section>

      <div className="stack-strip">
        <div className="wrap">
          <div className="stack-item"><div className="sw"></div>WordPress</div>
          <div className="stack-item"><div className="sw"></div>React</div>
          <div className="stack-item"><div className="sw"></div>Firebase</div>
          <div className="stack-item"><div className="sw"></div>WhatsApp API</div>
          <div className="stack-item"><div className="sw"></div>Google Ads</div>
          <div className="stack-item"><div className="sw"></div>Meta Ads</div>
        </div>
      </div>

      <section className="statement">
        <div className="wrap">
          <div className="statement-logo">
            <img src={logoFull} alt="Aura Solutions" style={{ height: 56, width: 'auto' }} />
          </div>
          <p>Somos una agencia digital de Costa Rica que trabaja con negocios en toda América Latina, donde la tecnología y la inteligencia artificial se encuentran para darle sentido a tu negocio. Cada proyecto es una oportunidad para conectar marcas con personas y construir soluciones reales, no plantillas genéricas.</p>
        </div>
      </section>

      <section style={{ padding: '96px 0' }}>
        <div className="wrap">
          <div className="section-head center" style={{ margin: '0 auto 48px' }}>
            <span className="tag">CÓMO TE AYUDAMOS</span>
            <h2>Tres áreas de trabajo, un solo equipo</h2>
          </div>
          <div className="svc-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <Link to="/servicios" className="svc-card" style={{ display: 'block' }}>
              <div className="svc-icon"><svg className="icon" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div>
              <h4>Desarrollo</h4>
              <p>Sitios web, e-commerce y agentes de IA construidos a la medida.</p>
            </Link>
            <Link to="/servicios" className="svc-card" style={{ display: 'block' }}>
              <div className="svc-icon"><svg className="icon" viewBox="0 0 24 24"><path d="M4 19V11M11 19V5M18 19v-7"/></svg></div>
              <h4>Posicionamiento</h4>
              <p>SEO y SEO local para que te encuentren primero en Google.</p>
            </Link>
            <Link to="/servicios" className="svc-card" style={{ display: 'block' }}>
              <div className="svc-icon"><svg className="icon" viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"/></svg></div>
              <h4>Marketing</h4>
              <p>Redes sociales, Ads y branding pensados para vender más.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-final" style={{ padding: '0 0 96px' }}>
        <div className="wrap">
          <div className="cta-box">
            <div>
              <h2>¿Tienes una idea en mente?</h2>
              <p>Cuéntanos tu proyecto y trabajemos juntos para convertirlo en una solución digital que destaque, crezca y genere resultados.</p>
            </div>
            <a className="btn-dark" href="https://wa.me/50688523243?text=Hola%2C%20quiero%20cotizar%20un%20proyecto" target="_blank" rel="noopener noreferrer">
              Hablemos de tu proyecto →
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
