import { motion } from 'framer-motion';

const contactItems = [
  {
    icon: '📧',
    label: 'Email',
    value: 'techwithapd@gmail.com',
    href: 'mailto:techwithapd@gmail.com',
  },
  {
    icon: '📱',
    label: 'Phone',
    value: '+91-99xxxxx972',
    href: 'tel:+919928106972',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'dasamarpreet',
    href: 'https://linkedin.com/in/dasamarpreet/',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'dasamarpreet',
    href: 'https://github.com/dasamarpreet',
  },
  {
    icon: '📍',
    label: 'Location',
    value: 'India',
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">
            Let's <span>Connect</span>
          </h2>
        </motion.div>

        <motion.div
          className="contact-wrapper"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="contact-description">
            I'm currently open to new opportunities — whether it's a full-time role, freelance project,
            or just a conversation about Python, AI, or backend architecture.
            Don't hesitate to reach out! 🚀
          </p>

          <div className="contact-cards">
            {contactItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="contact-item"
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    <div className="contact-item-icon">{item.icon}</div>
                    <div>
                      <div className="contact-item-label">{item.label}</div>
                      <div className="contact-item-value">{item.value}</div>
                    </div>
                  </a>
                ) : (
                  <div className="contact-item" style={{ cursor: 'default' }}>
                    <div className="contact-item-icon">{item.icon}</div>
                    <div>
                      <div className="contact-item-label">{item.label}</div>
                      <div className="contact-item-value">{item.value}</div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="contact-cta">
            <a href="mailto:techwithapd@gmail.com" className="btn-primary">
              Send an Email
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/dasamarpreet/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              LinkedIn Profile
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
