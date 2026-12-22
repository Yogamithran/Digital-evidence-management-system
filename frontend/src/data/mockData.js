export const initialCases = [
  { id: 'INV-2025-0842', title: 'Northstar Financial Breach', category: 'Corporate Fraud', lead: 'Arjun Kumar', priority: 'High', status: 'Active', updated: 'Today, 10:42 AM', evidence: 18 },
  { id: 'INV-2025-0839', title: 'Unauthorized Access — HQ', category: 'Intrusion', lead: 'Kavya Raman', priority: 'Critical', status: 'Active', updated: 'Today, 9:18 AM', evidence: 31 },
  { id: 'INV-2025-0831', title: 'Vendor Email Compromise', category: 'Email Compromise', lead: 'Nila Krishnan', priority: 'Medium', status: 'In review', updated: 'Yesterday', evidence: 12 },
  { id: 'INV-2025-0826', title: 'Project Atlas Data Leak', category: 'Data Exfiltration', lead: 'Karthik Subramanian', priority: 'High', status: 'Active', updated: 'Jun 12, 2025', evidence: 24 },
  { id: 'INV-2025-0814', title: 'Mobile Device Examination', category: 'Device Analysis', lead: 'Arjun Kumar', priority: 'Low', status: 'Closed', updated: 'Jun 10, 2025', evidence: 9 },
  { id: 'INV-2025-0807', title: 'Ransomware Incident 24-19', category: 'Malware', lead: 'Kavya Raman', priority: 'Critical', status: 'In review', updated: 'Jun 08, 2025', evidence: 42 },
];

export const initialEvidence = [
  { id: 'EVD-00918', name: 'finance-server-memory.raw', type: 'Memory image', caseId: 'INV-2025-0842', size: '8.4 GB', collected: 'Jun 14, 2025 · 10:24 AM', hash: '8e3f9a2c4b718d6052a1cdef947b30e68a40bd579f1203c6d9e71a52c4b8f71d', status: 'Verified' },
  { id: 'EVD-00917', name: 'mailbox-export.pst', type: 'Email archive', caseId: 'INV-2025-0839', size: '2.1 GB', collected: 'Jun 14, 2025 · 9:42 AM', hash: '2ac74d11c903f6b8e4a027d5a6903be1f7c820d46a1395b2c8e041f739d5e083', status: 'Verified' },
  { id: 'EVD-00916', name: 'laptop-07-disk.E01', type: 'Disk image', caseId: 'INV-2025-0831', size: '512 GB', collected: 'Jun 13, 2025 · 4:18 PM', hash: 'd10f8856a7829c43e0b1f674a92d53c8f6104b7e29ca8053d4e1f28b7a6090ac', status: 'Pending' },
  { id: 'EVD-00915', name: 'vpn-access.log', type: 'Log file', caseId: 'INV-2025-0826', size: '84 MB', collected: 'Jun 13, 2025 · 2:05 PM', hash: 'f23b61c9d6048a17e3905f2c1ab8476d3e9210c5a6f4d8b72c519e30a8c6a144', status: 'Verified' },
  { id: 'EVD-00914', name: 'mobile-device-03.tar', type: 'Device extraction', caseId: 'INV-2025-0814', size: '16.8 GB', collected: 'Jun 12, 2025 · 11:32 AM', hash: '4bc2063df15a8e7c9031d642b5f0a49e8c21d7f63b905a14e6c82d3f51a67c51', status: 'Verified' },
];

export const investigators = [
  { name: 'Arjun Kumar', role: 'Senior Forensic Analyst', initials: 'AK', color: 'violet', cases: 8, email: 'arjun.kumar@sentinel.local', status: 'Available' },
  { name: 'Kavya Raman', role: 'Incident Response Lead', initials: 'KR', color: 'blue', cases: 6, email: 'kavya.raman@sentinel.local', status: 'On case' },
  { name: 'Nila Krishnan', role: 'Digital Evidence Specialist', initials: 'NK', color: 'rose', cases: 5, email: 'nila.krishnan@sentinel.local', status: 'Available' },
  { name: 'Karthik Subramanian', role: 'Forensic Examiner', initials: 'KS', color: 'green', cases: 4, email: 'karthik.subramanian@sentinel.local', status: 'Available' },
  { name: 'Priya Narayanan', role: 'Evidence Custodian', initials: 'PN', color: 'amber', cases: 3, email: 'priya.narayanan@sentinel.local', status: 'On case' },
  { name: 'Sanjay Iyer', role: 'SOC Analyst', initials: 'SI', color: 'cyan', cases: 2, email: 'sanjay.iyer@sentinel.local', status: 'Available' },
];

export const activities = [
  { title: 'Evidence verified', detail: 'finance-server-memory.raw · INV-2025-0842', time: '10:42 AM', type: 'check' },
  { title: 'New evidence uploaded', detail: 'mailbox-export.pst · INV-2025-0839', time: '9:42 AM', type: 'upload' },
  { title: 'Custody transferred', detail: 'EVD-00916 assigned to Nila Krishnan', time: '9:16 AM', type: 'transfer' },
  { title: 'Case status updated', detail: 'Vendor Email Compromise moved to In review', time: 'Yesterday', type: 'case' },
];

export const custodyEvents = [
  { time: 'Jun 14, 2025 · 10:42 AM', action: 'Integrity verified', person: 'Arjun Kumar', detail: 'SHA-256 hash matched original acquisition record.', id: 'EVD-00918', icon: 'check' },
  { time: 'Jun 14, 2025 · 10:24 AM', action: 'Evidence collected', person: 'Arjun Kumar', detail: 'Memory image acquired from FIN-SRV-04 using write-blocked procedure.', id: 'EVD-00918', icon: 'download' },
  { time: 'Jun 14, 2025 · 9:56 AM', action: 'Custody transferred', person: 'Kavya Raman → Arjun Kumar', detail: 'Secure transfer approved. Seal ID: SEAL-2841.', id: 'EVD-00918', icon: 'transfer' },
  { time: 'Jun 14, 2025 · 9:18 AM', action: 'Evidence accessed', person: 'Kavya Raman', detail: 'Read-only access for initial incident triage.', id: 'EVD-00918', icon: 'eye' },
  { time: 'Jun 14, 2025 · 8:42 AM', action: 'Evidence registered', person: 'Priya Narayanan', detail: 'Item logged, photographed, sealed, and assigned unique identifier.', id: 'EVD-00918', icon: 'file' },
];
