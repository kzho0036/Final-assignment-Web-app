import { NavLink } from 'react-router-dom';

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      className="theme-toggle-icon"
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
      viewBox="0 0 24 24"
      width="20"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      className="theme-toggle-icon"
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
      viewBox="0 0 24 24"
      width="20"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function SiteHeader({ theme, onToggleTheme }) {
  return (
    <header className="site-header" id="top">
      <div className="site-header-inner">
        <NavLink className="brand" to="/">
          JobScope
        </NavLink>
        <nav className="site-nav" aria-label="Primary navigation">
          <NavLink
            className={({ isActive }) =>
              isActive ? 'site-nav-link site-nav-link-active' : 'site-nav-link'
            }
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? 'site-nav-link site-nav-link-active' : 'site-nav-link'
            }
            to="/jobs"
          >
            Jobs
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? 'site-nav-link site-nav-link-active' : 'site-nav-link'
            }
            to="/about"
          >
            About
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? 'site-nav-link site-nav-link-active' : 'site-nav-link'
            }
            to="/contact"
          >
            Contact
          </NavLink>
        </nav>
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={theme === 'light' ? 'Dark mode' : 'Light mode'}
        >
          {theme === 'light' ? <MoonIcon /> : <SunIcon />}
        </button>
      </div>
    </header>
  );
}

export default SiteHeader;
