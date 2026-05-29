import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

function SiteLayout({ children, theme, onToggleTheme }) {
  return (
    <div className="site-shell">
      <SiteHeader theme={theme} onToggleTheme={onToggleTheme} />
      <main className="site-main">{children}</main>
      <SiteFooter />
    </div>
  );
}

export default SiteLayout;
