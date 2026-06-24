import { useState } from 'react'
import { faqs } from '../data'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="faq" style={{ padding: '64px 0 96px' }}>
      <div className="wrap">
        <div className="section-head center" style={{ margin: '0 auto 40px' }}>
          <span className="tag">PREGUNTAS FRECUENTES</span>
          <h2>Dudas comunes antes de empezar</h2>
        </div>
        <div className="faq-list">
          {faqs.map((item, i) => (
            <div className={`faq-item ${openIndex === i ? 'open' : ''}`} key={i}>
              <button className="faq-q" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                <span>{item.q}</span>
                <svg className="icon faq-chevron" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
              </button>
              <div className="faq-a">{item.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
