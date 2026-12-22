import { useMemo, useRef, useState } from 'react';
import { Archive, FileArchive, FileCheck2, FileCode2, FileImage, FileText, Fingerprint, Plus, Search, ShieldCheck, Upload, X } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Modal from '../components/Modal.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { initialEvidence, initialCases } from '../data/mockData.js';

export default function Evidence() {
  const [files, setFiles] = useState(initialEvidence);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All evidence');
  const [selectedCaseId, setSelectedCaseId] = useState('INV-2025-0842');
  const [modal, setModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [notice, setNotice] = useState('');
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef(null);

  const visible = useMemo(() => files.filter((item) => {
    const matchesQuery = `${item.name} ${item.id} ${item.caseId} ${item.type}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === 'All evidence' || item.status === filter);
  }), [files, query, filter]);

  const handleUpload = (event) => {
    const selected = [...(event.target.files || [])];
    if (!selected.length) return;
    const newItems = selected.map((file, index) => ({
      id: `EVD-${String(919 + files.length + index).padStart(5, '0')}`,
      name: file.name,
      type: file.type || 'File',
      caseId: selectedCaseId,
      size: file.size > 1024 ** 3 ? `${(file.size / 1024 ** 3).toFixed(1)} GB` : `${Math.max(1, Math.round(file.size / 1024 ** 2))} MB`,
      collected: 'Just now',
      hash: 'Not calculated in demo',
      status: 'Pending',
    }));
    setFiles((current) => [...newItems, ...current]);
    setNotice(`${selected.length} file${selected.length > 1 ? 's' : ''} added to the evidence register.`);
    setModal(false);
    event.target.value = '';
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    handleUpload({ target: { files: event.dataTransfer.files, value: '' } });
  };

  return (
    <>
      <PageHeader
        eyebrow="EVIDENCE REGISTER"
        title="Evidence management"
        description="Securely catalog, verify, and track digital evidence across cases."
        action={<button className="button button-primary" onClick={() => setModal(true)}><Upload size={17} /> Upload evidence</button>}
      />
      {notice && <div className="inline-success">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}
      <div className="evidence-summary">
        <SummaryCard icon={Archive} tone="blue" value={files.length.toLocaleString()} label="Evidence items" />
        <SummaryCard icon={ShieldCheck} tone="green" value={files.filter((item) => item.status === 'Verified').length} label="Integrity verified" />
        <SummaryCard icon={FileCheck2} tone="amber" value={files.filter((item) => item.status === 'Pending').length} label="Pending review" />
        <SummaryCard icon={Fingerprint} tone="violet" value="SHA-256" label="Hash standard" />
      </div>
      <section className="panel list-panel">
        <div className="table-toolbar">
          <div className="search-control"><Search size={16} /><input placeholder="Search files, IDs, or cases..." value={query} onChange={(event) => setQuery(event.target.value)} /></div>
          <div className="toolbar-filters"><span className="filter-symbol">☷</span><select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter evidence status"><option>All evidence</option><option>Verified</option><option>Pending</option></select></div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>EVIDENCE ITEM</th><th>CASE</th><th>FILE SIZE</th><th>COLLECTED</th><th>SHA-256 HASH</th><th>INTEGRITY</th><th /></tr></thead>
            <tbody>{visible.map((item) => (
              <tr key={item.id}>
                <td className="file-cell"><div className={`file-icon ${getFileIconClass(item.name)}`}>{getFileIcon(item.name)}</div><div className="primary-cell"><strong>{item.name}</strong><small>{item.id} · {item.type}</small></div></td>
                <td className="mono-cell">{item.caseId}</td>
                <td>{item.size}</td>
                <td className="muted-cell">{item.collected}</td>
                <td><button className="hash-button" title="Show SHA-256 metadata" onClick={() => setSelectedFile(item)}>{item.hash.length > 24 ? `${item.hash.slice(0, 8)}…${item.hash.slice(-4)}` : item.hash}</button></td>
                <td><StatusBadge>{item.status}</StatusBadge></td>
                <td><button className="row-action" aria-label="Evidence actions">···</button></td>
              </tr>
            ))}</tbody>
          </table>
          {visible.length === 0 && <EmptyState message="No evidence matches your search." />}
        </div>
        <div className="table-footer"><span>Showing {visible.length} evidence items</span><span className="footer-secure"><ShieldCheck size={14} /> All items are audit logged</span></div>
      </section>

      {modal && <Modal title="Upload evidence" onClose={() => setModal(false)}>
        <div className="modal-form">
          <p className="modal-intro">Add files to the secure evidence register. Files remain in this browser demo only.</p>
          <button className={`upload-dropzone ${dragging ? 'upload-dropzone-active' : ''}`} onClick={() => fileInput.current?.click()} onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={handleDrop}>
            <div className="upload-icon"><Upload size={21} /></div>
            <strong>Choose files to upload</strong>
            <span>Any file type · Files are not sent to a server</span>
            <input ref={fileInput} type="file" multiple hidden onChange={handleUpload} />
          </button>
          <label>Associate with investigation
            <select value={selectedCaseId} onChange={(event) => setSelectedCaseId(event.target.value)}>
              {initialCases.map((item) => <option key={item.id} value={item.id}>{item.id} · {item.title}</option>)}
            </select>
          </label>
          <div className="upload-note"><ShieldCheck size={15} /><span>SHA-256 values shown for existing items are sample metadata. This frontend does not calculate hashes from uploaded file bytes.</span></div>
          <div className="modal-actions"><button className="button button-secondary" onClick={() => setModal(false)}>Cancel</button><button className="button button-primary" onClick={() => fileInput.current?.click()}><Plus size={16} /> Select files</button></div>
        </div>
      </Modal>}

      {selectedFile && <Modal title="Evidence details & preview" onClose={() => setSelectedFile(null)} wide>
        <div className="evidence-detail">
          <div className="evidence-preview"><div className={`file-icon evidence-preview-icon ${getFileIconClass(selectedFile.name)}`}>{getFileIcon(selectedFile.name)}</div><strong>{selectedFile.name}</strong><span>Preview unavailable for this local demo item</span><small>Evidence content is not persisted in the browser.</small></div>
          <div className="evidence-metadata"><div className="hash-detail-head"><div className={`file-icon ${getFileIconClass(selectedFile.name)}`}>{getFileIcon(selectedFile.name)}</div><div><strong>{selectedFile.name}</strong><span>{selectedFile.id}</span></div></div><div className="case-detail-badges"><StatusBadge>{selectedFile.status}</StatusBadge><span className="evidence-type-label">{selectedFile.type}</span></div><div className="evidence-metadata-grid"><div><span>CASE REFERENCE</span><strong>{selectedFile.caseId}</strong></div><div><span>FILE SIZE</span><strong>{selectedFile.size}</strong></div><div><span>COLLECTED</span><strong>{selectedFile.collected}</strong></div><div><span>HASH STANDARD</span><strong>SHA-256</strong></div></div><div className="hash-value-label">SHA-256 HASH · SAMPLE METADATA</div><code>{selectedFile.hash}</code><div className="integrity-check"><ShieldCheck size={15} /> {selectedFile.status === 'Verified' ? 'Sample verification status: passed' : 'Verification pending'}</div><p>Hash values are illustrative metadata; this frontend does not calculate a digest from file bytes.</p><button className="button button-secondary copy-hash" onClick={() => navigator.clipboard?.writeText(selectedFile.hash)}>Copy hash</button></div>
        </div>
      </Modal>}
    </>
  );
}

function SummaryCard({ icon: Icon, tone, value, label }) {
  return <div className="summary-card"><div className={`summary-card-icon tone-${tone}`}><Icon size={18} /></div><div><strong>{value}</strong><span>{label}</span></div></div>;
}

function getFileIcon(name) {
  const extension = name.split('.').pop()?.toLowerCase();
  if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(extension)) return <FileImage size={17} />;
  if (['zip', 'tar', 'gz', '7z', 'e01', 'raw'].includes(extension)) return <FileArchive size={17} />;
  if (['log', 'json', 'csv', 'xml'].includes(extension)) return <FileCode2 size={17} />;
  return <FileText size={17} />;
}

function getFileIconClass(name) {
  const extension = name.split('.').pop()?.toLowerCase();
  if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(extension)) return 'file-icon-image';
  if (['zip', 'tar', 'gz', '7z', 'e01', 'raw'].includes(extension)) return 'file-icon-archive';
  if (['log', 'json', 'csv', 'xml'].includes(extension)) return 'file-icon-code';
  return 'file-icon-document';
}
