import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, Menu, Search, ShieldCheck } from 'lucide-react';
import { initialCases, initialEvidence, investigators } from '../data/mockData.js';

export default function Topbar({ user, onSignOut, onMenu }) {
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const initials = user.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();
  const results = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return [];
    return [
      ...initialCases.filter((item) => `${item.title} ${item.id} ${item.lead}`.toLowerCase().includes(term)).map((item) => ({ title: item.title, subtitle: item.id, path: '/cases' })),
      ...initialEvidence.filter((item) => `${item.name} ${item.id} ${item.caseId}`.toLowerCase().includes(term)).map((item) => ({ title: item.name, subtitle: item.id, path: '/evidence' })),
      ...investigators.filter((item) => `${item.name} ${item.role}`.toLowerCase().includes(term)).map((item) => ({ title: item.name, subtitle: item.role, path: '/investigators' })),
    ].slice(0, 6);
  }, [search]);
  const openResult = (path) => { navigate(path); setSearch(''); };

  return (
    <header className="topbar">
      <button className="icon-button menu-button" onClick={onMenu} aria-label="Open navigation"><Menu size={20} /></button>
      <div className="global-search-wrap">
        <div className="global-search"><Search size={17} /><input placeholder="Search cases, evidence, investigators..." aria-label="Search workspace" value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && results[0] && openResult(results[0].path)} /><kbd>⌘ K</kbd></div>
        {search && <div className="global-search-results">{results.length ? results.map((item) => <button key={`${item.path}-${item.subtitle}`} onClick={() => openResult(item.path)}><span className="search-result-title">{item.title}</span><span className="search-result-subtitle">{item.subtitle}</span></button>) : <div className="search-no-results">No matching cases, evidence, or investigators.</div>}</div>}
      </div>
      <div className="topbar-right">
        <div className="secure-label"><ShieldCheck size={15} /> Secure workspace</div>
        <div className="topbar-divider" />
        <div className="popover-wrap"><button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNoticeOpen(!noticeOpen)}><Bell size={18} /><i /></button>{noticeOpen && <div className="popover notifications-popover"><strong>Notifications</strong><p><span className="notification-dot" /> Evidence EVD-00918 verification complete</p><p><span className="notification-dot" /> New case assigned to your team</p><button className="text-button" onClick={() => setNoticeOpen(false)}>Dismiss</button></div>}</div>
        <div className="profile-wrap"><button className="profile-button" onClick={() => setProfileOpen(!profileOpen)}><span className="avatar avatar-user">{initials || 'IN'}</span><span className="profile-copy"><strong>{user}</strong><small>Administrator</small></span><ChevronDown size={15} /></button>{profileOpen && <div className="popover profile-popover"><span className="popover-caption">Signed in as {user}</span><button onClick={onSignOut}>Sign out</button></div>}</div>
      </div>
    </header>
  );
}
