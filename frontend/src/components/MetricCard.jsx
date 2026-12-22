import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export default function MetricCard({ label, value, change, context, icon: Icon, tone, warning = false }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span>{label}</span>
        <span className={`metric-icon tone-${tone}`}><Icon size={18} /></span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-foot">
        <span className={warning ? 'change-warning' : 'change-positive'}>{warning ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}{change}</span>
        <span>{context}</span>
      </div>
    </article>
  );
}
