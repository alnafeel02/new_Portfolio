import { useRef } from 'react';
import { Github, ExternalLink, Sparkles, FolderGit2 } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';
import yogaImg from '../assets/image1.png';
import authImg from '../assets/image2.png';
import ecommImg from '../assets/image3.png';
import proImg from '../assets/image4.png';
import financeImg from '../assets/image5.png';
import aiResumeImg from '../assets/ai-resume-analyzer.png';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const container = useRef(null);

  const projects = [
    {
      title: 'AI Resume Analyzer',
      description: 'Upload a resume PDF and paste a job description to get an AI match score, matched and missing skills, ATS checks and improvement suggestions. Built with React, Node.js, Express, Multer and the Google Gemini API, deployed on Render.',
      image: aiResumeImg,
      tags: ['React', 'Node.js', 'Express', 'Gemini AI', 'Render'],
      github: 'https://github.com/alnafeel02/ai-resume-analyzer',
      live: 'https://ai-resume-analyzer-4x9g.onrender.com/'
    },
    {
      title: 'Finance Management Portal',
      description: 'A web portal where users submit loan requests and track approval status, with an admin view for reviewing applications and approval metrics. Built with React and Node.js, deployed on Vercel.',
      image: financeImg,
      tags: ['React', 'Node.js', 'REST API', 'Vercel'],
      github: 'https://github.com/alnafeel02/finance_project',
      live: 'https://finance-project-green.vercel.app/'
    },
    {
      title: 'Yoga & Mindfulness Platform',
      description: 'A course platform for yoga and mindfulness with video classes, progress tracking and personalised recommendations. Built with React, Tailwind CSS and GSAP animations.',
      image: yogaImg,
      tags: ['React', 'Tailwind CSS', 'GSAP', 'Vercel'],
      github: 'https://github.com/alnafeel02/Yoga_Course_Project',
      live: 'https://yoga-course-project.vercel.app/'
    },
    {
      title: 'Modern E-Commerce Store',
      description: 'An e-commerce store with product filtering, cart drawer and checkout flow, connected to a REST API. Built with React and state management.',
      image: ecommImg,
      tags: ['React', 'State Management', 'REST API', 'Vercel'],
      github: 'https://github.com/alnafeel02/e-commerce-nafy',
      live: 'https://e-commerce-nafy.vercel.app/'
    },
    {
      title: 'Profile Management Dashboard',
      description: 'A full-stack CRUD dashboard for managing user profiles with image uploads, search and filtering. Built with React, Node.js, Express and MongoDB.',
      image: proImg,
      tags: ['React', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/alnafeel02/Profile_Management_Project',
      live: 'https://profile-management-project-seven.vercel.app/'
    },
    {
      title: 'JWT Auth & Security Suite',
      description: 'A secure authentication system with JWT tokens, password encryption and role-based access control. Built with Node.js, Express and MongoDB, deployed on Render.',
      image: authImg,
      tags: ['Node.js', 'Express', 'JWT', 'MongoDB', 'Render'],
      github: 'https://github.com/alnafeel02/Authentication_Project1',
      live: 'https://authentication-project1-client.onrender.com/'
    }
  ];

  useGSAP(() => {
    gsap.fromTo('.projects-header, .project-card', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container.current,
          start: 'top 90%',
          toggleActions: 'play none none none'
        },
        onComplete: () => {
          gsap.set('.projects-header, .project-card', { clearProps: 'opacity,transform' });
        }
      }
    );
  }, { scope: container });

  return (
    <section id="projects" className="section" ref={container}>
      <div className="container">
        {/* Header */}
        <div className="section-header projects-header">
          <span className="section-badge">
            <FolderGit2 size={14} /> Featured Work
          </span>
          <h2 className="section-title">
            Highlighting Recent <span className="gradient-text">Full Stack Projects</span>
          </h2>
          <p className="section-subtitle">
            Explore live deployments and code repositories of real-world web applications built with modern web technologies.
          </p>
        </div>

        {/* Grid */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="glass-card project-card">
              {/* Browser Window Header */}
              <div className="browser-header">
                <div className="browser-dots">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </div>
                <div className="browser-address">
                  <span>{new URL(project.live).hostname}</span>
                </div>
              </div>

              {/* Image Preview Container */}
              <div className="project-image-wrapper">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="project-image" 
                  loading="lazy" 
                />
                <div className="image-overlay">
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="overlay-btn"
                  >
                    View Live <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              {/* Card Body */}
              <div className="project-content">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-actions">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-outline proj-btn"
                  >
                    <Github size={16} /> Code
                  </a>
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-primary proj-btn"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

