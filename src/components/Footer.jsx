export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-logo">APDas</span>
        <span>
          © {year} Amar Preet Das.
        </span>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a
            href="https://github.com/dasamarpreet"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--clr-text-muted)', transition: 'color 0.2s' }}
            onMouseEnter={(e) => e.target.style.color = 'var(--clr-primary-light)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--clr-text-muted)'}
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/dasamarpreet/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--clr-text-muted)', transition: 'color 0.2s' }}
            onMouseEnter={(e) => e.target.style.color = 'var(--clr-primary-light)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--clr-text-muted)'}
          >
            LinkedIn
          </a>
          <a
            href="mailto:techwithapd@gmail.com"
            style={{ color: 'var(--clr-text-muted)', transition: 'color 0.2s' }}
            onMouseEnter={(e) => e.target.style.color = 'var(--clr-primary-light)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--clr-text-muted)'}
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
