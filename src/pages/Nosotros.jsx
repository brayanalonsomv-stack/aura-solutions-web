export default function Nosotros() {
  return (
    <section className="about" style={{ padding: '64px 0 96px' }}>
      <div className="wrap">
        <div className="text-col">
          <span className="tag" style={{ display: 'block', marginBottom: 10 }}>NOSOTROS</span>
          <h2 style={{ fontSize: 26, fontWeight: 600, marginBottom: 16 }}>Quiénes somos</h2>
          <p style={{ color: 'var(--text-dim)', fontSize: 14.5, lineHeight: 1.7, marginBottom: 14 }}>
            En Aura Solutions creemos que las PYMEs de Costa Rica y América Latina merecen las mismas herramientas digitales que las grandes empresas, sin la complejidad ni los costos de una agencia tradicional.
          </p>
          <p style={{ color: 'var(--text-dim)', fontSize: 14.5, lineHeight: 1.7, marginBottom: 24 }}>
            Trabajamos directamente en cada proyecto: diseño, desarrollo y estrategia, usando un stack moderno (React, Firebase, IA aplicada) para construir soluciones reales, no plantillas genéricas. Nuestro compromiso es simple: entender tu negocio antes de proponer una solución.
          </p>
          <div className="about-stats">
            <div className="about-stat"><strong>1:1</strong><span>atención directa, sin intermediarios</span></div>
            <div className="about-stat"><strong>100%</strong><span>proyectos a la medida</span></div>
          </div>
        </div>

        <div className="mv-grid">
          <div className="mv-card">
            <div className="mv-icon"><svg className="icon" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div>
            <h4>Misión</h4>
            <p>Ayudar a las PYMEs de Costa Rica y América Latina a crecer mediante soluciones digitales accesibles, construidas con tecnología moderna e inteligencia artificial aplicada de forma real, no decorativa. Creemos que un negocio pequeño no debería tener que elegir entre calidad y presupuesto: por eso diseñamos cada proyecto a la medida, sin paquetes genéricos ni cobros ocultos, y acompañamos a nuestros clientes mucho más allá de la entrega inicial.</p>
          </div>
          <div className="mv-card">
            <div className="mv-icon"><svg className="icon" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg></div>
            <h4>Visión</h4>
            <p>Ser el equipo de referencia en Costa Rica y Latinoamérica para negocios que buscan dar el salto digital con un socio cercano, técnico y comprometido con resultados medibles. Queremos que cada vez más PYMEs de la región vean la tecnología y la inteligencia artificial no como un lujo reservado para grandes empresas, sino como una herramienta cotidiana que las ayuda a competir, crecer y construir relaciones más fuertes con sus clientes.</p>
          </div>
        </div>

        <div className="why-divider">
          <span className="tag" style={{ display: 'block', marginBottom: 6 }}>¿POR QUÉ ELEGIRNOS?</span>
        </div>
        <div className="why-grid">
          <div className="why-item"><div className="why-icon"><svg className="icon" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg></div><div><h4>Estrategias a medida</h4><p>Cada negocio es único, diseñamos para ti.</p></div></div>
          <div className="why-item"><div className="why-icon"><svg className="icon" viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg></div><div><h4>Tecnología actual</h4><p>Usamos herramientas modernas y eficientes.</p></div></div>
          <div className="why-item"><div className="why-icon"><svg className="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h0a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v0a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg></div><div><h4>Enfoque en resultados</h4><p>Medimos, analizamos y optimizamos constantemente.</p></div></div>
          <div className="why-item"><div className="why-icon"><svg className="icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div><div><h4>Transparencia</h4><p>Comunicación clara y reportes periódicos.</p></div></div>
          <div className="why-item"><div className="why-icon"><svg className="icon" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div><div><h4>Acompañamiento</h4><p>Te guiamos en cada etapa de tu crecimiento.</p></div></div>
          <div className="why-item"><div className="why-icon"><svg className="icon" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg></div><div><h4>Relación cercana</h4><p>Más que proveedores, somos tu aliado.</p></div></div>
        </div>

        <div className="process" style={{ padding: '64px 0 0', background: 'none', border: 'none' }}>
          <div className="process-inner" style={{ padding: '64px 0 0' }}>
            <div className="section-head center" style={{ margin: '0 auto 48px' }}>
              <span className="tag">CÓMO TRABAJAMOS</span>
              <h2>De la idea al producto en cinco pasos</h2>
            </div>
            <div className="process-grid">
              <div className="pstep"><div className="pnum">1</div><h4>Diagnóstico</h4><p>Analizamos tu negocio y detectamos oportunidades.</p></div>
              <div className="pstep"><div className="pnum">2</div><h4>Estrategia</h4><p>Diseñamos un plan personalizado alineado a tus metas.</p></div>
              <div className="pstep"><div className="pnum">3</div><h4>Implementación</h4><p>Ejecutamos las acciones con enfoque en resultados medibles.</p></div>
              <div className="pstep"><div className="pnum">4</div><h4>Optimización</h4><p>Monitoreamos, ajustamos y mejoramos de forma continua.</p></div>
              <div className="pstep"><div className="pnum">5</div><h4>Crecimiento</h4><p>Escalamos lo que funciona y maximizamos tu crecimiento.</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
