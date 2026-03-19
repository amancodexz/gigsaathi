import { Download } from 'lucide-react';

export const initialClaims = [
  { id: 'POL-2023-8941', type: 'Quick Commerce (Blinkit/Zepto)', date: 'Oct 24, 2023', status: 'Pending' },
  { id: 'POL-2023-7532', type: 'Home Services (Urban Company)', date: 'Oct 22, 2023', status: 'Approved' },
  { id: 'POL-2023-6190', type: 'Ride Hailing (Uber/Ola)', date: 'Oct 20, 2023', status: 'Rejected' },
  { id: 'POL-2023-5582', type: 'Parcel Delivery (Dunzo/Porter)', date: 'Oct 18, 2023', status: 'Approved' },
  { id: 'POL-2023-4410', type: 'Food Delivery (Zomato/Swiggy)', date: 'Oct 15, 2023', status: 'Pending' },
];

export interface Claim {
  id: string;
  type: string;
  date: string;
  status: string;
}

export default function ClaimsTable({ data }: { data?: Claim[] }) {
  const tableData = data || initialClaims;
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Pending':
        return 'bg-[#FF9F43]/20 text-[#FF9F43] border-[#FF9F43]/30';
      case 'Approved':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Rejected':
        return 'bg-red-500/20 text-red-500 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const handleExport = () => {
    const headers = ['Policy Number', 'Type', 'Date Filed', 'Status'];
    const rows = tableData.map(claim => [claim.id, claim.type, claim.date, claim.status]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(e => e.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `claims_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-[#1C1C24] rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-white/5 overflow-hidden">
      <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#1C1C24]">
        <h3 className="text-lg font-semibold text-white">Recent Claims</h3>
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-[#13131A] text-[#A0A0B2] hover:text-white text-sm font-medium rounded-lg hover:bg-[#3A3A52] border border-white/10 hover:-translate-y-0.5 transition-all duration-300"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#13131A]/50 border-b border-white/5">
              <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Policy Number</th>
              <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Type</th>
              <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Date Filed</th>
              <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#13131A]">
            {tableData.map((claim, index) => (
              <tr 
                key={index} 
                className="hover:bg-[#13131A] transition-colors duration-200 group"
              >
                <td className="py-4 px-6 text-sm font-medium text-white group-hover:text-[#FF9F43] transition-colors cursor-pointer">{claim.id}</td>
                <td className="py-4 px-6 text-sm text-[#A0A0B2]">{claim.type}</td>
                <td className="py-4 px-6 text-sm text-[#A0A0B2]">{claim.date}</td>
                <td className="py-4 px-6 text-right">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(claim.status)}`}>
                    <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                      claim.status === 'Pending' ? 'bg-amber-500' : 
                      claim.status === 'Approved' ? 'bg-green-500' : 'bg-red-500'
                    }`}></span>
                    {claim.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-4 border-t border-[#13131A] flex justify-center bg-[#1C1C24]/50">
        <button className="text-sm font-medium text-[#A0A0B2] hover:text-white transition-colors">
          View All Claims
        </button>
      </div>
    </div>
  );
}