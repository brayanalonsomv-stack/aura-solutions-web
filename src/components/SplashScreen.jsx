import { useState, useEffect } from 'react'
import logoFull from '../assets/images/logo-full-final.png'

export default function SplashScreen() {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 900)
    const hideTimer = setTimeout(() => setVisible(false), 1300)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div className={`splash ${fading ? 'fade-out' : ''}`}>
      <div className="splash-logo-full">
        <img src={logoFull} alt="Aura Solutions" />
      </div>
    </div>
  )
}
