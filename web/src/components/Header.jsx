const REPO_URL = 'https://github.com/Swati89923/Speek-interpreter-project';

export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">S</span>
        <div>
          <h1>Speek Playground</h1>
          <p>Write English-like code. Watch it get interpreted.</p>
        </div>
      </div>
      <nav className="header-actions" aria-label="Site">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
        <a className="btn btn-ghost" href={REPO_URL} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </nav>
    </header>
  );
}
