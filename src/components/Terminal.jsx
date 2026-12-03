import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PROMPT = 'apdas@portfolio:~$';
const AUTHOR = 'Amar Preet Das';

const now = () => {
  const d = new Date();
  return d.toLocaleString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long',
    day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit',
    timeZoneName: 'short',
  });
};

const COMMANDS = {
  help: {
    run: () => `
╔══════════════════════════════════════════════╗
║          APDas Terminal — Command List        ║
╚══════════════════════════════════════════════╝

  whoami          → Who is Amar Preet Das?
  name            → Print full name
  date            → Current date & time
  experience      → Work experience summary
  skills          → Tech skill stack
  projects        → Featured projects
  certifications  → Earned certifications
  education       → Academic background
  contact         → Contact information
  social          → Social media links
  stack           → Primary tech stack
  about           → Short bio
  clear           → Clear terminal
  exit            → Close the terminal
  help            → Show this help menu

  Tip: Use ↑ ↓ for history, Tab for autocomplete
`,
  },
  whoami: {
    run: () => `
  Amar Preet Das (APDas)
  ─────────────────────────────────────────────
  Role     : Software Engineer | Python + GenAI
  Location : India
  Status   : Open to opportunities 🟢
  Mission  : Building scalable backends & AI systems
  Mantra   : "Clean code, intelligent systems."
`,
  },
  name:  { run: () => `  ${AUTHOR}` },
  date:  { run: () => `  ${now()}` },
  about: {
    run: () => `
  Python Developer with 2+ years of hands-on experience building and
  deploying scalable microservices, RESTful APIs, and cloud-native
  applications on AWS and GCP.

  Proficient in Django, Flask, and FastAPI with proven expertise in
  Docker-based containerisation, serverless deployments (AWS Lambda),
  and agile team collaboration.

  Experienced in integrating LLMs (OpenAI, Gemini) and building
  RAG systems, AI chatbots, and agent-orchestration pipelines.
`,
  },
  experience: {
    run: () => `
  ┌─ Current ─────────────────────────────────────────────┐
  │  Systems Engineer | C1                                │
  │  Tata Consultancy Services  |  Oct 2026 – Present    │
  │  Noida, India                                         │
  │                                                       │
  │  • Worked on a training project in MFG Domain         │
  │  • FastAPI Backend + Streamlit UI                    │
  │  • Supervised Leaning ML Model - Scikit-learn         │
  └───────────────────────────────────────────────────────┘

  ┌─ Previous ────────────────────────────────────────────┐
  │  Associate Software Engineer                          │
  │  IOTA Analytics Pvt. Ltd.  |  Oct 2025 – Oct 2026    │
  │  Mohali, India                                        │
  │                                                       │
  │  • Building Lexi — AI Chat Agent with DB-tool use     │
  │  • Django DRF APIs + Gemini/OpenAI LLM integration   │
  │  • FastAPI microservice for semantic chunking         │
  │  • ReAct agent orchestration in Flask                 │
  │  • RAG chatbot with vector-DB embeddings              │
  └───────────────────────────────────────────────────────┘

  ┌─ First ───────────────────────────────────────────────┐
  │  Software Development Engineer                        │
  │  Zestminds Tech. Pvt. Ltd.  |  Jul 2024 – Sep 2025   │
  │  Mohali, India                                        │
  │                                                       │
  │  • Serverless AI chatbot on AWS Lambda                │
  │  • Django DRF + JWT + Stripe + RBAC (SaaS)           │
  │  • 30% API latency reduction via Redis caching        │
  │  • Multi-tenant microservices (OpenAI, Gemini, ...)   │
  │  • Next.js frontend integration in agile sprints      │
  └───────────────────────────────────────────────────────┘
`,
  },
  skills: {
    run: () => `
  Languages    →  Python (primary), JavaScript / TypeScript
  Frameworks   →  Django (DRF), Flask, FastAPI
  AI / GenAI   →  OpenAI, Gemini, LangChain, RAG, Langfuse, ReAct
  Cloud        →  AWS (Lambda, EC2, S3, SQS, RDS), GCP / BigQuery
  Databases    →  PostgreSQL, MySQL, MongoDB, Redis, DynamoDB
  DevOps       →  Docker, GitHub Actions, Linux (Ubuntu/RHEL)
  Auth         →  JWT, OAuth2, RBAC, Session Management
  Tools        →  Postman, Jira, Asana, Playwright, Streamlit
`,
  },
  stack: {
    run: () => `
  🐍  Python  →  Django · Flask · FastAPI
  🧠  AI      →  OpenAI · Gemini · LangChain · RAG · Langfuse
  ☁️  Cloud   →  AWS Lambda · EC2 · S3 · GCP
  🗄️  DB      →  PostgreSQL · Redis · MongoDB
  🔧  DevOps  →  Docker · GitHub Actions · Linux
`,
  },
  projects: {
    run: () => `
  ┌─ GoViral ─────────────────────────────────────────────┐
  │  Campaign & Creator Marketplace Platform              │
  │  Stack: Python · Django DRF · PostgreSQL · Next.js   │
  │  Status: In Development                               │
  └───────────────────────────────────────────────────────┘

  ┌─ RAG Chatbot ─────────────────────────────────────────┐
  │  Multi-document RAG-based chatbot                     │
  │  Stack: Flask · OpenAI Files API · Vector DB          │
  │  Status: Production                                   │
  └───────────────────────────────────────────────────────┘

  ┌─ Serverless AI Support Bot ───────────────────────────┐
  │  LLM-powered customer support on AWS Lambda           │
  │  Stack: Python · AWS Lambda · OpenAI · DynamoDB       │
  │  Status: Production                                   │
  └───────────────────────────────────────────────────────┘
`,
  },
  certifications: {
    run: () => `
  🏅  Google Cloud — Cloud Engineer Learning Path (GCP)
  🔁  Coursera     — DevOps Culture & Mindset
  🐍  Coursera     — Python Programming
  📚  Udemy        — Python Programming Masterclass
  🎓  Red Hat      — RHCSA (Red Hat Certified System Administrator)
  💼  PMKVY        — Software Developer Associate
`,
  },
  education: {
    run: () => `
  🎓  Master of Computer Applications (MCA)
      Chandigarh University, Mohali  |  2022 – 2024

  📘  Bachelor of Computer Applications (BCA)
      Chandigarh University, Mohali  |  2019 – 2022
`,
  },
  contact: {
    run: () => `
  📧  Email    →  techwithapd@gmail.com
  📱  Phone    →  +91-9928106972
  📍  Location →  India
`,
  },
  social: {
    run: () => `
  💼  LinkedIn  →  linkedin.com/in/dasamarpreet/
  🐙  GitHub    →  github.com/dasamarpreet
  📧  Email     →  techwithapd@gmail.com
`,
  },
  clear: { run: null },
  exit:  { run: null },
};

const BOOT_LINES = [
  'APDas Portfolio Terminal v1.0.0',
  "Type 'help' to see all available commands.",
  '',
];

// Window modes: 'corner' | 'maximized'
export default function Terminal() {
  const [isOpen, setIsOpen]         = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [history, setHistory]       = useState(
    BOOT_LINES.map((line, i) => ({ id: i, type: 'output', text: line }))
  );
  const [input, setInput]           = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [cmdHistoryIdx, setCmdHistoryIdx] = useState(-1);

  const inputRef  = useRef(null);
  const bottomRef = useRef(null);
  const nextId    = useRef(BOOT_LINES.length);

  // Focus input whenever visible
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen, isMinimized, isMaximized]);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const addLines = useCallback((lines) => {
    setHistory(prev => [
      ...prev,
      ...lines.map(text => ({ id: nextId.current++, type: 'output', text })),
    ]);
  }, []);

  const handleCommand = useCallback((raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory(prev => [...prev, { id: nextId.current++, type: 'input', text: raw.trim() }]);
    setCmdHistory(prev => [raw.trim(), ...prev]);
    setCmdHistoryIdx(-1);
    setInput('');

    if (cmd === 'clear') { setHistory([]); return; }
    if (cmd === 'exit')  { setIsOpen(false); setIsMaximized(false); return; }

    const cmdDef = COMMANDS[cmd];
    if (cmdDef?.run) {
      addLines(cmdDef.run().split('\n'));
    } else {
      addLines([
        `  bash: ${cmd}: command not found`,
        `  Type 'help' to see available commands.`,
        '',
      ]);
    }
  }, [addLines]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = Math.min(cmdHistoryIdx + 1, cmdHistory.length - 1);
      setCmdHistoryIdx(idx);
      setInput(cmdHistory[idx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const idx = Math.max(cmdHistoryIdx - 1, -1);
      setCmdHistoryIdx(idx);
      setInput(idx === -1 ? '' : cmdHistory[idx]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const partial = input.toLowerCase();
      const match = Object.keys(COMMANDS).find(k => k.startsWith(partial) && k !== partial);
      if (match) setInput(match);
    } else if (e.key === 'Escape') {
      if (isMaximized) setIsMaximized(false);
    }
  };

  // Toggle FAB: open → close; minimized → restore; closed → open
  // On desktop (>768px) auto-open centered; on mobile open as corner/fullscreen
  const handleFabClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      setIsMinimized(false);
      // Auto-maximize on desktop so it opens centered, not stuck in corner
      setIsMaximized(window.innerWidth > 768);
    } else if (isMinimized) {
      setIsMinimized(false);
      setIsMaximized(window.innerWidth > 768);
    } else {
      // Second click: close entirely
      setIsOpen(false);
      setIsMaximized(false);
    }
  };

  const handleMaximize = () => {
    setIsMinimized(false);
    setIsMaximized(m => !m);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMaximized(false);
    setIsMinimized(false);
  };

  // Window animation variants
  const windowVariants = {
    corner: {
      bottom: '5.5rem',
      right: '2rem',
      left: 'auto',
      top: 'auto',
      width: 'min(580px, calc(100vw - 2rem))',
      height: 'auto',
      maxHeight: '480px',
      borderRadius: '14px',
    },
    maximized: {
      bottom: 'auto',
      right: 'auto',
      // centred via CSS transform — we use fixed + translate trick
      width: 'min(800px, calc(100vw - 3rem))',
      height: 'min(580px, calc(100vh - 6rem))',
      maxHeight: 'none',
      borderRadius: '16px',
    },
  };

  return (
    <>
      {/* FAB toggle button */}
      <motion.button
        className={`terminal-fab ${isOpen && !isMinimized ? 'terminal-fab--active' : ''}`}
        onClick={handleFabClick}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.93 }}
        aria-label={isOpen ? 'Close terminal' : 'Open terminal'}
        title={isOpen ? 'Close Terminal' : 'Open Interactive Terminal'}
      >
        <span className="terminal-fab-icon">&gt;_</span>
        <span className="terminal-fab-label">Terminal</span>
      </motion.button>

      {/* Maximized overlay backdrop */}
      <AnimatePresence>
        {isOpen && isMaximized && (
          <motion.div
            className="terminal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsMaximized(false)}
          />
        )}
      </AnimatePresence>

      {/* Terminal window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={[
              'terminal-window',
              isMinimized  ? 'terminal-window--minimized'  : '',
              isMaximized  ? 'terminal-window--maximized'  : '',
            ].filter(Boolean).join(' ')}
            initial={{ opacity: 0, y: 60, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          >
            {/* macOS title bar */}
            <div className="terminal-titlebar">
              <div className="terminal-dots">
                {/* Red – close */}
                <button className="tdot tdot-red"    onClick={handleClose}    title="Close"    aria-label="Close" />
                {/* Yellow – minimize */}
                <button className="tdot tdot-yellow" onClick={() => setIsMinimized(m => !m)} title="Minimize" aria-label="Minimize" />
                {/* Green – maximize / restore */}
                <button className="tdot tdot-green"  onClick={handleMaximize} title={isMaximized ? 'Restore' : 'Maximize'} aria-label="Maximize" />
              </div>
              <span className="terminal-title">apdas@portfolio: ~</span>
              <div style={{ width: 58 }} />
            </div>

            {/* Body — hidden when minimized */}
            {!isMinimized && (
              <div
                className="terminal-body"
                onClick={() => inputRef.current?.focus()}
              >
                {history.map((line) => (
                  <div key={line.id} className={`terminal-line terminal-line--${line.type}`}>
                    {line.type === 'input' && (
                      <span className="terminal-prompt">{PROMPT}&nbsp;</span>
                    )}
                    <span className="terminal-text">{line.text}</span>
                  </div>
                ))}

                {/* Active input row — NO separate cursor span */}
                <div className="terminal-input-row">
                  <span className="terminal-prompt">{PROMPT}&nbsp;</span>
                  <input
                    ref={inputRef}
                    className="terminal-input"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    spellCheck={false}
                    autoComplete="off"
                    autoCapitalize="off"
                    aria-label="Terminal input"
                  />
                </div>

                <div ref={bottomRef} />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
