import { useEffect, useState, useRef } from 'react'
import './MouseTrail.css'

function MouseTrail() {
  const [trails, setTrails] = useState([])
  const trailId = useRef(0)
  const lastPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      const dist = Math.hypot(e.clientX - lastPos.current.x, e.clientY - lastPos.current.y)
      if (dist < 15) return

      lastPos.current = { x: e.clientX, y: e.clientY }
      const id = trailId.current++
      
      setTrails(prev => [...prev.slice(-20), { id, x: e.clientX, y: e.clientY }])

      setTimeout(() => {
        setTrails(prev => prev.filter(t => t.id !== id))
      }, 800)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="mouse-trail-container">
      {trails.map((trail, i) => (
        <div
          key={trail.id}
          className="trail-dot"
          style={{
            left: trail.x,
            top: trail.y,
            opacity: (i + 1) / trails.length,
            transform: `scale(${(i + 1) / trails.length})`,
            background: `hsl(${200 + i * 10}, 100%, 60%)`,
            boxShadow: `0 0 ${10 + i * 2}px hsl(${200 + i * 10}, 100%, 60%)`
          }}
        />
      ))}
    </div>
  )
}

export default MouseTrail