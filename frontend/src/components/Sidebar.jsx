import { NavLink } from 'react-router-dom';
import { Activity, Archive, BriefcaseBusiness, FileBarChart2, Fingerprint, LayoutDashboard, Network, PanelLeftClose, PanelLeftOpen, Settings, Shield, ShieldCheck, Users, X } from 'lucide-react';

const mainNavigation = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/cases', label: 'Case management', icon: BriefcaseBusiness },
  { to: '/evidence', label: 'Evidence', icon: Archive },
  { to: '/custody', label: 'Chain of custody', icon: Network },
];
const teamNavigation = [
  { to: '/investigators', label: 'Investigators', icon: Users },
  { to: '/reports', label: 'Reports', icon: FileBarChart2 },
];

export default function Sidebar({ open, collapsed, onClose, onToggleCollapse }) {
  const link = ({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={onClose} title={collapsed ? label : undefined} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={18} strokeWidth={1.8} /><span>{label}</span>{label === 'Evidence' && <span className="nav-count">24</span>}</NavLink>;
  return (
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Shield size={23} strokeWidth={2.2} /><Fingerprint className="brand-fingerprint" size={12} /></div><div className="brand-copy"><strong>sentinel</strong><span>Digital Evidence Platform</span></div><button className="icon-button sidebar-collapse-button" onClick={onToggleCollapse} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>{collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}</button><button className="icon-button sidebar-close" onClick={onClose} aria-label="Close navigation"><X size={18} /></button></div>
      <div className="workspace-switch"><div className="workspace-icon"><ShieldCheck size={17} /></div><div><span>WORKSPACE</span><strong>Incident Response</strong></div><span className="workspace-chevron">⌄</span></div>
      <div className="nav-section"><span className="nav-section-label">WORKSPACE</span>{mainNavigation.map(link)}</div>
      <div className="nav-section"><span className="nav-section-label">MANAGE</span>{teamNavigation.map(link)}<NavLink to="/settings" onClick={onClose} title={collapsed ? 'Settings' : undefined} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Settings size={18} strokeWidth={1.8} /><span>Settings</span></NavLink></div>
      <div className="sidebar-bottom"><div className="storage-card"><div className="storage-heading"><span>Evidence storage</span><span>68%</span></div><div className="storage-track"><span /></div><small>6.8 TB of 10 TB used</small></div><div className="sidebar-status"><span className="status-ring"><Activity size={14} /></span><span><strong>Audit logging active</strong><small>All actions are recorded</small></span><i className="online-dot" /></div></div>
    </aside>
  );
}
