import { useMemo, useState } from 'react';
import { Mail, Plus, Search, UserRound, Users, X } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Modal from '../components/Modal.jsx';
import { investigators as initialInvestigators } from '../data/mockData.js';

export default function Investigators() {
  const [team, setTeam] = useState(initialInvestigators);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('Everyone');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const visible = useMemo(() => team.filter((person) => `${person.name} ${person.role} ${person.email}`.toLowerCase().includes(query.toLowerCase()) && (status === 'Everyone' || person.status === status)), [team, query, status]);
  const availableCount = team.filter((person) => person.status === 'Available').length;
  const specialties = new Set(team.map((person) => person.role)).size;

  const inviteInvestigator = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const role = formData.get('role');
    if (!name || !email) return;
    const initials = name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase();
    setTeam((current) => [...current, { name, email, role, initials, color: 'blue', cases: 0, status: 'Invited' }]);
    setInviteOpen(false);
    setNotice(`Invitation added for ${name} in this demo.`);
  };

  return (
    <>
      <PageHeader eyebrow="TEAM DIRECTORY" title="Investigators" description="Manage your response team and view investigator assignments." action={<button className="button button-primary" onClick={() => setInviteOpen(true)}><Plus size={16} /> Invite investigator</button>} />
      {notice && <div className="inline-success">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}
      <div className="investigator-overview">
        <div><span className="overview-icon tone-blue"><Users size={18} /></span><span><strong>{team.length}</strong><small>Directory members</small></span></div>
        <div><span className="overview-icon tone-green"><span className="online-dot" /></span><span><strong>{availableCount}</strong><small>Available now</small></span></div>
        <div><span className="overview-icon tone-violet"><UserRound size={18} /></span><span><strong>{specialties}</strong><small>Specializations</small></span></div>
      </div>
      <div className="investigator-toolbar"><div className="search-control"><Search size={16} /><input placeholder="Search team members..." value={query} onChange={(event) => setQuery(event.target.value)} /></div><select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter investigator availability"><option>Everyone</option><option>Available</option><option>On case</option><option>Invited</option></select></div>
      <div className="investigator-grid">{visible.map((person) => <article className="panel investigator-card" key={person.email}><div className="investigator-card-top"><div className={`avatar avatar-large avatar-${person.color}`}>{person.initials}</div><StatusBadge>{person.status}</StatusBadge><button className="row-action" aria-label={`More options for ${person.name}`}>···</button></div><h2>{person.name}</h2><p className="investigator-role">{person.role}</p><a className="investigator-email" href={`mailto:${person.email}`}><Mail size={14} />{person.email}</a><div className="investigator-card-footer"><span>Active assignments</span><strong>{person.cases} cases</strong></div><div className="case-load-track"><i style={{ width: `${Math.min(person.cases * 12, 100)}%` }} /></div></article>)}</div>
      {visible.length === 0 && <div className="panel"><EmptyState message="No investigators match your search." /></div>}
      {inviteOpen && <Modal title="Invite investigator" onClose={() => setInviteOpen(false)}><form className="modal-form" onSubmit={inviteInvestigator}><p className="modal-intro">Add a team member to this local directory. No email invitation is sent from the demo.</p><label>Full name<input name="name" placeholder="e.g. Divya Raman" required autoFocus /></label><label>Work email<input type="email" name="email" placeholder="name@organization.com" required /></label><label>Role<select name="role"><option>Digital Evidence Specialist</option><option>Senior Forensic Analyst</option><option>Incident Response Lead</option><option>Forensic Examiner</option><option>Evidence Custodian</option><option>SOC Analyst</option></select></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setInviteOpen(false)}>Cancel</button><button type="submit" className="button button-primary"><Mail size={15} /> Add to directory</button></div></form></Modal>}
    </>
  );
}
