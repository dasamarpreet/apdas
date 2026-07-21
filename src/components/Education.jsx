import { motion } from 'framer-motion';

const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    university: 'Chandigarh University, Mohali',
    period: '2022 – 2024',
    icon: '🎓',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    university: 'Chandigarh University, Mohali',
    period: '2019 – 2022',
    icon: '📘',
  },
];

export default function Education() {
  return (
    <section id="education" className="section" style={{ background: 'linear-gradient(to bottom, transparent, rgba(99,102,241,0.03), transparent)' }}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Background</span>
          <h2 className="section-title">
            <span>Education</span>
          </h2>
          <p className="section-subtitle">
            Academic foundation that drives my technical thinking
          </p>
        </motion.div>

        <div className="education-grid">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              className="edu-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className="edu-icon">{edu.icon}</div>
              <div>
                <div className="edu-degree">{edu.degree}</div>
                <div className="edu-university">{edu.university}</div>
                <div className="edu-period">
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {edu.period}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
