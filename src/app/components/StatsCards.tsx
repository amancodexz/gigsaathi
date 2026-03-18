import StatCard from './StatCard';
import { DollarSign, FileText, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function StatsCards({ onRevenueClick }: { onRevenueClick?: () => void }) {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard 
        title="Revenue" 
        value="$750,000" 
        icon={<DollarSign size={28} />} 
        onClick={onRevenueClick ? onRevenueClick : () => navigate('/analytics?modal=revenue')}
      />
      <StatCard 
        title="New Claims" 
        value="45" 
        icon={<FileText size={28} />} 
        onClick={() => navigate('/claims')}
      />
      <StatCard 
        title="Active Policies" 
        value="1,250" 
        icon={<ShieldCheck size={28} />} 
        onClick={() => navigate('/policies')}
      />
    </div>
  );
}