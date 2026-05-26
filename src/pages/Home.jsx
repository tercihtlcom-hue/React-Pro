import { useState, useCallback, useEffect } from "react"
import { motion } from "framer-motion"
import UserCard from "../components/UserCard"
import MouseTrail from "../components/MouseTrail"
import { teamMembers } from "../data/teamData"
import "../App.css"

function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  // NEBULA
  const [nebulas] = useState(() =>
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${250 + Math.random() * 350}px`,
      color: [
        "rgba(0, 242, 254, 0.12)",
        "rgba(139, 92, 246, 0.1)",
        "rgba(255, 0, 255, 0.08)",
        "rgba(57, 255, 20, 0.06)",
        "rgba(245, 158, 11, 0.08)",
        "rgba(244, 63, 94, 0.08)"
      ][i],
      duration: `${25 + Math.random() * 20}s`,
      delay: `${Math.random() * 8}s`
    }))
  )

  // YILDIZLAR
  const [stars] = useState(() =>
    Array.from({ length: 150 }, (_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${1 + Math.random() * 3}px`,
      delay: `${Math.random() * 5}s`,
      duration: `${2 + Math.random() * 3}s`
    }))
  )

  // METEORLAR
  const [shootingStars] = useState(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      top: `${Math.random() * 60}%`,
      left: `${Math.random() * 60}%`,
      delay: `${i * 3 + Math.random() * 5}s`,
      duration: `${1 + Math.random()}s`
    }))
  )

  const handleMouseMove = useCallback((e) => {
    setMousePosition({ x: e.clientX, y: e.clientY })
  }, [])

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [handleMouseMove])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 100, rotateX: 45 },
    visible: {
      opacity: 1, y: 0, rotateX: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <div className="app-container">
      <MouseTrail />

      {/* NEBULA */}
      <div className="nebula-layer">
        {nebulas.map((n) => (
          <div
            key={n.id}
            className="nebula"
            style={{
              top: n.top,
              left: n.left,
              width: n.size,
              height: n.size,
              background: n.color,
              animationDuration: n.duration,
              animationDelay: n.delay
            }}
          />
        ))}
      </div>

      {/* AMPÜL SPOTLIGHT */}
      <div
        className="mouse-spotlight"
        style={{ left: mousePosition.x - 200, top: mousePosition.y - 200 }}
      />
      <div
        className="mouse-spotlight-outer"
        style={{ left: mousePosition.x - 400, top: mousePosition.y - 400 }}
      />

      {/* YILDIZLAR */}
      <div className="stars-container">
        {stars.map((s) => (
          <div
            key={s.id}
            className="star"
            style={{
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
              animationDuration: s.duration
            }}
          />
        ))}
      </div>

      {/* METEORLAR */}
      <div className="shooting-stars-container">
        {shootingStars.map((ss) => (
          <div
            key={ss.id}
            className="shooting-star"
            style={{
              top: ss.top,
              left: ss.left,
              animationDelay: ss.delay,
              animationDuration: ss.duration
            }}
          />
        ))}
      </div>

      <div className="content-wrapper">
        <motion.h1
          className="main-title"
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="gradient-text">CODETECH_KUMBAT</span>
          <span className="subtitle">ile Ekibimiz</span>
        </motion.h1>

        <motion.div
          className="card-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {teamMembers.map((member, index) => (
            <motion.div key={member.id} variants={cardVariants}>
              <UserCard {...member} delay={index * 0.08} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Home