import casaImg from '../assets/images/casa-inmobiliaria.jpg'
import ecommerceImg from '../assets/images/ecommerce-productos.jpg'
import clinicaImg from '../assets/images/clinica-dental.jpg'
import cafeteriaImg from '../assets/images/cafeteria.jpg'
import gimnasioImg from '../assets/images/gimnasio.jpg'
import ferreteriaImg from '../assets/images/ferreteria.jpg'
import salonImg from '../assets/images/salon-belleza.jpg'

const cases = [
  {
    className: 'ci-1',
    style: { backgroundImage: `url(${casaImg})`, backgroundSize: 'cover', backgroundPosition: 'center' },
    tag: 'Ejemplo · Inmobiliaria',
    title: <>Más visibilidad,<br />mejores leads.</>,
    desc: 'Rediseño de sitio web con estrategias de SEO y Ads orientadas a captar leads calificados.',
    stat: 'más leads calificados',
  },
  {
    className: 'ci-2',
    style: { backgroundImage: `url(${ecommerceImg})`, backgroundSize: 'cover', backgroundPosition: 'center' },
    tag: 'Ejemplo · Tienda online',
    title: <>Más ventas,<br />mejor experiencia.</>,
    desc: 'Tienda en línea con catálogo, pasarela de pago y campañas optimizadas para conversión.',
    stat: 'aumento en ventas',
  },
  {
    className: 'ci-3',
    style: { backgroundImage: `url(${clinicaImg})`, backgroundSize: 'cover', backgroundPosition: 'center' },
    tag: 'Ejemplo · Clínica dental',
    title: <>Más pacientes,<br />más confianza.</>,
    desc: 'Presencia digital y posicionamiento local pensados para generar más citas agendadas.',
    stat: 'más citas agendadas',
  },
  {
    className: 'ci-4',
    style: { backgroundImage: `url(${cafeteriaImg})`, backgroundSize: 'cover', backgroundPosition: 'center' },
    tag: 'Ejemplo · Restaurante',
    title: <>Más reservas,<br />mejor experiencia.</>,
    desc: 'Sitio web con menú digital, fotos del local y reservas integradas por WhatsApp.',
    stat: 'más reservas por semana',
  },
  {
    className: 'ci-5',
    style: { backgroundImage: `url(${gimnasioImg})`, backgroundSize: 'cover', backgroundPosition: 'center' },
    tag: 'Ejemplo · Gimnasio',
    title: <>Más miembros,<br />más constancia.</>,
    desc: 'Landing page con planes, clases y un bot de WhatsApp para inscripciones automáticas.',
    stat: 'más inscripciones',
  },
  {
    className: 'ci-6',
    style: { backgroundImage: `url(${ferreteriaImg})`, backgroundSize: 'cover', backgroundPosition: 'center' },
    tag: 'Ejemplo · Ferretería',
    title: <>Más pedidos,<br />menos llamadas.</>,
    desc: 'Catálogo digital con precios e inventario, más bot de WhatsApp para cotizar materiales.',
    stat: 'más pedidos por WhatsApp',
  },
  {
    className: 'ci-7',
    style: { backgroundImage: `url(${salonImg})`, backgroundSize: 'cover', backgroundPosition: 'center' },
    tag: 'Ejemplo · Salón de belleza',
    title: <>Más citas,<br />más clientas felices.</>,
    desc: 'Presencia en redes con galería de trabajos y agenda de citas integrada por WhatsApp.',
    stat: 'más citas agendadas',
  },
]

function CaseCard({ c }) {
  return (
    <div className="case-card">
      <div className={`case-img ${c.className}`} style={c.style}>
        {c.icon}
        <div className="case-tag">{c.tag.replace('Ejemplo · ', '')}</div>
        <div className="case-info" tabIndex={0}>
          <svg className="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></svg>
          <span className="case-info-tooltip">Ejemplo ilustrativo, no es un cliente real todavía.</span>
        </div>
        <div className="case-title">{c.title}</div>
      </div>
      <div className="case-body">
        <p>{c.desc}</p>
        <div className="case-stat"><strong>Objetivo</strong><span>{c.stat}</span></div>
      </div>
    </div>
  )
}

export default function CasosDeExito() {
  return (
    <section className="cases" style={{ padding: '64px 0 96px' }}>
      <div className="wrap">
        <div className="section-head">
          <span className="tag">CASOS DE ÉXITO</span>
          <h2>El tipo de resultado que buscamos para tu negocio</h2>
        </div>
      </div>

      <div className="case-carousel">
        <div className="case-track">
          {cases.map((c, i) => <CaseCard c={c} key={'a' + i} />)}
          {cases.map((c, i) => <CaseCard c={c} key={'b' + i} />)}
        </div>
      </div>
    </section>
  )
}
