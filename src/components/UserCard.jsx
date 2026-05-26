import { useState, useRef } from "react"
import { useNavigate } from "react-router-dom"
import CardParticles from "./CardParticles"
import "./UserCard.css"

function UserCard({ id, isim, unvan, takipci, resim, color, color2, delay }) {
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0 })
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef(null)
  const navigate = useNavigate()

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * -20
    const rotateY = ((x - centerX) / centerX) * 20

    setTransform({ rotateX, rotateY })
    setGlowPosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100
    })
  }

  const handleMouseLeave = () => {
    setTransform({ rotateX: 0, rotateY: 0 })
    setIsHovered(false)
  }

  const handleClick = () => {
    navigate(`/member/${id}`)
  }

  return (
    <div className="card-wrapper" style={{ animationDelay: `${delay}s` }}>
      <div
        ref={cardRef}
        className={`user-card ${isHovered ? "hovered" : ""}`}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={{
          transform: `perspective(1000px) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`,
          "--glow-x": `${glowPosition.x}%`,
          "--glow-y": `${glowPosition.y}%`,
          "--accent-color": color,
          "--accent-color-2": color2
        }}
      >
        <CardParticles color={color} isHovered={isHovered} />
        
        <div className="card-border-glow" />
        <div className="card-halo" />
        <div className="card-glow" />
        <div className="card-border" />
        <div className="card-shine" />
        <div className="scanlines" />

        <div className="card-content">
          <div className="image-wrapper">
            <div className="image-ring-outer" />
            <div className="image-ring-inner" />
            <img src={resim} alt={isim} className="profile-image" loading="lazy" />
            <div className="image-shine" />
          </div>

          <div className="info-section">
            <h3 className="member-name">{isim}</h3>
            <p className="member-role">{unvan}</p>
            <div className="divider" />
            <div className="follower-section">
              <span className="follower-count">{takipci}</span>
              <span className="follower-label">Takipçi</span>
              <div className="follower-bar">
                <div className="follower-progress" style={{ width: `${(parseFloat(takipci) / 20) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserCard