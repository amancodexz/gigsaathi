import { useState } from 'react';
import { FileText, CheckCircle2, XCircle } from 'lucide-react';
import ClaimsTable, { initialClaims, Claim } from '../components/ClaimsTable';

export default function Claims() {
  const [claims, setClaims] = useState<Claim[]>(initialClaims);
  const [isFilterActive, setIsFilterActive] = useState(false);
  const [processingClaim, setProcessingClaim] = useState<Claim | null>(null);

  const displayedClaims = isFilterActive ? claims.filter(c => c.status === 'Pending') : claims;
  const pendingCount = claims.filter(c => c.status === 'Pending').length;

  const handleProcessNext = () => {
    const nextPending = claims.find(c => c.status === 'Pending');
    if (nextPending) {
      setProcessingClaim(nextPending);
    } else {
      alert("No pending claims to process!");
    }
  };

  const handleApprove = () => {
    if (processingClaim) {
      setClaims(claims.map(c => c.id === processingClaim.id ? { ...c, status: 'Approved' } : c));
      setProcessingClaim(null);
    }
  };

  const handleReject = () => {
    if (processingClaim) {
      setClaims(claims.map(c => c.id === processingClaim.id ? { ...c, status: 'Rejected' } : c));
      setProcessingClaim(null);
    }
  };
  return (
    <div className="max-w-7xl mx-auto space-y-6 md:space-y-8 pb-12">
      <header className="animate-in fade-in slide-in-from-top-4 duration-500 flex items-center gap-4">

        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Claims Processing</h2>
          <p className="text-[#A0A0B2] mt-1 md:mt-2 text-sm md:text-base font-medium">Handle incoming and pending claims</p>
        </div>
      </header>
      
      <div className="bg-[#1C1C24] rounded-xl shadow-md p-6 mb-8 flex flex-col md:flex-row items-center justify-between animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150 fill-mode-both border border-white/5 gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-lg bg-[#FF9F43]/20 text-[#FF9F43]">
            <FileText size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-white">Active Queue</h3>
            <p className="text-sm text-[#A0A0B2]">{pendingCount} claims await your review</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsFilterActive(!isFilterActive)}
            className={`px-4 py-2 ${isFilterActive ? 'bg-blue-600 hover:bg-blue-700' : 'bg-[#13131A] hover:bg-[#13131A]/80'} text-white rounded-lg text-sm font-medium transition-colors`}
          >
            {isFilterActive ? 'Show All' : 'Filter Pending'}
          </button>
          <button 
            onClick={handleProcessNext}
            className="px-4 py-2 bg-[#FF9F43] hover:bg-[#E07B22] text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-[#FF9F43]/20"
          >
            Process Next
          </button>
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 fill-mode-both">
        <ClaimsTable data={displayedClaims} />
      </div>

      {/* Processing Modal */}
      {processingClaim && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-[#1C1C24] border border-[#13131A] rounded-2xl p-6 w-full max-w-md shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-white mb-2">Process Claim {processingClaim.id}</h3>
            <p className="text-[#A0A0B2] text-sm mb-6">Review the details and approve or reject this claim.</p>
            
            <div className="space-y-4 mb-6 bg-[#13131A] p-4 rounded-xl border border-white/5">
              <div className="flex justify-between">
                <span className="text-[#A0A0B2] text-sm">Type:</span>
                <span className="text-white font-medium">{processingClaim.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A0A0B2] text-sm">Date Filed:</span>
                <span className="text-white font-medium">{processingClaim.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A0A0B2] text-sm">Current Status:</span>
                <span className="text-amber-500 font-medium">{processingClaim.status}</span>
              </div>
            </div>
            
            <div className="flex gap-3 mt-4">
              <button 
                onClick={() => setProcessingClaim(null)}
                className="flex-1 py-2.5 bg-[#13131A] hover:bg-[#3A3A52] text-white rounded-xl font-medium transition-colors border border-white/10"
              >
                Cancel
              </button>
              <button 
                onClick={handleReject}
                className="flex-[1.5] flex justify-center items-center gap-2 py-2.5 bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/30 hover:border-red-500 rounded-xl font-semibold transition-all"
              >
                <XCircle size={18} />
                Reject
              </button>
              <button 
                onClick={handleApprove}
                className="flex-[1.5] flex justify-center items-center gap-2 py-2.5 bg-green-500/20 text-green-500 hover:bg-green-500 hover:text-white border border-green-500/30 hover:border-green-500 rounded-xl font-semibold transition-all"
              >
                <CheckCircle2 size={18} />
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
