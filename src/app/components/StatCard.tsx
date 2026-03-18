import { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  onClick?: () => void;
}

export default function StatCard({ title, value, icon, onClick }: StatCardProps) {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-xl p-6 shadow-md hover:-translate-y-2 hover:scale-105 hover:shadow-2xl transition-all duration-300 group border border-gray-100 ${onClick ? 'cursor-pointer' : ''} relative overflow-hidden`}
    >
      {/* Subtle glow effect behind card */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#FF9F43]/10 to-transparent rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF9F43] to-[#E07B22] flex items-center justify-center text-white shadow-[0_0_20px_rgba(201,106,43,0.3)] group-hover:shadow-[0_0_30px_rgba(201,106,43,0.6)] group-hover:scale-110 transition-all duration-300">
          {icon}
        </div>
        <div className="p-2 bg-gray-50 rounded-full text-gray-400 group-hover:text-[#FF9F43] group-hover:bg-[#FF9F43]/10 transition-all duration-300">
          <ArrowUpRight size={18} />
        </div>
      </div>
      <div className="relative z-10">
        <p className="text-gray-500 text-sm font-medium mb-1 uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-bold text-gray-900 tracking-tight">{value}</h3>
      </div>
    </div>
  );
}
