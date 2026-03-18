import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BarChart3, TrendingUp, DollarSign, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import ChartSection from '../components/ChartSection';
import StatsCards from '../components/StatsCards';

export default function Analytics() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isRevenueOpen, setIsRevenueOpen] = useState(searchParams.get('modal') === 'revenue');

  useEffect(() => {
    if (searchParams.get('modal') === 'revenue') {
      setIsRevenueOpen(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  return (
    <div className="max-w-7xl mx-auto space-y-6 md:space-y-8 pb-12">
      <header className="animate-in fade-in slide-in-from-top-4 duration-500 flex items-center gap-4">

        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Analytics Overview</h2>
          <p className="text-[#A0A0B2] mt-1 md:mt-2 text-sm md:text-base font-medium">Deep dive into revenue and metrics</p>
        </div>
      </header>
      
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150 fill-mode-both">
        <StatsCards onRevenueClick={() => setIsRevenueOpen(true)} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 fill-mode-both">
        <ChartSection />
        
        <div className="bg-[#1C1C24] rounded-xl shadow-md p-6 flex flex-col border border-white/5 transition-shadow duration-300 hover:shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Revenue Growth</h3>
            <div className="p-2 bg-[#13131A] rounded-lg">
              <BarChart3 size={20} className="text-[#FF9F43]" />
            </div>
          </div>
          <div className="flex-1 w-full flex flex-col justify-end pt-4 pb-2 px-2 relative group-hover:cursor-crosshair">
            {/* Grid Lines */}
            <div className="absolute inset-x-2 inset-y-6 flex flex-col justify-between pointer-events-none pb-8 z-0 opacity-50">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="border-b border-white/5 border-dashed w-full h-[1px]"></div>
              ))}
            </div>
            
            {/* Chart Bars */}
            <div className="h-52 w-full flex items-end justify-between px-2 sm:px-6 z-10 relative">
              {[
                { label: 'Jan', val: 45, valStr: '$450k' },
                { label: 'Feb', val: 52, valStr: '$520k' },
                { label: 'Mar', val: 48, valStr: '$480k' },
                { label: 'Apr', val: 61, valStr: '$610k' },
                { label: 'May', val: 59, valStr: '$590k' },
                { label: 'Jun', val: 75, valStr: '$750k', highlight: true }
              ].map((item, idx) => (
                <div key={idx} className="w-[12%] h-full flex flex-col justify-end items-center group/bar relative animate-in slide-in-from-bottom-8 duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
                  
                  {/* Tooltip */}
                  <div className="absolute top-0 -translate-y-full opacity-0 group-hover/bar:opacity-100 transition-opacity bg-white text-gray-900 text-xs font-bold py-1 px-2 rounded shadow-xl whitespace-nowrap z-20 pointer-events-none mb-2">
                    {item.valStr}
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45"></div>
                  </div>
                  
                  {/* Bar Container */}
                  <div className="w-full flex-1 flex items-end">
                    <div 
                      className={`w-full rounded-t-md transition-all duration-300 ease-out hover:brightness-110 ${item.highlight ? 'bg-gradient-to-t from-[#FF9F43]/40 to-[#FF9F43] shadow-[0_0_15px_rgba(255,159,67,0.3)] border-t border-[#FF9F43]' : 'bg-[#3A3A52] hover:bg-gradient-to-t hover:from-[#FF9F43]/20 hover:to-[#FF9F43]/50'}`}
                      style={{ height: `${item.val}%` }}
                    ></div>
                  </div>
                  
                  {/* Label */}
                  <span className={`text-[10px] font-bold mt-2 uppercase tracking-wider shrink-0 ${item.highlight ? 'text-[#FF9F43]' : 'text-[#A0A0B2]'}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Details Modal */}
      {isRevenueOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 animate-in fade-in duration-300">
          <div className="bg-[#1C1C24] border border-[#13131A] rounded-2xl w-full max-w-4xl shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom-8 duration-300">
            
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-[#13131A] flex justify-between items-center bg-[#181820]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#FF9F43]/20 rounded-xl">
                  <DollarSign size={24} className="text-[#FF9F43]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white leading-tight">Revenue Details</h3>
                  <p className="text-sm text-[#A0A0B2]">Comprehensive breakdown of your $750,000 total revenue</p>
                </div>
              </div>
              <button 
                onClick={() => setIsRevenueOpen(false)}
                className="p-2 text-[#A0A0B2] hover:text-white bg-[#13131A] hover:bg-[#3A3A52] rounded-lg transition-colors"
              >
                ✕
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 overflow-y-auto custom-scrollbar">
              
              {/* Top Highlight Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-[#13131A] rounded-xl p-5 border border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-full blur-2xl -mr-6 -mt-6 transition-all group-hover:bg-green-500/10"></div>
                  <p className="text-sm font-medium text-[#A0A0B2] mb-1">Monthly Recurring</p>
                  <h4 className="text-2xl font-bold text-white mb-2">$420,500</h4>
                  <div className="flex items-center gap-1 text-xs font-semibold text-green-400">
                    <ArrowUpRight size={14} /> <span>+12.5% from last month</span>
                  </div>
                </div>
                <div className="bg-[#13131A] rounded-xl p-5 border border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#FF9F43]/5 rounded-full blur-2xl -mr-6 -mt-6 transition-all group-hover:bg-[#FF9F43]/10"></div>
                  <p className="text-sm font-medium text-[#A0A0B2] mb-1">One-time Sales</p>
                  <h4 className="text-2xl font-bold text-white mb-2">$329,500</h4>
                  <div className="flex items-center gap-1 text-xs font-semibold text-green-400">
                    <ArrowUpRight size={14} /> <span>+8.2% from last month</span>
                  </div>
                </div>
                <div className="bg-[#13131A] rounded-xl p-5 border border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full blur-2xl -mr-6 -mt-6 transition-all group-hover:bg-red-500/10"></div>
                  <p className="text-sm font-medium text-[#A0A0B2] mb-1">Refunds & Adjustments</p>
                  <h4 className="text-2xl font-bold text-white mb-2">-$12,450</h4>
                  <div className="flex items-center gap-1 text-xs font-semibold text-red-500">
                    <ArrowDownRight size={14} /> <span>+2.1% from last month</span>
                  </div>
                </div>
              </div>

              {/* Chart Section */}
              <div className="bg-[#13131A] rounded-xl p-6 border border-white/5 mb-8">
                <div className="flex justify-between items-center mb-8">
                  <h4 className="text-md font-bold text-white flex items-center gap-2">
                    <Activity size={18} className="text-[#FF9F43]" />
                    Revenue Trajectory (H1 2024)
                  </h4>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-white/5 rounded-md text-xs font-medium text-white cursor-pointer hover:bg-white/10 transition">1M</span>
                    <span className="px-3 py-1 bg-[#FF9F43]/20 text-[#FF9F43] rounded-md text-xs font-bold cursor-pointer">6M</span>
                    <span className="px-3 py-1 bg-white/5 rounded-md text-xs font-medium text-white cursor-pointer hover:bg-white/10 transition">1Y</span>
                  </div>
                </div>
                
                {/* The Innovative Chart */}
                <div className="relative w-full h-64 mt-4 select-none">
                  {/* Grid Background */}
                  <div className="absolute inset-0 flex flex-col justify-between pb-8">
                    {[1,2,3,4,5].map((_, i) => (
                      <div key={i} className="flex w-full items-center gap-4">
                        <span className="text-[10px] text-[#A0A0B2] w-8 text-right font-medium">${(5-i)*150}k</span>
                        <div className="flex-1 border-b border-white/5 border-dashed"></div>
                      </div>
                    ))}
                  </div>
                  
                  {/* SVG Chart */}
                  <div className="absolute inset-0 pl-12 pb-8">
                    <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                      <defs>
                        <linearGradient id="glowGradient" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#FF9F43" stopOpacity="0.6" />
                          <stop offset="50%" stopColor="#FF9F43" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#FF9F43" stopOpacity="0" />
                        </linearGradient>
                        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="3" result="blur" />
                          <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                      </defs>
                      <path d="M0,100 L0,70 C15,65 25,80 40,50 C55,20 70,40 85,25 C95,15 100,10 100,5 L100,100 Z" fill="url(#glowGradient)" className="animate-in fade-in duration-1000 delay-150" />
                      <path d="M0,70 C15,65 25,80 40,50 C55,20 70,40 85,25 C95,15 100,10 100,5" fill="none" stroke="#FF9F43" strokeWidth="2.5" filter="url(#glow)" className="animate-[dash_2s_ease-out_forwards]" strokeDasharray="400" strokeDashoffset="400" />
                      <style>{`@keyframes dash { to { stroke-dashoffset: 0; } }`}</style>
                      
                      {/* Data Nodes */}
                      <circle cx="0" cy="70" r="4" fill="#13131A" stroke="#FF9F43" strokeWidth="2" className="animate-in zoom-in duration-300 delay-[500ms]" />
                      <circle cx="20" cy="71.5" r="4" fill="#13131A" stroke="#FF9F43" strokeWidth="2" className="animate-in zoom-in duration-300 delay-[800ms]" />
                      <circle cx="40" cy="50" r="4" fill="#13131A" stroke="#FF9F43" strokeWidth="2" className="animate-in zoom-in duration-300 delay-[1100ms]" />
                      <circle cx="60" cy="34" r="4" fill="#13131A" stroke="#FF9F43" strokeWidth="2" className="animate-in zoom-in duration-300 delay-[1400ms]" />
                      <circle cx="80" cy="27" r="4" fill="#13131A" stroke="#FF9F43" strokeWidth="2" className="animate-in zoom-in duration-300 delay-[1700ms]" />
                      <circle cx="100" cy="5" r="6" fill="#FF9F43" stroke="#fff" strokeWidth="2" className="animate-in zoom-in duration-300 delay-[2000ms] shadow-[0_0_15px_#FF9F43]" />
                    </svg>
                  </div>
                  
                  {/* Tooltip Overlay (Static for visual) */}
                  <div className="absolute top-[0%] right-[0%] -translate-y-full -translate-x-1/2 mb-3 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-[2200ms]">
                    <div className="bg-white text-gray-900 text-xs font-bold py-1 px-3 rounded shadow-xl relative whitespace-nowrap">
                      $750k Total
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45"></div>
                    </div>
                  </div>

                  {/* X-Axis Labels */}
                  <div className="absolute bottom-0 left-12 right-0 flex justify-between text-[10px] font-bold text-[#A0A0B2] uppercase tracking-wider">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span className="text-[#FF9F43]">Jun</span>
                  </div>
                </div>
              </div>

              {/* Breakdown Table */}
              <div className="w-full">
                <h4 className="text-md font-bold text-white mb-4">Revenue Breakdown by Source</h4>
                <div className="bg-[#13131A] rounded-xl border border-white/5 overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/5 text-xs text-[#A0A0B2] uppercase tracking-wider">
                        <th className="py-3 px-5 font-semibold">Source</th>
                        <th className="py-3 px-5 font-semibold text-right">Amount</th>
                        <th className="py-3 px-5 font-semibold text-right">Growth</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-sm">
                      <tr className="hover:bg-white/5 transition-colors">
                        <td className="py-3 px-5 text-white flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#FF9F43]"></div> Auto Insurance</td>
                        <td className="py-3 px-5 text-right font-medium text-white">$340,000</td>
                        <td className="py-3 px-5 text-right font-medium text-green-400">+15%</td>
                      </tr>
                      <tr className="hover:bg-white/5 transition-colors">
                        <td className="py-3 px-5 text-white flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Home Insurance</td>
                        <td className="py-3 px-5 text-right font-medium text-white">$210,000</td>
                        <td className="py-3 px-5 text-right font-medium text-green-400">+8%</td>
                      </tr>
                      <tr className="hover:bg-white/5 transition-colors">
                        <td className="py-3 px-5 text-white flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-500"></div> Health Coverage</td>
                        <td className="py-3 px-5 text-right font-medium text-white">$150,000</td>
                        <td className="py-3 px-5 text-right font-medium text-red-400">-2%</td>
                      </tr>
                      <tr className="hover:bg-white/5 transition-colors">
                        <td className="py-3 px-5 text-white flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-gray-500"></div> Other Sources</td>
                        <td className="py-3 px-5 text-right font-medium text-white">$50,000</td>
                        <td className="py-3 px-5 text-right font-medium text-green-400">+1%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
