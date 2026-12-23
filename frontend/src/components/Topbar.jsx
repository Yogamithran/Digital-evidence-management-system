import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, Menu, Search, ShieldCheck } from 'lucide-react';
import { initialCases, initialEvidence, investigators } from '../data/mockData.js';

function getInitials(name) {
  return String(name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || 'IN';
}

export default function Topbar({ user, onSignOut, onMenu }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const headerRef = useRef(null);
  const searchInputRef = useRef(null);
  const initials = getInitials(user);

  const results = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return [];
    return [
      ...initialCases
        .filter((item) => `${item.title} ${item.id} ${item.lead}`.toLowerCase().includes(term))
        .map((item) => ({ title: item.title, subtitle: item.id, path: '/cases' })),
      ...initialEvidence
        .filter((item) => `${item.name} ${item.id} ${item.caseId}`.toLowerCase().includes(term))
        .map((item) => ({ title: item.name, subtitle: item.id, path: '/evidence' })),
      ...investigators
        .filter((item) => `${item.name} ${item.role}`.toLowerCase().includes(term))
        .map((item) => ({ title: item.name, subtitle: item.role, path: '/investigators' })),
    ].slice(0, 6);
  }, [search]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpenMenu(null);
        searchInputRef.current?.focus();
        return;
      }
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setSearch('');
        searchInputRef.current?.blur();
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenMenu(null);
        setSearch('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  const openResult = (path) => {
    navigate(path);
    setSearch('');
  };

  const toggleMenu = (name) => {
    setOpenMenu((current) => (current === name ? null : name));
  };

  return (
    <header className="topbar" ref={headerRef}>
      <button type="button" className="icon-button menu-button" onClick={onMenu} aria-label="Open navigation">
        <Menu size={20} />
      </button>
      <div className="global-search-wrap">
        <div className="global-search">
          <Search size={17} />
          <input
            ref={searchInputRef}
            placeholder="Search cases, evidence, investigators..."
            aria-label="Search workspace"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && results[0] && openResult(results[0].path)}
          />
          <kbd>⌘ K</kbd>
        </div>
        {search && (
          <div className="global-search-results">
            {results.length ? results.map((item) => (
              <button type="button" key={`${item.path}-${item.subtitle}`} onClick={() => openResult(item.path)}>
                <span className="search-result-title">{item.title}</span>
                <span className="search-result-subtitle">{item.subtitle}</span>
              </button>
            )) : (
              <div className="search-no-results">No matching cases, evidence, or investigators.</div>
            )}
          </div>
        )}
      </div>
      <div className="topbar-right">
        <div className="secure-label"><ShieldCheck size={15} /> Secure workspace</div>
        <div className="topbar-divider" />
        <div className="popover-wrap">
          <button
            type="button"
            className="icon-button notification-button"
            aria-label="Notifications"
            aria-expanded={openMenu === 'notifications'}
            onClick={() => toggleMenu('notifications')}
          >
            <Bell size={18} /><i />
          </button>
          {openMenu === 'notifications' && (
            <div className="popover notifications-popover">
              <strong>Notifications</strong>
              <p><span className="notification-dot" /> Evidence EVD-00918 verification complete</p>
              <p><span className="notification-dot" /> New case assigned to your team</p>
              <button type="button" className="text-button" onClick={() => setOpenMenu(null)}>Dismiss</button>
            </div>
          )}
        </div>
        <div className="profile-wrap">
          <button
            type="button"
            className="profile-button"
            aria-expanded={openMenu === 'profile'}
            onClick={() => toggleMenu('profile')}
          >
            <span className="avatar avatar-user">{initials}</span>
            <span className="profile-copy"><strong>{user}</strong><small>Administrator</small></span>
            <ChevronDown size={15} />
          </button>
          {openMenu === 'profile' && (
            <div className="popover profile-popover">
              <span className="popover-caption">Signed in as {user}</span>
              <button type="button" onClick={onSignOut}>Sign out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
