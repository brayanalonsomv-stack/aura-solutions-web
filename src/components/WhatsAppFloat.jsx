export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href="https://wa.me/50688523243?text=Hola%2C%20quiero%20cotizar%20un%20proyecto"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      style={{ position: 'fixed' }}
    >
      <svg className="icon" viewBox="0 0 24 24">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.93.55 3.73 1.5 5.26L2 22l4.97-1.6a9.8 9.8 0 0 0 5.07 1.4c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2z"/>
      </svg>
      <span className="wa-badge">1</span>
    </a>
  )
}
