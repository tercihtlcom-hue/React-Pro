import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef, useCallback } from "react";
import { teamMembers } from "../data/teamData";
import "./MemberDetail.css";

function MemberDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const member = teamMembers.find((m) => m.id === Number(id));
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    if (!member) navigate("/");
  }, [member, navigate]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseMove = useCallback((e) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  }, []);

  if (!member) return null;

  const parallaxOffset = scrollY * 0.4;

  return (
    <div className="detail-container" onMouseMove={handleMouseMove}>
      {/* Mouse Spotlight */}
      <div
        className="detail-spotlight"
        style={{ left: mousePosition.x - 400, top: mousePosition.y - 400 }}
      />

      {/* Back Button */}
      <button className="back-button" onClick={() => navigate("/")}>
        <span>←</span> Geri Dön
      </button>

      {/* HERO SECTION */}
      <section className="hero-section" ref={heroRef}>
        <div className="hero-glow" style={{ background: member.color }} />
        <div className="hero-content">
          <div
            className="hero-image-wrapper"
            style={{ transform: `translateY(${parallaxOffset * 0.2}px)` }}
          >
            <div className="hero-ring" style={{ borderColor: member.color }} />
            <img src={member.resim} alt={member.isim} className="hero-image" />
            <div className="hero-image-glow" style={{ background: member.color }} />
          </div>
          <div className="hero-text">
            <h1 className="hero-name" style={{ backgroundImage: `linear-gradient(135deg, ${member.color}, ${member.color2})` }}>
              {member.isim}
            </h1>
            <p className="hero-role" style={{ color: member.color }}>{member.unvan}</p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">{member.stats.followers}</span>
                <span className="stat-label">Takipçi</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{member.stats.experience}+</span>
                <span className="stat-label">Yıl Deneyim</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{member.stats.projects}</span>
                <span className="stat-label">Proje</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{member.stats.rating}</span>
                <span className="stat-label">Puan</span>
              </div>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-line" />
          <span>Keşfet</span>
        </div>
      </section>

      {/* BIO SECTION */}
      <section className="bio-section">
        <div className="glass-card bio-card">
          <h2 className="section-title" style={{ color: member.color }}>Hakkında</h2>
          <p className="bio-text">{member.bio}</p>
        </div>
        <div className="glass-card image-card">
          <img src={member.resim} alt={member.isim} className="bio-image" />
          <div className="bio-image-overlay" style={{ background: `linear-gradient(135deg, ${member.color}33, ${member.color2}33)` }} />
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills-section">
        <h2 className="section-title center" style={{ color: member.color }}>Yetenekler</h2>
        <div className="skills-grid">
          {member.skills.map((skill, i) => (
            <div key={i} className="skill-item" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percent" style={{ color: skill.color }}>{skill.level}%</span>
              </div>
              <div className="skill-bar-bg">
                <div
                  className="skill-bar-fill"
                  style={{
                    width: `${skill.level}%`,
                    background: `linear-gradient(90deg, ${skill.color}, ${member.color2})`,
                    boxShadow: `0 0 20px ${skill.color}`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY SECTION - BENTO GRID */}
      <section className="gallery-section">
        <h2 className="section-title center" style={{ color: member.color }}>Portfolyo</h2>
        <div className="bento-grid">
          {member.gallery.map((img, i) => (
            <div
              key={i}
              className={`bento-item bento-${i === 0 ? "large" : i === 3 ? "wide" : "normal"}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <img src={img} alt={`Proje ${i + 1}`} />
              <div className="bento-overlay" style={{ background: `linear-gradient(to top, ${member.color}88, transparent)` }}>
                <span>Proje {i + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE SECTION */}
      <section className="timeline-section">
        <h2 className="section-title center" style={{ color: member.color }}>Kariyer Yolu</h2>
        <div className="timeline">
          {member.timeline.map((item, i) => (
            <div key={i} className="timeline-item" style={{ animationDelay: `${i * 0.2}s` }}>
              <div className="timeline-dot" style={{ background: member.color, boxShadow: `0 0 20px ${member.color}` }} />
              <div className="timeline-content glass-card">
                <span className="timeline-year" style={{ color: member.color }}>{item.year}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL SECTION */}
      <section className="social-section">
        <div className="glass-card social-card">
          <h2 className="section-title center" style={{ color: member.color }}>Bağlantılar</h2>
          <div className="social-links">
            <a href={member.socials.github} className="social-link" style={{ "--social-color": "#39ff14" }}>
              <span>GitHub</span>
            </a>
            <a href={member.socials.linkedin} className="social-link" style={{ "--social-color": "#00f2fe" }}>
              <span>LinkedIn</span>
            </a>
            <a href={member.socials.twitter} className="social-link" style={{ "--social-color": "#ff00ff" }}>
              <span>Twitter</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="detail-footer">
        <p>CODETECH_KUMBAT © 2024</p>
      </footer>
    </div>
  );
}

export default MemberDetail;