import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const strengths = [
  { icon: '🐍', text: 'Backend Development (Python)' },
  { icon: '⚡', text: 'RESTful API Design & Integration' },
  { icon: '🤖', text: 'Chatbot & Conversational AI Development' },
  { icon: '🧠', text: 'GenAI Tools & LLM Integration' },
  { icon: '☁️', text: 'AWS Cloud Services & Serverless' },
  { icon: '🔗', text: 'Microservices Architecture' },
];

const stats = [
  { value: 2, suffix: 'yr', label: 'Experience' },
  { value: 10, suffix: '+', label: 'Projects' },
  { value: 6, suffix: '', label: 'Certifications' },
];

function SectionReveal({ children, delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionReveal>
          <div className="section-header">
            <span className="section-tag">About Me</span>
            <h2 className="section-title">
              Crafting <span>Digital Experiences</span>
            </h2>
            <p className="section-subtitle">
              Turning complex backend challenges into elegant, scalable solutions
            </p>
          </div>
        </SectionReveal>

        <div className="about-grid">
          {/* Left column */}
          <SectionReveal delay={0.1}>
            <p className="about-bio">
              I'm a <strong>Python-focused Software Engineer</strong> with 2+ years of hands-on experience
              building and deploying scalable microservices, RESTful APIs, and cloud-native applications
              on <strong>AWS and GCP</strong>.
            </p>
            <p className="about-bio" style={{ marginTop: '1rem' }}>
              Proficient in <strong>Django, Flask, and FastAPI</strong> with proven expertise in
              Docker-based containerisation, serverless deployments, and agile team collaboration.
              I've spent significant time integrating <strong>LLMs and GenAI tools</strong> — building
              RAG systems, AI chatbots, and agent-orchestration pipelines in production.
            </p>
            <p className="about-bio" style={{ marginTop: '1rem' }}>
              My goal is to bridge solid backend engineering with cutting-edge AI to deliver
              systems that are <strong>reliable, intelligent, and fast</strong>.
            </p>

            {/* Stats */}
            <div className="about-stats" ref={statsRef}>
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="stat-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] }}
                >
                  <div className="stat-number">
                    {statsInView ? (
                      <CountUp end={stat.value} duration={2} suffix={stat.suffix} />
                    ) : (
                      `0${stat.suffix}`
                    )}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <a href="mailto:techwithapd@gmail.com" className="btn-primary">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Drop a Message
              </a>
              <a href="#skills" className="btn-secondary" onClick={(e) => {
                e.preventDefault();
                document.getElementById('skills').scrollIntoView({ behavior: 'smooth' });
              }}>
                View Skills →
              </a>
            </div>
          </SectionReveal>

          {/* Right column: strengths */}
          <SectionReveal delay={0.2}>
            <div style={{ marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--clr-text-primary)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--clr-primary-light)' }}>🎯</span> I'm better at
              </h3>
              <div className="about-strengths">
                {strengths.map((item, i) => (
                  <motion.div
                    key={item.text}
                    className="strength-item"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.07, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <div className="strength-icon">{item.icon}</div>
                    <span className="strength-text">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
