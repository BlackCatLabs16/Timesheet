interface StatusBadgeProps {
  status: string;
  type?: 'order' | 'quote' | 'part';
}

const orderStatusColors: Record<string, string> = {
  'pending': 'bg-yellow-100 text-yellow-800',
  'in-production': 'bg-blue-100 text-blue-800',
  'quality-check': 'bg-purple-100 text-purple-800',
  'shipped': 'bg-cyan-100 text-cyan-800',
  'delivered': 'bg-green-100 text-green-800',
};

const quoteStatusColors: Record<string, string> = {
  'draft': 'bg-slate-100 text-slate-800',
  'submitted': 'bg-blue-100 text-blue-800',
  'under-review': 'bg-yellow-100 text-yellow-800',
  'approved': 'bg-green-100 text-green-800',
  'expired': 'bg-red-100 text-red-800',
};

const partStatusColors: Record<string, string> = {
  'active': 'bg-green-100 text-green-800',
  'pending-review': 'bg-yellow-100 text-yellow-800',
  'obsolete': 'bg-slate-100 text-slate-800',
};

function formatStatus(status: string): string {
  return status
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function StatusBadge({ status, type = 'order' }: StatusBadgeProps) {
  let colorClass = 'bg-slate-100 text-slate-800';

  if (type === 'order' && orderStatusColors[status]) {
    colorClass = orderStatusColors[status];
  } else if (type === 'quote' && quoteStatusColors[status]) {
    colorClass = quoteStatusColors[status];
  } else if (type === 'part' && partStatusColors[status]) {
    colorClass = partStatusColors[status];
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
      {formatStatus(status)}
    </span>
  );
}
