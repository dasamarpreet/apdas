import { motion } from 'framer-motion';

const experiences = [
  {
    title: 'Systems Engineer | C1',
    company: 'Tata Consultancy Services Limited',
    location: 'Noida, India',
    period: 'Oct 2026 – Present',
    current: true,
    first: false,
    points: [
      'Learned about the company culture in ILP program and worked on a group project as a training in Manufacturing (MFG) domain to create a ML based web application in FastAPI with a simple Streamlit UI.',
    ],
    stack: ['Python', 'FastAPI', 'Scikit-learn', 'Pandas', 'NumPy', 'PostgreSQL', 'Streamlit', 'Prompt Engineering'],
  },
  {
    title: 'Associate Software Engineer',
    company: 'IOTA Analytics Pvt. Ltd.',
    location: 'Mohali, India',
    period: 'Oct 2025 – Oct 2026',
    current: false,
    first: false,
    points: [
      'Building Lexi — an AI Chat Agent fine-tuned for the app, integrating DB-tool use for real-time data queries and intelligent responses.',
      'Developing production-grade RESTful APIs using Python (Django + DRF) with Swagger (OpenAPI) docs; integrating Google Vertex AI (Gemini LLM) for AI-driven use cases.',
      'Built a FastAPI microservice for intelligent chunk generation on large unstructured data, preserving semantic boundaries and preventing entity splits.',
      'Engineered a scalable GenAI backend with a ReAct-based agent orchestration layer, memory optimisation, and structured output validation in Flask.',
      'Integrated Langfuse observability for end-to-end LLM workflow tracking; applied prompt engineering to reduce hallucinations and API latency.',
      'Developed a RAG-based chatbot leveraging Google Files API & OpenAI Files API with vector-DB embeddings for semantic document retrieval.',
    ],
    stack: ['Python', 'Flask', 'FastAPI', 'Django DRF', 'Redis', 'PostgreSQL', 'OpenAI', 'Gemini', 'Langfuse', 'Streamlit', 'Prompt Engineering'],
  },
  {
    title: 'Software Development Engineer',
    company: 'Zestminds Tech. Pvt. Ltd.',
    location: 'Mohali, India',
    period: 'Jul 2024 – Sep 2025',
    current: false,
    first: true,
    points: [
      'Designed scalable backend microservices using Flask integrating OpenAI, Gemini, Perplexity, DataForSEO, and OpenRouter APIs; used Redis caching to reduce API latency significantly.',
      'Led Django REST Framework (DRF) API development with JWT authentication, RBAC, session management, and Stripe payment integration across multi-tenant SaaS platforms.',
      'Refactored Django ORM queries and introduced Redis caching layer, achieving 30% reduction in API response time and improved scalability under peak load.',
      'Built and deployed a serverless LLM-powered AI chatbot on AWS Lambda — enabling low-latency, 24/7 intelligent customer support with zero server management.',
      'Integrated Workato APIs via AWS Lambda to sync PostgreSQL employee data for automated HR workflows, reducing manual data-entry effort.',
      'Implemented dynamic data rendering in Next.js (React) with robust UI state and error handling in agile sprint cycles.',
    ],
    stack: ['Python', 'Django', 'Flask', 'FastAPI', 'Redis', 'MySQL', 'PostgreSQL', 'MongoDB', 'DynamoDB', 'AWS Lambda', 'AWS EC2', 'AWS SQS', 'AWS S3', 'GitHub Actions', 'OpenAI', 'Gemini', 'Stripe', 'Playwright'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Career</span>
          <h2 className="section-title">
            Work <span>Experience</span>
          </h2>
          <p className="section-subtitle">
            My professional journey building backend systems and AI applications
          </p>
        </motion.div>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              className="timeline-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className={`timeline-dot ${exp.current ? 'active' : ''}`} />
              <div className="exp-card">
                <div className="exp-header">
                  <div className="exp-title-block">
                    <div className="exp-title">
                      <span className="exp-title-text">{exp.title}</span>
                      {exp.current && (
                        <span className="exp-badge-current">
                          <span className="badge-dot" />
                          Current
                        </span>
                      )}
                      {exp.first && (
                        <span className="exp-badge-first">
                          <span className="first-dot">1</span>
                          First Job
                        </span>
                      )}
                    </div>
                    <div className="exp-company">{exp.company}</div>
                    {/* Show meta below company on mobile */}
                    <div className="exp-meta exp-meta-mobile">
                      <span className="exp-date">{exp.period}</span>
                      <span className="exp-location">
                        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  {/* Show meta on right on desktop only */}
                  <div className="exp-meta exp-meta-desktop">
                    <span className="exp-date">{exp.period}</span>
                    <span className="exp-location">
                      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="exp-points">
                  {exp.points.map((point, j) => (
                    <motion.div
                      key={j}
                      className="exp-point"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + j * 0.05 }}
                    >
                      <span className="exp-point-bullet">▹</span>
                      <span>{point}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="exp-stack">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
