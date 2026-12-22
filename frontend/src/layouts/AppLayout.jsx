import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';

export default function AppLayout({ user, onSignOut, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();
  const toggleNavigation = () => {
    if (window.matchMedia('(max-width: 850px)').matches) {
      setMenuOpen((value) => !value);
      return;
    }
    setSidebarCollapsed((value) => !value);
  };
  return (
    <div className={`app-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar open={menuOpen} collapsed={sidebarCollapsed} onClose={() => setMenuOpen(false)} onToggleCollapse={() => setSidebarCollapsed((value) => !value)} />
      {menuOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <div className="app-main">
        <Topbar user={user} onSignOut={onSignOut} onMenu={toggleNavigation} />
        <main className="main-content" key={location.pathname}>{children || <Outlet />}</main>
        <footer className="app-footer"><span>© 2025 Sentinel DEMS</span><span><i className="online-dot" /> All systems operational</span></footer>
      </div>
    </div>
  );
}
