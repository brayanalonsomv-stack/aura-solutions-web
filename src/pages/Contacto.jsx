export default function Contacto() {
  const handleSubmit = (e) => {
    e.preventDefault()
    const name = e.target['cf-name'].value
    const email = e.target['cf-email'].value
    const service = e.target['cf-service'].value
    const message = e.target['cf-message'].value
    const subject = encodeURIComponent('Consulta de proyecto - ' + name)
    const body = encodeURIComponent(
      'Nombre: ' + name + '\n' +
      'Correo: ' + email + '\n' +
      'Servicio de interés: ' + service + '\n\n' +
      'Mensaje:\n' + message
    )
    window.location.href = `mailto:hola@aurasolutions.cr?subject=${subject}&body=${body}`
  }

  return (
    <>
      <section className="cta-final" style={{ padding: '64px 0 60px' }}>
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

      <section className="contact-form">
        <div className="wrap">
          <div className="section-head center" style={{ marginBottom: 28 }}>
            <span className="tag">O ESCRÍBENOS DIRECTO</span>
            <h2>Cuéntanos sobre tu proyecto</h2>
          </div>
          <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="cf-name">Nombre</label>
              <input type="text" id="cf-name" name="cf-name" required placeholder="Tu nombre" />
            </div>
            <div className="form-row">
              <label htmlFor="cf-email">Correo electrónico</label>
              <input type="email" id="cf-email" name="cf-email" required placeholder="tu@correo.com" />
            </div>
            <div className="form-row">
              <label htmlFor="cf-service">¿Qué servicio te interesa?</label>
              <select id="cf-service" name="cf-service">
                <option>Diseño web o app</option>
                <option>E-commerce</option>
                <option>Automatización con IA / WhatsApp</option>
                <option>SEO o posicionamiento</option>
                <option>Marketing y redes sociales</option>
                <option>Otro / no estoy seguro</option>
              </select>
            </div>
            <div className="form-row">
              <label htmlFor="cf-message">Mensaje</label>
              <textarea id="cf-message" name="cf-message" required placeholder="Contanos brevemente qué necesitás..."></textarea>
            </div>
            <button type="submit" className="form-submit">
              <svg className="icon" viewBox="0 0 24 24" style={{ width: 16, height: 16 }}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
              Enviar mensaje
            </button>
            <p className="form-note">Se abrirá tu app de correo para enviar el mensaje a hola@aurasolutions.cr</p>
          </form>
        </div>
      </section>
    </>
  )
}
