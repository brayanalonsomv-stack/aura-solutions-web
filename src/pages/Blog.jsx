import { Link } from 'react-router-dom'
import { articles } from '../data'

export default function Blog() {
  return (
    <section className="blog" style={{ padding: '64px 0 96px' }}>
      <div className="wrap">
        <div className="section-head">
          <span className="tag">RECURSOS</span>
          <h2>Ideas para hacer crecer tu negocio digital</h2>
        </div>
        <div className="blog-grid">
          {Object.entries(articles).map(([id, a]) => (
            <Link className="blog-card" key={id} to={`/blog/${id}`} style={{ display: 'block' }}>
              <div className="blog-icon" dangerouslySetInnerHTML={{ __html: a.icon }}></div>
              <h4>{a.title}</h4>
              <p>{a.excerpt}</p>
              <span className="blog-readmore">Leer más →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
