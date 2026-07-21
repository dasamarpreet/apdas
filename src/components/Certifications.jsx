import { motion } from 'framer-motion';

const certifications = [
  {
    icon: '☁️',
    title: 'Cloud Engineer Learning Path (GCP)',
    issuer: 'Google Cloud',
    color: '#4285F4',
    bg: 'rgba(66, 133, 244, 0.1)',
  },
  {
    icon: '🔁',
    title: 'DevOps Culture & Mindset',
    issuer: 'Coursera',
    color: '#0056D2',
    bg: 'rgba(0, 86, 210, 0.1)',
  },
  {
    icon: '🐍',
    title: 'Python Programming',
    issuer: 'Coursera',
    color: '#3776AB',
    bg: 'rgba(55, 118, 171, 0.1)',
  },
  {
    icon: '📚',
    title: 'Python Programming Masterclass',
    issuer: 'Udemy',
    color: '#A435F0',
    bg: 'rgba(164, 53, 240, 0.1)',
  },
  {
    icon: '🎓',
    title: 'RHCSA — Red Hat Certified System Admin',
    issuer: 'Red Hat',
    color: '#EE0000',
    bg: 'rgba(238, 0, 0, 0.1)',
  },
  {
    icon: '💼',
    title: 'Software Developer Associate',
    issuer: 'PMKVY',
    color: '#FF6B35',
    bg: 'rgba(255, 107, 53, 0.1)',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Credentials</span>
          <h2 className="section-title">
            <span>Certifications</span>
          </h2>
          <p className="section-subtitle">
            Validated expertise across cloud, DevOps, and software development
          </p>
        </motion.div>

        <div className="certs-grid">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              className="cert-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div
                className="cert-icon"
                style={{ background: cert.bg, color: cert.color }}
              >
                {cert.icon}
              </div>
              <div className="cert-info">
                <div className="cert-title">{cert.title}</div>
                <div className="cert-issuer">{cert.issuer}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
