import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Camera, Clapperboard, Menu, X, Instagram, Linkedin, Mail, Play, Sparkles } from 'lucide-react'

const work = [
  { title: 'The Wedding Edit', type: 'WEDDING FILM', year: '2026', image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85', size: 'wide' },
  { title: 'Golden Hour Stories', type: 'CINEMATIC', year: '2026', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85', size: 'tall' },
  { title: 'A Day in Frames', type: 'EVENT PHOTOGRAPHY', year: '2025', image: 'https://images.unsplash.com/photo-1507504031003-b417219a0guard?auto=format&fit=crop&w=1000&q=85', size: 'tall' },
  { title: 'Quiet Moments', type: 'PORTRAITS', year: '2025', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85', size: 'wide' },
  { title: 'The Celebration', type: 'EVENT FILM', year: '2025', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85', size: 'wide' },
  { title: 'Frames of Love', type: 'WEDDING PHOTOGRAPHY', year: '2024', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85', size: 'tall' },
  { title: 'Visual Rhythm', type: 'CREATIVE FILM', year: '2024', image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=85', size: 'tall' },
  { title: 'Between Moments', type: 'STORYTELLING', year: '2024', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85', size: 'wide' },
]
const skills = ['Event Photography', 'Wedding Photography', 'Cinematic Videography', 'Video Editing', 'Workflow Automation']
const products = work.map((item, i) => ({ ...item, id: i }))

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  useEffect(() => {
    const update = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const closeMenu = () => setMenuOpen(false)
  return <main>
    <nav className="nav">
      <a className="brand" href="#top" onClick={closeMenu}>KW<span>®</span></a>
      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <a href="#work" onClick={closeMenu}>Selected work</a><a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Expertise</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14}/></a>
      </div>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </nav>

    <section className="hero" id="top">
      <div className="hero-top"><span>INDEPENDENT CREATIVE / INDIA</span><span>AVAILABLE FOR SELECT PROJECTS ↗</span></div>
      <div className="hero-title-wrap">
        <p className="eyebrow"><span className="live-dot"/> VISUAL STORYTELLER & FILMMAKER</p>
        <h1>KAMLESH<br/><span>WAGH<span className="period">.</span></span></h1>
        <div className="hero-bottom">
          <p>Turning fleeting moments<br/>into <em>forever stories.</em></p>
          <a href="#work" className="round-link"><ArrowDown size={20}/><span>SCROLL TO EXPLORE</span></a>
        </div>
      </div>
      <div className="hero-image" style={{ transform: `translateY(${Math.min(scrollY * .12, 90)}px)` }}>
        <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2000&q=90" alt="Cinematic camera and photography setup"/>
        <div className="image-caption"><span>01 / THE ART OF SEEING</span><span>CAPTURING WHAT WORDS CAN'T</span></div>
      </div>
      <div className="hero-marquee"><div>PHOTOGRAPHY <b>✳</b> FILMMAKING <b>✳</b> STORYTELLING <b>✳</b> PHOTOGRAPHY <b>✳</b> FILMMAKING <b>✳</b></div></div>
    </section>

    <section className="intro section-pad" id="about">
      <div className="section-kicker"><span>01 — A LITTLE ABOUT ME</span><span>THE PERSON BEHIND THE LENS</span></div>
      <div className="intro-grid">
        <h2>I DON'T JUST<br/>CAPTURE <span>MOMENTS.</span><br/>I MAKE THEM<br/><em>MEAN SOMETHING.</em></h2>
        <div className="intro-copy"><p className="lead">I'm Kamlesh Wagh — a creative photographer, videographer and video editor with a passion for visual storytelling.</p><p>From the energy of live events to the intimate emotion of a wedding, I look for the details, the light and the honest moments that make every story unique.</p><a className="text-link" href="mailto:kamleshwagh8484@gmail.com">LET'S CREATE SOMETHING <ArrowUpRight size={16}/></a></div>
      </div>
    </section>

    <section className="work section-pad" id="work">
      <div className="section-kicker"><span>02 — SELECTED WORK</span><span>A FEW STORIES I'VE HELPED TELL</span></div>
      <div className="work-heading"><h2>THE<br/><span>FRAMEWORK.</span></h2><p>A collection of visual moments, crafted with intention.<br/>Every frame has a feeling. Every film has a story.</p></div>
      <div className="parallax-label"><Sparkles size={14}/> A MOVING WALL OF STORIES <span>SCROLL TO DISCOVER ↘</span></div>
      <div className="parallax-grid">
        {products.map((item, i) => <a className={`project-card card-${i % 4}`} href="mailto:kamleshwagh8484@gmail.com?subject=Portfolio%20project%20enquiry" key={item.id} style={{ transform: `translateY(${Math.sin((scrollY * .002) + i) * 13}px)` }}>
          <div className="project-image"><img src={item.image} alt={item.title} loading="lazy"/><span className="project-arrow"><ArrowUpRight/></span><span className="project-index">0{i + 1}</span></div>
          <div className="project-meta"><div><span>{item.type}</span><h3>{item.title}</h3></div><span>{item.year}</span></div>
        </a>)}
      </div>
      <p className="work-note">PROJECT VISUALS ARE CURATED PLACEHOLDERS — YOUR OWN PHOTOGRAPHS & FILMS CAN REPLACE THESE.</p>
    </section>

    <section className="services section-pad" id="services">
      <div className="section-kicker"><span>03 — WHAT I DO</span><span>FROM FIRST FRAME TO FINAL CUT</span></div>
      <div className="services-head"><h2>MY CREATIVE<br/><em>TOOLKIT.</em></h2><p>Good visuals are felt before they're understood. Here's how I bring ideas to life.</p></div>
      <div className="service-list">{[{n:'01',t:'Event Photography',d:'Real energy. Genuine reactions. The moments in between.'},{n:'02',t:'Wedding Photography',d:'Honest emotions and timeless frames from your day.'},{n:'03',t:'Cinematic Videography',d:'Moving images with atmosphere, rhythm and a story to tell.'},{n:'04',t:'Video Editing',d:'Thoughtful pacing, colour and sound — shaped into a film.'},{n:'05',t:'Workflow Automation',d:'Smarter creative workflows that give time back to the craft.'}].map(s=><div className="service-row" key={s.n}><span>{s.n}</span><h3>{s.t}</h3><p>{s.d}</p><ArrowUpRight className="service-icon"/></div>)}</div>
      <div className="skill-cloud">{skills.map(skill=><span key={skill}>{skill}</span>)}</div>
    </section>

    <section className="statement"><div className="statement-inner"><span>THE PHILOSOPHY</span><h2>MAKE IT<br/><em>FEEL.</em><br/>MAKE IT<br/>LAST<span>.</span></h2><p>Because the best stories don't just get watched.<br/>They stay with you.</p></div></section>

    <section className="contact section-pad" id="contact">
      <div className="section-kicker"><span>04 — HAVE A STORY?</span><span>LET'S MAKE IT UNFORGETTABLE</span></div>
      <p className="contact-pre">HAVE A PROJECT IN MIND?</p><h2>LET'S MAKE<br/>SOMETHING <em>MATTER.</em></h2>
      <a className="email-link" href="mailto:kamleshwagh8484@gmail.com">kamleshwagh8484@gmail.com <ArrowUpRight/></a>
      <div className="contact-bottom"><span>BASED IN INDIA · AVAILABLE WORLDWIDE</span><div><a href="https://www.linkedin.com/in/kamlesh-wagh-9b7491366" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN</a><a href="mailto:kamleshwagh8484@gmail.com"><Mail size={17}/> EMAIL</a></div></div>
    </section>
    <footer><a className="brand" href="#top">KW<span>®</span></a><span>© {new Date().getFullYear()} KAMLESH WAGH. MADE WITH INTENTION.</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>
}
export default App