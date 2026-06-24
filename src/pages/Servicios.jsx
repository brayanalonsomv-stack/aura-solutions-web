import { useState } from 'react'
import { services } from '../data'
import ServiceSheet from '../components/ServiceSheet'

const groups = ['Desarrollo', 'Posicionamiento', 'Marketing']
const groupLabels = {
  Desarrollo: { num: '01', title: 'Sitios, tiendas y automatización con IA', sb: 'sb-1' },
  Posicionamiento: { num: '02', title: 'Que te encuentren primero en Google', sb: 'sb-2' },
  Marketing: { num: '03', title: 'Visibilidad, alcance y marca', sb: 'sb-3' },
}

export default function Servicios() {
  const [active, setActive] = useState(null)

  const openService = (id) => setActive({ ...services[id], type: 'service' })

  return (
    <>
      <section style={{ padding: '64px 0 24px' }}>
        <div className="wrap">
          <div className="section-head">
            <span className="tag">SERVICIOS</span>
            <h2>Todo lo que tu empresa necesita</h2>
            <p>Tres áreas de trabajo, un solo equipo. Tocá cualquier servicio para ver el detalle.</p>
          </div>
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          {groups.map((group) => {
            const items = Object.entries(services).filter(([, s]) => s.group === group)
            const label = groupLabels[group]
            return (
              <div className="svc-group" key={group}>
                <div className={`svc-banner ${label.sb}`}>
                  <div className="svc-banner-text">
                    <div className="tag-sm">{label.num} — {group.toUpperCase()}</div>
                    <h3>{label.title}</h3>
                  </div>
                </div>
                <div className="svc-grid">
                  {items.map(([id, s]) => {
                    const preview = s.body.length > 70
                      ? s.body.slice(0, 70).split(' ').slice(0, -1).join(' ') + '…'
                      : s.body
                    return (
                      <button className="svc-card" key={id} onClick={() => openService(id)}>
                        <div className="svc-icon" dangerouslySetInnerHTML={{ __html: s.icon }}></div>
                        <h4>{id}. {s.title}</h4>
                        <p>{preview}</p>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <ServiceSheet data={active} onClose={() => setActive(null)} />
    </>
  )
}
