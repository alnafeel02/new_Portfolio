import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Code2, CheckCircle2, Terminal, Sparkles, Download } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Hero.css';
import profileImg from '../assets/nafee.jpeg';
import resume from '../assets/AlNafeel_FullStackDeveloper.pdf';

const ROTATING_WORDS = ['React frontends', 'Node.js REST APIs', 'MongoDB applications', 'Next.js websites', 'TypeScript interfaces'];

export default function Hero() {
  const container = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setWordIndex((i) => (i + 1) % ROTATING_WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  useGSAP(() => {
    // Short, near-simultaneous entrance so hero content is never hidden
    // waiting for its turn in a long timeline.
    gsap.from(
      '.hero-badge, .hero-title, .hero-description, .hero-actions, .hero-tech-highlights, .hero-image-card, .floating-stat',
      {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'opacity,transform'
      }
    );
  }, { scope: container });

  return (
    <section id="hero" className="hero-section" ref={container}>
      {/* Background Ambient Glows */}
      <div className="bg-ambient-orb hero-orb-1" />
      <div className="bg-ambient-orb hero-orb-2" />

      <div className="container">
        <div className="hero-grid">
          {/* Content */}
          <div className="hero-content">
            <div className="hero-badge">
              <span className="pulse-dot" />
              <span>Based in Dubai, UAE · Immediate Joiner</span>
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Al Nafeel</span>
              <br />
              <span className="gradient-text-alt">MERN / Full Stack Developer</span>
            </h1>

            <p className="hero-description">
              Full Stack Developer with 2+ years of experience building responsive web applications with React, TypeScript, Next.js, Node.js, Express and MongoDB. Currently based in Dubai, UAE and available to join immediately.
            </p>

            <p className="hero-rotating" aria-hidden="true">
              I build <span key={wordIndex} className="rotating-word">{ROTATING_WORDS[wordIndex]}</span>
              <span className="rotating-cursor" />
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View My Projects <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn btn-outline">
                <Terminal size={18} /> Contact Me
              </a>
              <a href={resume} download="AL_NAFEEL_FULLSTACKDEVELOPER.pdf" className="btn btn-outline">
                <Download size={18} /> Download Resume
              </a>
            </div>

            <div className="hero-tech-highlights">
              <span className="tech-chip"><Sparkles size={14} /> React</span>
              <span className="tech-chip"><Sparkles size={14} /> TypeScript</span>
              <span className="tech-chip"><Sparkles size={14} /> Next.js</span>
              <span className="tech-chip"><Sparkles size={14} /> Node.js</span>
              <span className="tech-chip"><Sparkles size={14} /> MongoDB</span>
            </div>
          </div>

          {/* Profile Visual Card */}
          <div className="hero-visual">
            <div className="hero-image-card">
              <div className="card-glow-ring" />
              <img src={profileImg} alt="Al Nafeel" className="hero-profile-img" />

              {/* Floating Stat Badges */}
              <div className="floating-stat stat-top">
                <div className="stat-icon-wrapper blue">
                  <Code2 size={16} />
                </div>
                <div>
                  <div className="stat-title">Full Stack Developer</div>
                  <div className="stat-sub">React & Node.js</div>
                </div>
              </div>

              <div className="floating-stat stat-bottom">
                <div className="stat-icon-wrapper purple">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <div className="stat-title">5+ Live Apps</div>
                  <div className="stat-sub">Vercel & Render</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

