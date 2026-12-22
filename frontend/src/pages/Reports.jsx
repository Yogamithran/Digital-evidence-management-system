import { useMemo, useState } from 'react';
import { ArrowDownToLine, BarChart3, CalendarDays, ClipboardList, Download, Eye, FileBarChart2, FileText, Plus, Search, ShieldCheck, X } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Modal from '../components/Modal.jsx';
import { initialCases } from '../data/mockData.js';

const templates = [
  { title: 'Investigation summary', description: 'Case overview, findings, and investigator notes', category: 'CASE REPORT', icon: ClipboardList, color: 'blue' },
  { title: 'Evidence inventory', description: 'Register with file metadata and integrity status', category: 'EVIDENCE REPORT', icon: FileText, color: 'violet' },
  { title: 'Chain of custody', description: 'Time-stamped audit trail for selected evidence', category: 'AUDIT REPORT', icon: ShieldCheck, color: 'green' },
];
const initialHistory = [
  { name: 'Northstar Financial Breach — Summary', type: 'Investigation summary', date: 'Jun 14, 2025', owner: 'Mithran', status: 'Ready' },
  { name: 'Evidence inventory — Q2 2025', type: 'Evidence inventory', date: 'Jun 12, 2025', owner: 'Arjun Kumar', status: 'Ready' },
  { name: 'INV-2025-0839 — Custody log', type: 'Chain of custody', date: 'Jun 10, 2025', owner: 'Kavya Raman', status: 'Ready' },
  { name: 'Monthly investigation overview', type: 'Investigation summary', date: 'Jun 01, 2025', owner: 'Mithran', status: 'Ready' },
];

function downloadCsv(filename, rows) {
  const content = rows.map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function reportRows(title) {
  return [['Report', title], ['Generated', new Date().toLocaleString()], [], ['Case ID', 'Investigation', 'Category', 'Lead', 'Priority', 'Status', 'Evidence'], ...initialCases.map((item) => [item.id, item.title, item.category, item.lead, item.priority, item.status, item.evidence])];
}

function iconForType(type) {
  if (type.includes('Evidence')) return FileText;
  if (type.includes('custody') || type.includes('Custody')) return ShieldCheck;
  return BarChart3;
}

export default function Reports() {
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [history, setHistory] = useState(initialHistory);
  const [previewReport, setPreviewReport] = useState(null);
  const filtered = useMemo(() => history.filter((item) => `${item.name} ${item.type} ${item.owner}`.toLowerCase().includes(query.toLowerCase())), [history, query]);

  const generate = (template, existing = false) => {
    const date = new Date().toLocaleDateString(undefined, { month: 'short', day: '2-digit', year: 'numeric' });
    const report = existing || { name: `${template} — ${date}`, type: template, date, owner: 'Mithran', status: 'Ready' };
    if (!existing) setHistory((current) => [report, ...current]);
    setNotice(`${report.name} downloaded as a CSV report.`);
    downloadCsv(`${template.toLowerCase().replaceAll(' ', '-')}.csv`, reportRows(template));
  };

  return (
    <>
      <PageHeader eyebrow="REPORTING CENTER" title="Reports" description="Generate, review, and export investigation documentation." action={<button className="button button-primary" onClick={() => generate('Investigation summary')}><Plus size={17} /> Generate report</button>} />
      {notice && <div className="inline-success"><Download size={15} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}
      <section className="reports-intro"><div><div className="reports-icon"><FileBarChart2 size={20} /></div><div><h2>Report templates</h2><p>Structured exports from your current workspace data.</p></div></div><span className="reports-format"><FileText size={14} /> CSV export</span></section>
      <div className="report-template-grid">{templates.map(({ title, description, category, icon: Icon, color }) => <article className="panel report-template" key={title}><div className={`report-template-icon tone-${color}`}><Icon size={19} /></div><span className="eyebrow">{category}</span><h3>{title}</h3><p>{description}</p><button className="button button-secondary" onClick={() => generate(title)}><ArrowDownToLine size={15} /> Generate CSV</button></article>)}</div>
      <section className="panel reports-history"><div className="panel-header"><div><h2>Recent reports</h2><p>{history.length} generated workspace reports</p></div><div className="search-control"><Search size={15} /><input placeholder="Search reports..." value={query} onChange={(event) => setQuery(event.target.value)} /></div></div>
        <div className="table-wrap"><table><thead><tr><th>REPORT</th><th>TYPE</th><th>GENERATED</th><th>CREATED BY</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{filtered.map((item) => { const Icon = iconForType(item.type); return <tr key={`${item.name}-${item.date}`}><td className="report-name-cell"><span className="report-row-icon"><Icon size={16} /></span><span className="primary-cell"><strong>{item.name}</strong><small>Workspace export</small></span></td><td>{item.type}</td><td className="muted-cell"><CalendarDays size={14} /> {item.date}</td><td>{item.owner}</td><td><StatusBadge>{item.status}</StatusBadge></td><td><div className="report-actions"><button className="button button-quiet" onClick={() => setPreviewReport(item)}><Eye size={14} /> Preview</button><button className="icon-button download-row" aria-label={`Download ${item.name}`} onClick={() => generate(item.type, item)}><Download size={16} /></button></div></td></tr>; })}</tbody></table>{filtered.length === 0 && <div className="empty-state">No reports found.</div>}</div>
      </section>
      {previewReport && <Modal title="Report preview" onClose={() => setPreviewReport(null)} wide><div className="report-preview"><div className="report-preview-heading"><span className="report-preview-icon"><FileBarChart2 size={20} /></span><div><span className="eyebrow">{previewReport.type.toUpperCase()}</span><h3>{previewReport.name}</h3><p>Generated {previewReport.date} by {previewReport.owner}</p></div><StatusBadge>{previewReport.status}</StatusBadge></div><div className="report-preview-stats"><div><strong>{initialCases.length}</strong><span>Sample cases</span></div><div><strong>{initialCases.reduce((total, item) => total + item.evidence, 0)}</strong><span>Evidence items</span></div><div><strong>{initialCases.filter((item) => item.status === 'Active').length}</strong><span>Active cases</span></div></div><div className="report-preview-table"><strong>Included case records</strong>{initialCases.slice(0, 4).map((item) => <div key={item.id}><span>{item.title}<small>{item.id}</small></span><StatusBadge>{item.status}</StatusBadge></div>)}</div><div className="modal-actions"><button className="button button-secondary" onClick={() => setPreviewReport(null)}>Close preview</button><button className="button button-primary" onClick={() => generate(previewReport.type, previewReport)}><Download size={15} /> Download CSV</button></div></div></Modal>}
    </>
  );
}
