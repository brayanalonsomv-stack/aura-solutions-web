import { useEffect } from 'react'

const checkIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>'

export default function ServiceSheet({ data, onClose }) {
  useEffect(() => {
    if (data) {
      document.body.classList.add('sheet-locked')
    } else {
      document.body.classList.remove('sheet-locked')
    }
    return () => document.body.classList.remove('sheet-locked')
  }, [data])

  const isOpen = !!data
  const isArticle = data?.type === 'article'

  return (
    <>
      <div className={`sheet-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
      <div className={`sheet ${isOpen ? 'open' : ''}`} role="dialog" aria-modal="true">
        <button className="sheet-close" onClick={onClose} aria-label="Cerrar">
          <svg className="icon" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
        <div className="sheet-handle"></div>
        {data && (
          <>
            <div className="sheet-icon" dangerouslySetInnerHTML={{ __html: data.icon }}></div>
            <h3>{data.title}</h3>
            {isArticle ? (
              <>
                <p className="sheet-body">{data.paragraphs[0]}</p>
                <div className="sheet-list">
                  {data.paragraphs.slice(1).map((p, i) => (
                    <p key={i} style={{ fontSize: '13.5px', color: 'var(--text-dim)', lineHeight: 1.65 }}>{p}</p>
                  ))}
                </div>
                <a
                  className="sheet-cta"
                  href={`https://wa.me/50688523243?text=${encodeURIComponent('Hola, leí su artículo sobre "' + data.title + '" y quiero saber más')}`}
                  target="_blank" rel="noopener noreferrer"
                >
                  Hablemos de tu proyecto →
                </a>
              </>
            ) : (
              <>
                <p className="sheet-body">{data.body}</p>
                <div className="sheet-list">
                  {data.items.map((item, i) => (
                    <div className="sheet-list-item" key={i}>
                      <span dangerouslySetInnerHTML={{ __html: checkIcon }}></span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <a
                  className="sheet-cta"
                  href={`https://wa.me/50688523243?text=${encodeURIComponent('Hola, quiero más información sobre ' + data.title)}`}
                  target="_blank" rel="noopener noreferrer"
                >
                  Cotizar este servicio →
                </a>
              </>
            )}
          </>
        )}
      </div>
    </>
  )
}
