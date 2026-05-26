import { useRef, useEffect } from 'react'
import './CardParticles.css'

function CardParticles({ color, isHovered }) {
  const containerRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    if (!isHovered) {
      // Temizle
      while (container.firstChild) {
        container.removeChild(container.firstChild)
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }

    // Interval başlat
    intervalRef.current = setInterval(() => {
      const particle = document.createElement('div')
      particle.className = 'card-particle'
      
      const size = 2 + Math.random() * 4
      const duration = 1 + Math.random() * 2
      
      particle.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        animation: particle-float ${duration}s ease-out forwards;
        filter: blur(1px) brightness(2);
        box-shadow: 0 0 10px ${color};
        pointer-events: none;
      `
      
      container.appendChild(particle)
      
      // Otomatik temizle
      setTimeout(() => {
        if (particle.parentNode) {
          particle.remove()
        }
      }, duration * 1000)
    }, 100)

    // Cleanup
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      while (container.firstChild) {
        container.removeChild(container.firstChild)
      }
    }
  }, [isHovered, color])

  return <div ref={containerRef} className="card-particles" />
}

export default CardParticles