import { SearchX } from 'lucide-react';
export default function EmptyState({ message = 'No results found.' }) {
  return <div className="empty-state"><SearchX size={22} /><span>{message}</span></div>;
}
