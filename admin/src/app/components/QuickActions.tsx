import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldPlus, FileSearch, ShieldAlert, X, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function QuickActions() {
  const navigate = useNavigate();
  const [isFraudModalOpen, setIsFraudModalOpen] = useState(false);
  const [isFraudChecking, setIsFraudChecking] = useState(false);
  const [fraudResults, setFraudResults] = useState<{ id: string; user: string; reason: string }[] | null>(null);

  const handleActionClick = (actionName: string) => {
    switch (actionName) {
      case 'Create Policy':
        navigate('/policies');
        break;
      case 'View Claims':
        navigate('/claims');
        break;
      case 'Run Fraud Check':
        runFraudCheck();
        break;
    }
  };

  const runFraudCheck = () => {
    setIsFraudModalOpen(true);
    setIsFraudChecking(true);
    setFraudResults(null);
    
    // Simulate fraud check processing
    setTimeout(() => {
      setIsFraudChecking(false);
      setFraudResults([
        { id: 'CLM-2023-8821', user: 'Rahul Sharma', reason: 'Multiple claims in 30 days' },
        { id: 'CLM-2023-9102', user: 'Unknown User', reason: 'Location mismatch detected' }
      ]);
    }, 2000);
  };

  const actions = [
    { name: 'Create Policy', icon: ShieldPlus, color: 'group-hover:text-[#FF9F43] text-gray-400' },
    { name: 'View Claims', icon: FileSearch, color: 'group-hover:text-blue-500 text-gray-400' },
    { name: 'Run Fraud Check', icon: ShieldAlert, color: 'group-hover:text-red-500 text-gray-400' },
  ];

  return (
    <>
      <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100 h-full flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
        <div className="flex flex-col gap-4 flex-1 justify-center">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button 
                key={index}
                onClick={() => handleActionClick(action.name)}
                className="group relative flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-[#FF9F43]/10 hover:-translate-y-1 transition-all duration-300 w-full text-left overflow-hidden border border-transparent hover:border-[#FF9F43]/30 cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF9F43]/0 via-[#FF9F43]/0 to-[#FF9F43]/5 group-hover:via-[#FF9F43]/10 transition-all duration-500"></div>
                <div className="flex items-center gap-4 relative z-10 w-full">
                  <div className="p-2.5 rounded-lg bg-white group-hover:bg-white group-hover:shadow-[0_0_15px_rgba(201,106,43,0.15)] transition-all duration-300 text-gray-800">
                    <Icon size={20} className={`${action.color} transition-colors duration-300`} />
                  </div>
                  <span className="font-semibold text-gray-600 group-hover:text-gray-900 transition-colors duration-300 w-full">
                    {action.name}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fraud Check Modal */}
      {isFraudModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300 relative border border-gray-100">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/80">
              <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <ShieldAlert size={20} className="text-[#FF9F43]" />
                Fraud Analysis
              </h4>
              <button 
                onClick={() => setIsFraudModalOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-900 hover:bg-gray-200/50 rounded transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              {isFraudChecking ? (
                <div className="flex flex-col items-center justify-center py-8 space-y-4">
                  <div className="w-12 h-12 border-4 border-gray-200 border-t-[#FF9F43] rounded-full animate-spin"></div>
                  <p className="text-gray-900 font-medium animate-pulse text-lg">Running Deep Scan...</p>
                  <p className="text-gray-500 text-sm text-center">Analyzing claim patterns, user history,<br/>and geographical anomalies.</p>
                </div>
              ) : fraudResults ? (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="flex items-center gap-3 text-green-700 bg-green-50 p-3 rounded-lg border border-green-200 mb-6">
                    <CheckCircle2 size={24} className="shrink-0 text-green-500" />
                    <div>
                      <p className="font-bold">Scan Complete</p>
                      <p className="text-sm opacity-90">Processed 1,492 active claims.</p>
                    </div>
                  </div>
                  
                  <h5 className="text-gray-800 font-medium flex items-center gap-2 mb-2">
                    <AlertTriangle size={16} className="text-red-400" />
                    {fraudResults.length} Suspicious Flags Detected
                  </h5>
                  
                  <div className="space-y-3">
                    {fraudResults.map((result, idx) => (
                      <div key={idx} className="bg-red-50/50 p-3 rounded-lg border border-red-100 hover:border-red-300 transition-colors">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-gray-900 font-medium text-sm">{result.id}</span>
                          <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded">High Risk</span>
                        </div>
                        <p className="text-gray-500 text-xs mb-1">User: <span className="text-gray-900 font-medium">{result.user}</span></p>
                        <p className="text-[#E07B22] text-xs font-medium">{result.reason}</p>
                      </div>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => setIsFraudModalOpen(false)}
                    className="w-full mt-6 py-2.5 bg-[#FF9F43] hover:bg-[#E07B22] text-white rounded-lg font-semibold transition-colors duration-300"
                  >
                    Close Report
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
