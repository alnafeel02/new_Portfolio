import { useRef } from 'react';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const container = useRef(null);

  const jobs = [
    {
      role: 'MERN Stack Developer',
      company: 'Least Action Company',
      location: 'Vellore, India',
      period: 'Feb 2025 – Apr 2026',
      description:
        'Built and maintained MERN stack web applications with React frontends, Node.js/Express REST APIs and MongoDB databases, including JWT-based authentication and role-based access control.'
    },
    {
      role: 'Web Developer',
      company: 'IT Expert',
      location: 'Chennai, India',
      period: 'Jul 2023 – Aug 2024',
      description:
        'Developed responsive websites and web interfaces using HTML, CSS, JavaScript and React, working with REST APIs and version control (Git).'
    }
  ];

  useGSAP(() => {
    gsap.fromTo('.experience-header, .experience-card, .education-card',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container.current,
          start: 'top 90%',
          toggleActions: 'play none none none'
        },
        onComplete: () => {
          gsap.set('.experience-header, .experience-card, .education-card', { clearProps: 'opacity,transform' });
        }
      }
    );
  }, { scope: container });

  return (
    <section id="experience" className="section" ref={container}>
      <div className="container">
        <div className="section-header experience-header">
          <span className="section-badge">
            <Briefcase size={14} /> Experience
          </span>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience & Education</span>
          </h2>
          <p className="section-subtitle">
            2+ years of full-stack development experience, now based in Dubai, UAE.
          </p>
        </div>

        <div className="experience-list">
          {jobs.map((job) => (
            <div key={job.company} className="glass-card experience-card">
              <div className="experience-card-top">
                <div>
                  <h3 className="experience-role">{job.role}</h3>
                  <p className="experience-company">{job.company}</p>
                </div>
                <div className="experience-meta">
                  <span className="experience-meta-item">
                    <Calendar size={14} /> {job.period}
                  </span>
                  <span className="experience-meta-item">
                    <MapPin size={14} /> {job.location}
                  </span>
                </div>
              </div>
              <p className="experience-desc">{job.description}</p>
            </div>
          ))}

          <div className="glass-card education-card">
            <div className="experience-card-top">
              <div>
                <h3 className="experience-role">
                  <GraduationCap size={20} className="education-icon" /> Master of Computer Applications (MCA)
                </h3>
                <p className="experience-company">Measi Institute of Information Technology</p>
              </div>
              <div className="experience-meta">
                <span className="experience-meta-item">
                  <Calendar size={14} /> 2021 – 2023
                </span>
                <span className="experience-meta-item">
                  <MapPin size={14} /> Chennai, India
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
