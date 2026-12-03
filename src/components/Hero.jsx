import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import ParticleCanvas from './ParticleCanvas';

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/dasamarpreet',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/dasamarpreet/',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:techwithapd@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

// Slideshow: photo first (3000ms), then each tech logo (1500ms each)
const avatarSlides = [
  {
    type: 'photo',
    src: 'amar-pic.jpeg',
    label: 'Amar Preet Das',
    duration: 3000,
  },
  {
    type: 'logo',
    src: 'https://skillicons.dev/icons?i=py',
    label: 'Python',
    bg: 'rgba(55,118,171,0.12)',
    duration: 1500,
  },
  {
    type: 'logo',
    src: 'https://cdn.simpleicons.org/ollama/2563EB',
    label: 'GenAI',
    bg: 'rgba(65,41,145,0.12)',
    duration: 1500,
  },
  {
    type: 'logo',
    src: 'https://skillicons.dev/icons?i=aws',
    label: 'Cloud Computing',
    bg: 'rgba(255,153,0,0.1)',
    duration: 1500,
  },
  {
    type: 'logo',
    src: 'https://skillicons.dev/icons?i=docker',
    label: 'Containerization',
    bg: 'rgba(36,150,237,0.12)',
    duration: 1500,
  },
  {
    type: 'logo',
    src: 'https://skillicons.dev/icons?i=postgres',
    label: 'DBMS',
    bg: 'rgba(65,105,225,0.12)',
    duration: 1500,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
};

export default function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = avatarSlides[slideIndex];

  // Auto-advance based on each slide's duration
  useEffect(() => {
    const timer = setTimeout(() => {
      setSlideIndex(i => (i + 1) % avatarSlides.length);
    }, currentSlide.duration);
    return () => clearTimeout(timer);
  }, [slideIndex, currentSlide.duration]);

  return (
    <section id="home" className="hero">
      <ParticleCanvas />

      {/* Background orbs */}
      <div className="glow-orb" style={{ width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)', top: '-100px', left: '-200px' }} />
      <div className="glow-orb" style={{ width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)', bottom: '0px', right: '10%' }} />

      <div className="hero-inner">
        {/* LEFT: text */}
        <motion.div className="hero-text" variants={containerVariants} initial="hidden" animate="visible">
          <motion.div className="hero-badge" variants={itemVariants}>
            <span className="hero-badge-dot" />
            Available for opportunities
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            Hi, I'm{' '}
            <span className="hero-name">Amar Preet Das</span>
          </motion.h1>

          <motion.div className="hero-role" variants={itemVariants}>
            <span className="hero-role-prefix">&gt;_</span>
            <TypeAnimation
              sequence={[
                'Systems Engineer', 2000,
                'Software Engineer', 2000,
                'Python Developer', 2000,
                'GenAI Engineer', 2000,
                'Backend Developer', 2000,
                'API Craftsman', 2000,
              ]}
              wrapper="span"
              speed={45}
              repeat={Infinity}
            />
          </motion.div>

          <motion.p className="hero-description" variants={itemVariants}>
            2+ years building{' '}
            <strong style={{ color: 'var(--clr-primary-light)' }}>production-grade microservices</strong>,
            RESTful APIs, and AI-powered backends using Python, Django, Flask &amp; FastAPI.
            Passionate about <strong style={{ color: 'var(--clr-accent)' }}>GenAI integration</strong> and
            cloud-native deployments on AWS.
          </motion.p>

          <motion.div className="hero-actions" variants={itemVariants}>
            <a href="#experience" className="btn-primary" onClick={(e) => {
              e.preventDefault();
              document.getElementById('experience').scrollIntoView({ behavior: 'smooth' });
            }}>
              View My Work
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="./Amar_Preet_Das_Systems_Engineer.pdf" download className="btn-secondary">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Resume
            </a>
          </motion.div>

          <motion.div className="hero-socials" variants={itemVariants}>
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} className="hero-social-link" aria-label={s.label}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                {s.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT: avatar with logo swap */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="hero-avatar-ring">
            {/* Pulsing glow — no rotation */}
            <div className="hero-avatar-glow" />

            {/* Static gradient border frame */}
            <div className="hero-avatar-static-border">
              <div className="hero-avatar-inner">
                <AnimatePresence mode="wait">
                  {currentSlide.type === 'photo' ? (
                    <motion.div
                      key="photo"
                      className="avatar-slide"
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.55, ease: 'easeInOut' }}
                    >
                      <img
                        src={currentSlide.src}
                        alt="Amar Preet Das"
                        className="hero-avatar-img"
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={currentSlide.label}
                      className="avatar-slide avatar-logo-slide"
                      style={{ background: currentSlide.bg || 'rgba(99,102,241,0.08)' }}
                      initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.7, rotate: 8 }}
                      transition={{ duration: 0.45, ease: 'easeInOut' }}
                    >
                      <img
                        src={currentSlide.src}
                        alt={currentSlide.label}
                        className="avatar-tech-logo"
                        onError={(e) => { e.target.src = ''; }}
                      />
                      <span className="avatar-tech-label">{currentSlide.label}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Dot indicators */}
            <div className="avatar-slide-dots">
              {avatarSlides.map((_, i) => (
                <button
                  key={i}
                  className={`avatar-dot ${i === slideIndex ? 'active' : ''}`}
                  onClick={() => setSlideIndex(i)}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator — clickable, goes to About section */}
      <motion.button
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll to About section"
      >
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll</span>
      </motion.button>
    </section>
  );
}
