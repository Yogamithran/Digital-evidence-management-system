import { useMemo, useState } from 'react';
import { Activity, Archive, ArrowRight, BriefcaseBusiness, CheckCircle2, Clock3, Plus, ShieldAlert, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import MetricCard from '../components/MetricCard.jsx';
import { activities, initialCases, initialEvidence } from '../data/mockData.js';

const metrics = [
  { label: 'Total investigations', value: '128', change: '+12%', context: 'vs. last month', icon: BriefcaseBusiness, tone: 'blue' },
  { label: 'Evidence files', value: '2,486', change: '+8.4%', context: 'vs. last month', icon: Archive, tone: 'violet' },
  { label: 'Active cases', value: '24', change: '3 critical', context: 'require attention', icon: ShieldAlert, tone: 'amber', down: true },
  { label: 'Investigators', value: '18', change: '14 active', context: 'across 6 teams', icon: Users, tone: 'green' },
];
const activityBars = [42, 59, 48, 73, 62, 85, 67, 55, 79, 91, 71, 96];
const statusDistribution = [
  { label: 'Active', count: 24, percent: 19, color: 'active' },
  { label: 'In review', count: 11, percent: 9, color: 'review' },
  { label: 'Pending', count: 5, percent: 4, color: 'pending' },
  { label: 'Closed', count: 88, percent: 69, color: 'closed' },
];

export default function Dashboard({ user }) {
  const [period, setPeriod] = useState('12 months');
  const bars = useMemo(() => period === '7 days' ? activityBars.slice(-7) : period === '30 days' ? activityBars.slice(-8) : activityBars, [period]);
  const evidenceActivity = initialEvidence.slice(0, 4);

  return (
    <>
      <PageHeader eyebrow="MONDAY, JUNE 16, 2025" title={`Good morning, ${user}`} description="Your investigation workspace at a glance." action={<Link className="button button-primary" to="/cases"><Plus size={17} /> Create investigation</Link>} />
      <section className="metrics-grid">{metrics.map(({ label, value, change, context, icon, tone, down }) => <MetricCard key={label} label={label} value={value} change={change} context={context} icon={icon} tone={tone} warning={down} />)}</section>

      <div className="dashboard-grid">
        <section className="panel activity-chart-panel">
          <div className="panel-header"><div><h2>Investigation activity</h2><p>Case activity across your workspace</p></div><select className="select-compact" value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Chart timeframe"><option>12 months</option><option>30 days</option><option>7 days</option></select></div>
          <div className="chart-legend"><span><i className="legend-dot blue-dot" /> Cases opened</span><span><i className="legend-dot pale-dot" /> Cases resolved</span></div>
          <div className="chart"><div className="chart-y-labels"><span>40</span><span>30</span><span>20</span><span>10</span><span>0</span></div><div className="chart-area"><div className="chart-gridlines"><i /><i /><i /><i /><i /></div><div className="chart-bars">{bars.map((height, index) => <div className="chart-bar-pair" key={`${period}-${index}`}><span className="chart-bar resolved" style={{ height: `${Math.max(height * 0.62, 16)}%` }} /><span className="chart-bar opened" style={{ height: `${height}%` }} /></div>)}</div><div className="chart-months">{(period === '7 days' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : period === '30 days' ? ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'] : ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']).map((month) => <span key={month}>{month}</span>)}</div></div></div>
        </section>

        <section className="panel activity-panel">
          <div className="panel-header"><div><h2>Recent evidence activity</h2><p>Latest registered evidence</p></div><Link className="icon-button" to="/evidence" aria-label="Open evidence"><ArrowRight size={17} /></Link></div>
          <div className="evidence-activity-list">{evidenceActivity.map((item, index) => <Link className="evidence-activity-item" to="/evidence" key={item.id}><div className={`evidence-activity-icon evidence-icon-${index}`}><Archive size={16} /></div><span className="evidence-activity-copy"><strong>{item.name}</strong><small>{item.id} <i>·</i> {item.caseId}</small></span><StatusBadge>{item.status}</StatusBadge></Link>)}</div>
          <Link className="panel-link evidence-activity-link" to="/evidence">View evidence register <ArrowRight size={15} /></Link>
        </section>
      </div>

      <div className="dashboard-insights-grid">
        <section className="panel status-distribution-panel">
          <div className="panel-header"><div><h2>Case status distribution</h2><p>128 investigations in your workspace</p></div><Link className="panel-link" to="/cases">All cases <ArrowRight size={14} /></Link></div>
          <div className="status-distribution-body"><div className="distribution-total"><strong>128</strong><span>total cases</span></div><div className="distribution-list">{statusDistribution.map((status) => <div className="distribution-row" key={status.label}><span className={`distribution-dot dot-${status.color}`} /><span className="distribution-label">{status.label}</span><div className="distribution-track"><i className={`distribution-fill fill-${status.color}`} style={{ width: `${status.percent}%` }} /></div><strong>{status.count}</strong></div>)}</div></div>
          <div className="distribution-footer"><span><CheckCircle2 size={14} /> 8 cases resolved this month</span><span><Activity size={14} /> 3 need attention</span></div>
        </section>

        <section className="panel dashboard-activity-panel">
          <div className="panel-header"><div><h2>Workspace activity</h2><p>Recent team actions</p></div><Link className="icon-button" to="/custody" aria-label="View audit trail"><Clock3 size={17} /></Link></div>
          <div className="activity-list">{activities.slice(0, 3).map((item) => <div className="activity-item" key={item.title + item.time}><div className={`activity-icon activity-${item.type}`}>{item.type === 'check' ? <CheckCircle2 size={16} /> : item.type === 'upload' ? <Archive size={16} /> : item.type === 'transfer' ? <ArrowRight size={16} /> : <BriefcaseBusiness size={16} />}</div><div className="activity-copy"><strong>{item.title}</strong><span>{item.detail}</span><small>{item.time}</small></div></div>)}</div>
          <Link className="panel-link dashboard-activity-link" to="/custody">Open audit trail <ArrowRight size={15} /></Link>
        </section>
      </div>

      <section className="panel cases-panel"><div className="panel-header"><div><h2>Recent investigations</h2><p>Active cases requiring team visibility</p></div><Link className="panel-link header-link" to="/cases">View all cases <ArrowRight size={15} /></Link></div><div className="table-wrap"><table><thead><tr><th>INVESTIGATION</th><th>CASE ID</th><th>LEAD INVESTIGATOR</th><th>PRIORITY</th><th>STATUS</th><th>UPDATED</th><th /></tr></thead><tbody>{initialCases.slice(0, 4).map((item) => <tr key={item.id}><td className="primary-cell"><strong>{item.title}</strong><small>{item.category}</small></td><td className="mono-cell">{item.id}</td><td>{item.lead}</td><td><StatusBadge>{item.priority}</StatusBadge></td><td><StatusBadge>{item.status}</StatusBadge></td><td className="muted-cell">{item.updated}</td><td><Link className="row-action" to="/cases" aria-label={`Open ${item.title}`}>···</Link></td></tr>)}</tbody></table></div></section>
    </>
  );
}
