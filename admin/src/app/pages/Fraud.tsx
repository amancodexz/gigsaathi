import { useState } from 'react';
import { AlertTriangle, Loader2, FileText, ChevronRight, CheckCircle2, ArrowLeft, MapPin, Clock, Smartphone, User, ShieldAlert } from 'lucide-react';

export default function Fraud() {
  const [currentView, setCurrentView] = useState<'list' | 'detail'>('list');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState<any[] | null>(null);
  const [investigatingId, setInvestigatingId] = useState<string | null>(null);
  const [selectedCase, setSelectedCase] = useState<any>(null);

  const handleScan = () => {
    setIsScanning(true);
    setScanResults(null);
    setCurrentView('list');
    setTimeout(() => {
      setIsScanning(false);
      setScanResults([
        { 
          id: 'POL-2023-1192', risk: 'High', reason: 'Multiple claims filed in 30 days', date: 'Just now',
          location: 'Pune, Maharashtra (IP: 112.196.15.11)', device: 'iPhone 13 Pro (iOS 16.5)', user: 'Aman Gupta',
          timeline: [
            { time: '10:05 AM', action: 'Claim submitted via mobile app' },
            { time: '10:06 AM', action: 'AI detected location mismatch (Registered: Delhi)' },
            { time: '10:07 AM', action: 'System flagged for High Risk review' }
          ]
        },
        { 
          id: 'POL-2023-8843', risk: 'Medium', reason: 'Location mismatch with IP address', date: '2 mins ago',
          location: 'Bangalore, Karnataka (IP: 14.139.23.11)', device: 'Windows PC (Chrome)', user: 'Priya Patel',
          timeline: [
            { time: '09:45 AM', action: 'Login from unrecognized IP address' },
            { time: '09:50 AM', action: 'Claim modification attempted' },
            { time: '09:55 AM', action: 'System flagged for Medium Risk review' }
          ]
        },
        { 
          id: 'POL-2023-5591', risk: 'Medium', reason: 'Unusual repair estimate amount', date: '15 mins ago',
          location: 'Delhi, India (IP: 103.24.11.9)', device: 'Android (App v2.4)', user: 'Rahul Sharma',
          timeline: [
            { time: 'Yesterday, 4:00 PM', action: 'Initial estimate uploaded ($450)' },
            { time: 'Today, 8:30 AM', action: 'Estimate revised to $3,200 by user' },
            { time: 'Today, 8:45 AM', action: 'AI flagged over-estimation risk' }
          ]
        }
      ]);
    }, 2500);
  };

  const handleInvestigate = (caseData: any) => {
    if (investigatingId) return;
    setInvestigatingId(caseData.id);
    setSelectedCase(caseData);
    setTimeout(() => {
      setCurrentView('detail');
      setInvestigatingId(null);
    }, 600);
  };

  const handleResolve = (id: string) => {
    setScanResults(prev => prev ? prev.filter(r => r.id !== id) : null);
    setCurrentView('list');
    setSelectedCase(null);
  };

  if (currentView === 'detail' && selectedCase) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 pb-12 animate-in fade-in slide-in-from-right-8 duration-500">
        <header className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentView('list')} 
            className="flex items-center gap-2 text-[#A0A0B2] hover:text-white transition-colors font-medium text-sm"
          >
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
        </header>

        <div className="bg-[#1C1C24] rounded-xl shadow-md border border-white/5 overflow-hidden">
          {/* Header */}
          <div className="p-6 md:p-8 bg-gradient-to-br from-[#13131A] text-white to-[#1C1C24] border-b border-white/5 relative">
            <div className={`absolute top-0 right-0 w-48 h-48 blur-3xl opacity-20 transition-all rounded-full ${selectedCase.risk === 'High' ? 'bg-red-500' : 'bg-[#FF9F43]'}`}></div>
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${selectedCase.risk === 'High' ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-[#FF9F43]/20 text-[#FF9F43] border border-[#FF9F43]/30'}`}>
                  <ShieldAlert size={28} />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-2xl font-bold tracking-tight">{selectedCase.id}</h2>
                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${selectedCase.risk === 'High' ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-[#FF9F43]/20 text-[#FF9F43] border border-[#FF9F43]/30'}`}>
                      {selectedCase.risk} Risk
                    </span>
                  </div>
                  <p className="text-[#A0A0B2] text-lg">{selectedCase.reason}</p>
                </div>
              </div>
              
              <div className="flex gap-3 shrink-0">
                <button 
                  onClick={() => handleResolve(selectedCase.id)}
                  className="px-5 py-2.5 bg-green-500/10 text-green-500 border border-green-500/30 hover:bg-green-500/20 rounded-xl font-semibold transition-colors flex items-center gap-2"
                >
                  <CheckCircle2 size={18} /> Resolve Case
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Col: Details */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-[#13131A] p-5 rounded-xl border border-white/5 space-y-5">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Investigation Data</h4>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FF9F43]/10 border border-[#FF9F43]/20 flex items-center justify-center shrink-0 mt-0.5"><User size={16} className="text-[#FF9F43]" /></div>
                  <div><p className="text-xs text-[#A0A0B2] uppercase font-semibold">Account holder</p><p className="text-sm font-medium text-white">{selectedCase.user}</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FF9F43]/10 border border-[#FF9F43]/20 flex items-center justify-center shrink-0 mt-0.5"><MapPin size={16} className="text-[#FF9F43]" /></div>
                  <div><p className="text-xs text-[#A0A0B2] uppercase font-semibold">Detected Location</p><p className="text-sm font-medium text-white">{selectedCase.location}</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FF9F43]/10 border border-[#FF9F43]/20 flex items-center justify-center shrink-0 mt-0.5"><Smartphone size={16} className="text-[#FF9F43]" /></div>
                  <div><p className="text-xs text-[#A0A0B2] uppercase font-semibold">Device Signature</p><p className="text-sm font-medium text-white">{selectedCase.device}</p></div>
                </div>
              </div>
            </div>

            {/* Right Col: Timeline */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2 bg-[#13131A] inline-flex px-4 py-2 rounded-lg border border-white/5"><Clock size={16} className="text-[#A0A0B2]" /> Comprehensive Timeline</h4>
              
              <div className="pl-6 border-l-2 border-white/10 space-y-8 relative ml-2">
                {selectedCase.timeline.map((item: any, idx: number) => (
                  <div key={idx} className="relative bg-[#13131A] p-4 rounded-xl border border-white/5 shadow-sm">
                    <div className="absolute w-4 h-4 rounded-full border-4 border-[#1C1C24] -left-[35px] top-4 shadow-[0_0_10px_rgba(201,106,43,0.3)] bg-[#FF9F43]"></div>
                    <p className="text-xs font-bold tracking-wider uppercase text-[#FF9F43] mb-1.5">{item.time}</p>
                    <p className="text-sm text-white font-medium">{item.action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6 md:space-y-8 pb-12">
      <header className="animate-in fade-in slide-in-from-top-4 duration-500 flex items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Fraud Detection</h2>
          <p className="text-[#A0A0B2] mt-1 md:mt-2 text-sm md:text-base font-medium">Monitor and investigate suspicious activities</p>
        </div>
      </header>
      
      {!scanResults ? (
        <div className="bg-[#1C1C24] rounded-xl shadow-md p-12 flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150 fill-mode-both border border-white/5">
          <div className="w-20 h-20 rounded-full bg-[#13131A] flex items-center justify-center mb-6 shadow-inner relative">
            {isScanning ? (
              <Loader2 size={40} className="text-[#FF9F43] animate-spin" />
            ) : (
              <AlertTriangle size={40} className="text-red-500" />
            )}
            {!isScanning && <div className="absolute top-0 right-0 w-4 h-4 rounded-full bg-red-500 border-2 border-[#13131A] animate-pulse"></div>}
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">{isScanning ? 'Scanning Network...' : 'Automated Fraud Scanning'}</h3>
          <p className="text-[#A0A0B2] max-w-md">
            {isScanning ? 'Our AI is actively analyzing recent network activity for suspicious patterns. This may take a moment.' : 'Our AI-powered fraud detection system is analyzing claims across the network. Detailed reports and flags will appear here.'}
          </p>
          
          <button 
            onClick={handleScan}
            disabled={isScanning}
            className={`mt-8 px-6 py-3 text-white rounded-lg font-semibold transition-colors shadow-lg ${isScanning ? 'bg-gray-600 cursor-not-allowed opacity-50' : 'bg-[#FF9F43] hover:bg-[#E07B22] shadow-[#FF9F43]/20'}`}
          >
            {isScanning ? 'Analyzing Claims...' : 'Run Manual Scan'}
          </button>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-[#1C1C24] rounded-xl shadow-md p-6 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                <AlertTriangle size={24} className="text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Scan Complete</h3>
                <p className="text-sm text-[#A0A0B2]">Found <span className="text-red-500 font-bold">{scanResults.length}</span> suspicious activities needing review.</p>
              </div>
            </div>
            <button 
              onClick={handleScan}
              className="px-5 py-2.5 bg-[#13131A] hover:bg-[#3A3A52] text-white rounded-xl font-medium transition-colors border border-white/10 shrink-0"
            >
              Scan Again
            </button>
          </div>
          
          <div className="bg-[#1C1C24] rounded-xl shadow-md border border-white/5 overflow-hidden">
            <div className="p-4 border-b border-[#13131A] bg-[#13131A]/30">
              <h4 className="font-semibold text-white">Flagged Claims</h4>
            </div>
            <div className="divide-y divide-[#13131A] min-h-[150px]">
              {scanResults.length === 0 ? (
                <div className="p-8 text-center text-[#A0A0B2] flex flex-col items-center justify-center animate-in zoom-in-95 duration-500">
                  <CheckCircle2 size={48} className="text-green-500 mb-4" />
                  <p className="text-lg font-bold text-white">All Clear!</p>
                  <p className="text-sm mt-1 text-[#A0A0B2]">All flagged activities have been investigated.</p>
                </div>
              ) : (
                scanResults.map((result) => (
                  <div 
                    key={result.id} 
                    onClick={() => handleInvestigate(result)}
                    className={`p-4 transition-all duration-500 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group cursor-pointer ${
                      investigatingId === result.id ? 'opacity-0 translate-x-8 bg-[#FF9F43]/10 select-none pointer-events-none' : 'opacity-100 hover:bg-[#13131A] translate-x-0'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        investigatingId === result.id ? 'bg-[#FF9F43] border border-[#FF9F43]' : 'bg-[#13131A] border border-white/5'
                      }`}>
                        {investigatingId === result.id ? (
                          <Loader2 size={18} className="text-white animate-spin" />
                        ) : (
                          <FileText size={18} className="text-[#A0A0B2]" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-white group-hover:text-[#FF9F43] transition-colors">{result.id}</span>
                          <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full ${result.risk === 'High' ? 'bg-red-500/20 text-red-500' : 'bg-[#FF9F43]/20 text-[#FF9F43]'}`}>
                            {result.risk} Risk
                          </span>
                        </div>
                        <p className="text-sm text-[#A0A0B2] mt-0.5">{result.reason}</p>
                      </div>
                    </div>
                    <div className="flex flex-row sm:flex-col lg:flex-row lg:items-center justify-between sm:items-end gap-2 lg:gap-4 text-sm mt-2 sm:mt-0">
                      <span className="text-[#A0A0B2]">{result.date}</span>
                      <button className="flex items-center gap-1 text-[#FF9F43] hover:text-[#FF9F43]/80 font-medium transition-colors">
                        {investigatingId === result.id ? 'Opening...' : 'Investigate'}
                        {investigatingId !== result.id && <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
