import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

function SiteLayout({ children, theme, onToggleTheme }) {
  return (
    <div className="site-shell">
      <SiteHeader theme={theme} onToggleTheme={onToggleTheme} />
      <main className="site-main">{children}</main>
      <SiteFooter />
      <a className="back-to-top" href="#top" aria-label="Back to top">
        ↑
      </a>
    </div>
  );
}

export default SiteLayout;
