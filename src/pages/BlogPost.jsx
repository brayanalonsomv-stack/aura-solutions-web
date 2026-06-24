import { useParams, Link, Navigate } from 'react-router-dom'
import { articles } from '../data'

export default function BlogPost() {
  const { id } = useParams()
  const article = articles[id]

  if (!article) return <Navigate to="/blog" replace />

  return (
    <section style={{ padding: '64px 0 96px' }}>
      <div className="wrap" style={{ maxWidth: 720 }}>
        <Link to="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: 'var(--text-dim)', marginBottom: 32 }}>
          <svg className="icon" viewBox="0 0 24 24" style={{ width: 16, height: 16 }}><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Volver al blog
        </Link>
        <div className="sheet-icon" style={{ marginBottom: 20 }} dangerouslySetInnerHTML={{ __html: article.icon }}></div>
        <h1 style={{ fontSize: 28, fontWeight: 600, marginBottom: 24, lineHeight: 1.3 }}>{article.title}</h1>
        {article.paragraphs.map((p, i) => (
          <p key={i} style={{ fontSize: 15, color: 'var(--text-dim)', lineHeight: 1.75, marginBottom: 18 }}>{p}</p>
        ))}
        <a
          className="form-submit"
          style={{ display: 'inline-flex', marginTop: 16, textDecoration: 'none', width: 'auto', padding: '13px 24px' }}
          href={`https://wa.me/50688523243?text=${encodeURIComponent('Hola, leí su artículo sobre "' + article.title + '" y quiero saber más')}`}
          target="_blank" rel="noopener noreferrer"
        >
          Hablemos de tu proyecto →
        </a>
      </div>
    </section>
  )
}
