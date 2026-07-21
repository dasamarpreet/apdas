import { motion } from 'framer-motion';

const projects = [
  {
    emoji: '🚀',
    title: 'GoViral — Campaign & Creator Marketplace',
    status: 'In Development',
    description:
      'A full-stack web application connecting Companies and Creators. Companies post ad campaigns, Creators submit bids and produce content, earning rewards based on engagement metrics (views/likes).',
    features: [
      'Dual user roles: Company & Creator with distinct dashboards',
      'Campaign management system with bid submission flow',
      'Engagement-based reward calculation engine',
      'JWT-secured authentication with role-based access',
      'PostgreSQL data layer with Django ORM',
    ],
    stack: ['Python', 'Django DRF', 'PostgreSQL', 'React', 'Next.js', 'JWT'],
    color: 'from-violet-500 to-purple-600',
    links: {
      github: 'https://github.com/dasamarpreet',
    },
  },
  {
    emoji: '🤖',
    title: 'RAG-Based Multi-Document Chatbot',
    status: 'Production',
    description:
      'A Retrieval-Augmented Generation chatbot built with Google Files API and OpenAI Files API. Supports multi-document upload with vector-DB embeddings for semantic retrieval and context-grounded responses.',
    features: [
      'Multi-document upload and processing pipeline',
      'Vector embeddings for semantic similarity search',
      'Context-grounded response generation with RAG',
      'OpenAI & Google Files API integration',
      'Streamlit-powered interactive UI',
    ],
    stack: ['Python', 'Flask', 'OpenAI', 'Google Files API', 'Vector DB', 'Streamlit', 'RAG'],
    color: 'from-blue-500 to-cyan-500',
    links: {
      github: 'https://github.com/dasamarpreet',
    },
  },
  {
    emoji: '⚡',
    title: 'Serverless AI Customer Support Bot',
    status: 'Production',
    description:
      'An LLM-powered chatbot deployed serverlessly on AWS Lambda, providing 24/7 low-latency intelligent customer support with zero server management overhead.',
    features: [
      'Serverless deployment on AWS Lambda',
      'Low-latency LLM response generation',
      'Zero server management overhead',
      '24/7 highly available architecture',
      'Cost-optimised event-driven design',
    ],
    stack: ['Python', 'AWS Lambda', 'OpenAI / Gemini', 'AWS API Gateway', 'DynamoDB'],
    color: 'from-orange-500 to-amber-500',
    links: {
      github: 'https://github.com/dasamarpreet',
    },
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section" style={{ background: 'linear-gradient(to bottom, transparent, rgba(99,102,241,0.03), transparent)' }}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects showcasing backend engineering and AI integration
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <div className="project-card-header">
                <div className="project-icon">{project.emoji}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: '600',
                    padding: '0.2rem 0.65rem',
                    borderRadius: '99px',
                    background: project.status === 'Production'
                      ? 'rgba(34, 197, 94, 0.15)'
                      : 'rgba(251, 191, 36, 0.15)',
                    border: `1px solid ${project.status === 'Production'
                      ? 'rgba(34, 197, 94, 0.35)'
                      : 'rgba(251, 191, 36, 0.35)'}`,
                    color: project.status === 'Production' ? '#22c55e' : '#fbbf24',
                  }}>
                    {project.status}
                  </span>
                  <div className="project-links">
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                      title="GitHub"
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              <div className="project-card-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-features">
                  {project.features.map((f) => (
                    <div key={f} className="project-feature">
                      <div className="project-feature-dot" />
                      {f}
                    </div>
                  ))}
                </div>

                <div className="project-tags">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          style={{ textAlign: 'center', marginTop: '3rem' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <a
            href="https://github.com/dasamarpreet"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
