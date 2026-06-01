export default function Navbar({ onToggleTheme, lightMode }) {
  return (
    <nav className="navbar">
      <a href="#about" className="navbar-brand">
        Odtohan-Jc
      </a>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#socials">Socials</a>
        <button
          type="button"
          onClick={onToggleTheme}
          id="darkModeBtn"
          aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
        >
          {lightMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}
