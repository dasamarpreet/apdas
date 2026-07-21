import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Python & Frameworks',
    icon: '🐍',
    skills: [
      { name: 'Python', img: 'https://cdn.simpleicons.org/python/3776AB' },
      { name: 'Django', img: 'https://cdn.simpleicons.org/django/092E20' },
      { name: 'Flask', img: 'https://cdn.simpleicons.org/flask/ffffff' },
      { name: 'FastAPI', img: 'https://cdn.simpleicons.org/fastapi/009688' },
      { name: 'SQLAlchemy' },
      { name: 'Celery' },
      { name: 'Pydantic' },
    ],
  },
  {
    title: 'AI & GenAI',
    icon: '🧠',
    skills: [
      { name: 'OpenAI', img: 'https://cdn.simpleicons.org/openai/412991' },
      { name: 'Gemini / Vertex AI', img: 'https://cdn.simpleicons.org/google/4285F4' },
      { name: 'LangChain' },
      { name: 'RAG Systems' },
      { name: 'Langfuse' },
      { name: 'Prompt Engineering' },
      { name: 'ReAct Agents' },
      { name: 'Vector Embeddings' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: '☁️',
    skills: [
      { name: 'AWS Lambda', img: 'https://cdn.simpleicons.org/awslambda/FF9900' },
      { name: 'AWS EC2', img: 'https://cdn.simpleicons.org/amazonec2/FF9900' },
      { name: 'AWS S3', img: 'https://cdn.simpleicons.org/amazons3/569A31' },
      { name: 'GCP / BigQuery', img: 'https://cdn.simpleicons.org/googlecloud/4285F4' },
      { name: 'Docker', img: 'https://cdn.simpleicons.org/docker/2496ED' },
      { name: 'GitHub Actions', img: 'https://cdn.simpleicons.org/githubactions/2088FF' },
      { name: 'Linux', img: 'https://cdn.simpleicons.org/linux/FCC624' },
    ],
  },
  {
    title: 'Databases & Caching',
    icon: '🗄️',
    skills: [
      { name: 'PostgreSQL', img: 'https://cdn.simpleicons.org/postgresql/4169E1' },
      { name: 'MySQL', img: 'https://cdn.simpleicons.org/mysql/4479A1' },
      { name: 'MongoDB', img: 'https://cdn.simpleicons.org/mongodb/47A248' },
      { name: 'Redis', img: 'https://cdn.simpleicons.org/redis/DC382D' },
      { name: 'DynamoDB', img: 'https://cdn.simpleicons.org/amazondynamodb/4053D6' },
    ],
  },
  {
    title: 'API & Auth',
    icon: '🔗',
    skills: [
      { name: 'REST APIs' },
      { name: 'OpenAPI / Swagger' },
      { name: 'JWT Auth' },
      { name: 'OAuth2' },
      { name: 'RBAC' },
      { name: 'Stripe Integration' },
      { name: 'Postman' },
    ],
  },
  {
    title: 'Frontend & Tools',
    icon: '🖥️',
    skills: [
      { name: 'React / Next.js', img: 'https://cdn.simpleicons.org/react/61DAFB' },
      { name: 'JavaScript / TypeScript', img: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
      { name: 'Streamlit', img: 'https://cdn.simpleicons.org/streamlit/FF4B4B' },
      { name: 'Git', img: 'https://cdn.simpleicons.org/git/F05032' },
      { name: 'Playwright' },
      { name: 'Jira / Asana' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: 'linear-gradient(to bottom, transparent, rgba(99,102,241,0.03), transparent)' }}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Tech Stack</span>
          <h2 className="section-title">
            Skills & <span>Technologies</span>
          </h2>
          <p className="section-subtitle">
            Tools and technologies I use to build production-ready systems
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              className="skills-category"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
            >
              <div className="skills-cat-title">
                <div className="skills-cat-icon">{cat.icon}</div>
                {cat.title}
              </div>
              <div className="tech-badges">
                {cat.skills.map((skill, i) => (
                  <motion.span
                    key={skill.name}
                    className="tech-badge"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: catIdx * 0.05 + i * 0.04 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill.img && (
                      <img
                        src={skill.img}
                        alt={skill.name}
                        width="14"
                        height="14"
                        style={{ borderRadius: '3px' }}
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    )}
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
