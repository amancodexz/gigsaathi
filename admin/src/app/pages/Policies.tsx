import { useState } from 'react';
import { Search, Filter, Plus, Shield, Edit2, Trash2, ShieldAlert, CheckCircle2 } from 'lucide-react';

const INITIAL_POLICIES = [
  { id: 'POL-2023-8941', holder: 'Aman Gupta', type: 'Quick Commerce (Blinkit/Zepto)', plan: 'Pro', premium: '₹40', coverage: '₹2000', date: 'Oct 24, 2023', status: 'Active' },
  { id: 'POL-2023-7532', holder: 'Rahul Sharma', type: 'Home Services (Urban Company)', plan: 'Standard', premium: '₹25', coverage: '₹1200', date: 'Oct 22, 2023', status: 'Active' },
  { id: 'POL-2023-6190', holder: 'Priya Patel', type: 'Ride Hailing (Uber/Ola)', plan: 'Basic', premium: '₹15', coverage: '₹700', date: 'Oct 20, 2023', status: 'Expired' },
  { id: 'POL-2023-5582', holder: 'John Doe', type: 'Parcel Delivery (Dunzo/Porter)', plan: 'Standard', premium: '₹25', coverage: '₹1200', date: 'Oct 18, 2023', status: 'Pending' },
  { id: 'POL-2023-4410', holder: 'Sarah Connor', type: 'Food Delivery (Zomato/Swiggy)', plan: 'Pro', premium: '₹40', coverage: '₹2000', date: 'Oct 15, 2023', status: 'Active' },
];

export default function Policies() {
  const [policies, setPolicies] = useState(INITIAL_POLICIES);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newPolicy, setNewPolicy] = useState({ holder: '', type: 'Quick Commerce (Blinkit/Zepto)', plan: 'Basic', status: 'Active' });

  const handleCreatePolicy = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `POL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const premium = newPolicy.plan === 'Pro' ? '₹40' : newPolicy.plan === 'Standard' ? '₹25' : '₹15';
    const coverage = newPolicy.plan === 'Pro' ? '₹2000' : newPolicy.plan === 'Standard' ? '₹1200' : '₹700';
    setPolicies([{ ...newPolicy, id, date, premium, coverage }, ...policies]);
    setIsCreateModalOpen(false);
    setNewPolicy({ holder: '', type: 'Quick Commerce (Blinkit/Zepto)', plan: 'Basic', status: 'Active' });
  };

  const filteredPolicies = policies.filter(policy => {
    const matchesSearch = policy.holder.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          policy.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === '' || policy.type.toLowerCase() === filterType.toLowerCase();
    const matchesStatus = filterStatus === '' || policy.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Expired': return 'bg-red-500/20 text-red-500 border-red-500/30';
      case 'Pending': return 'bg-[#FF9F43]/20 text-[#FF9F43] border-[#FF9F43]/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 md:space-y-8 pb-12">
      <header className="animate-in fade-in slide-in-from-top-4 duration-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Policies</h2>
            <p className="text-[#A0A0B2] mt-1 md:mt-2 text-sm md:text-base font-medium">Review and issue new policies</p>
          </div>
        </div>
        
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#FF9F43] hover:bg-[#E07B22] text-white rounded-lg font-semibold transition-all duration-300 shadow-[0_4px_15px_rgba(201,106,43,0.3)] hover:shadow-[0_6px_25px_rgba(201,106,43,0.5)] hover:-translate-y-0.5"
        >
          <Plus size={20} />
          Create Policy
        </button>
      </header>
      
      {/* Search & Filters */}
      <div className="bg-[#1C1C24] rounded-xl shadow-md p-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150 fill-mode-both border border-white/5 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0A0B2]" size={20} />
          <input 
            type="text" 
            placeholder="Search by holder name or policy ID..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#13131A] border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder:text-[#A0A0B2]/50 focus:outline-none focus:border-[#FF9F43] focus:ring-1 focus:ring-[#FF9F43] transition-all"
          />
        </div>
        <div className="flex gap-4">
          <div className="relative">
             <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="appearance-none bg-[#13131A] border border-white/10 rounded-lg pl-10 pr-10 py-2.5 text-white focus:outline-none focus:border-[#FF9F43] transition-all cursor-pointer"
             >
              <option value="">All Types</option>
              <option value="Quick Commerce (Blinkit/Zepto)">Quick Commerce (Blinkit/Zepto)</option>
              <option value="Home Services (Urban Company)">Home Services (Urban Company)</option>
              <option value="Ride Hailing (Uber/Ola)">Ride Hailing (Uber/Ola)</option>
              <option value="Parcel Delivery (Dunzo/Porter)">Parcel Delivery (Dunzo/Porter)</option>
              <option value="Food Delivery (Zomato/Swiggy)">Food Delivery (Zomato/Swiggy)</option>
            </select>
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0A0B2]" size={16} />
          </div>
          <div className="relative hidden sm:block">
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="appearance-none bg-[#13131A] border border-white/10 rounded-lg pl-10 pr-10 py-2.5 text-white focus:outline-none focus:border-[#FF9F43] transition-all cursor-pointer"
            >
              <option value="">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Expired">Expired</option>
            </select>
            <CheckCircle2 className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0A0B2]" size={16} />
          </div>
        </div>
      </div>

      {/* Policies Table */}
      <div className="bg-[#1C1C24] rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-white/5 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 fill-mode-both">
        <div className="overflow-x-auto">
          {filteredPolicies.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#13131A]/50">
                  <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Policy ID</th>
                  <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Holder Name</th>
                  <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider hidden lg:table-cell">Type</th>
                  <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Plan</th>
                  <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider hidden sm:table-cell">Wk. Premium</th>
                  <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider hidden md:table-cell">Max Coverage</th>
                  <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Status</th>
                  <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#13131A]">
                {filteredPolicies.map((policy) => (
                  <tr 
                    key={policy.id} 
                    className="hover:bg-[#13131A] transition-colors duration-200 group"
                  >
                    <td className="py-4 px-6 text-sm font-medium text-white group-hover:text-[#FF9F43] transition-colors cursor-pointer">{policy.id}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#E07B22]/40 to-[#FF9F43]/40 p-[1px] group-hover:shadow-[0_0_10px_rgba(201,106,43,0.3)] transition-all">
                          <div className="w-full h-full rounded-full bg-[#13131A] flex items-center justify-center">
                            <span className="text-white font-bold text-xs">{policy.holder.charAt(0)}</span>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-white">{policy.holder}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-[#A0A0B2] hidden lg:table-cell">{policy.type}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex px-2 py-1 rounded-md text-xs font-bold tracking-wide ${policy.plan === 'Pro' ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-400 border border-purple-500/30' : policy.plan === 'Standard' ? 'bg-[#FF9F43]/20 text-[#FF9F43] border border-[#FF9F43]/30' : 'bg-gray-500/20 text-gray-300 border border-gray-500/30'}`}>
                        {policy.plan}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm font-medium text-white hidden sm:table-cell">{policy.premium}</td>
                    <td className="py-4 px-6 text-sm font-medium text-white hidden md:table-cell">{policy.coverage}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(policy.status)}`}>
                        {policy.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button 
                          className="p-2 text-[#A0A0B2] hover:text-[#FF9F43] hover:bg-[#FF9F43]/10 rounded-lg transition-colors tooltip-trigger" 
                          title="Edit Policy"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          className="p-2 text-[#A0A0B2] hover:text-orange-400 hover:bg-orange-400/10 rounded-lg transition-colors tooltip-trigger" 
                          title={policy.status === 'Suspended' ? 'Activate' : 'Suspend'}
                          onClick={() => setPolicies(policies.map(p => p.id === policy.id ? { ...p, status: policy.status === 'Active' ? 'Expired' : 'Active' } : p))}
                        >
                          <ShieldAlert size={16} />
                        </button>
                        <button 
                          className="p-2 text-[#A0A0B2] hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors tooltip-trigger" 
                          title="Delete"
                          onClick={() => setPolicies(policies.filter(p => p.id !== policy.id))}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#13131A] flex items-center justify-center mb-4 border border-[#3A3A52]">
                <Shield size={32} className="text-[#A0A0B2]/50" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">No policies found</h3>
              <p className="text-[#A0A0B2] text-sm max-w-sm">We couldn't find any policies matching your current search criteria. Try adjusting your filters.</p>
            </div>
          )}
        </div>
        
        {filteredPolicies.length > 0 && (
          <div className="p-4 border-t border-[#13131A] flex justify-between items-center bg-[#1C1C24]/50">
            <p className="text-xs text-[#A0A0B2]">Showing <span className="text-white font-medium">{filteredPolicies.length}</span> of {policies.length} policies</p>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-[#13131A] text-[#A0A0B2] rounded text-xs hover:text-white hover:bg-[#3A3A52] transition-colors disabled:opacity-50" disabled>Previous</button>
              <button className="px-3 py-1 bg-[#13131A] text-[#A0A0B2] rounded text-xs hover:text-white hover:bg-[#3A3A52] transition-colors disabled:opacity-50" disabled>Next</button>
            </div>
          </div>
        )}
      </div>

      {/* Create Policy Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-[#1C1C24] border border-[#13131A] rounded-2xl p-6 w-full max-w-md shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-white mb-6">Create New Policy</h3>
            <form onSubmit={handleCreatePolicy} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#A0A0B2] mb-1">Policy Holder</label>
                <input 
                  required
                  type="text" 
                  value={newPolicy.holder}
                  onChange={e => setNewPolicy({...newPolicy, holder: e.target.value})}
                  className="w-full bg-[#13131A] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#FF9F43] focus:ring-1 focus:ring-[#FF9F43] transition-all"
                  placeholder="Enter policy holder name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#A0A0B2] mb-1">Policy Type</label>
                <select 
                  value={newPolicy.type}
                  onChange={e => setNewPolicy({...newPolicy, type: e.target.value})}
                  className="w-full bg-[#13131A] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#FF9F43] focus:ring-1 focus:ring-[#FF9F43] transition-all appearance-none cursor-pointer"
                >
                  <option value="Quick Commerce (Blinkit/Zepto)">Quick Commerce (Blinkit/Zepto)</option>
                  <option value="Home Services (Urban Company)">Home Services (Urban Company)</option>
                  <option value="Ride Hailing (Uber/Ola)">Ride Hailing (Uber/Ola)</option>
                  <option value="Parcel Delivery (Dunzo/Porter)">Parcel Delivery (Dunzo/Porter)</option>
                  <option value="Food Delivery (Zomato/Swiggy)">Food Delivery (Zomato/Swiggy)</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#A0A0B2] mb-1">Subscription Plan</label>
                  <select 
                    value={newPolicy.plan}
                    onChange={e => setNewPolicy({...newPolicy, plan: e.target.value})}
                    className="w-full bg-[#13131A] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#FF9F43] focus:ring-1 focus:ring-[#FF9F43] transition-all appearance-none cursor-pointer"
                  >
                    <option value="Basic">Basic (₹15/wk - ₹700 cover)</option>
                    <option value="Standard">Standard (₹25/wk - ₹1200 cover)</option>
                    <option value="Pro">Pro (₹40/wk - ₹2000 cover)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#A0A0B2] mb-1">Status</label>
                  <select 
                    value={newPolicy.status}
                    onChange={e => setNewPolicy({...newPolicy, status: e.target.value})}
                    className="w-full bg-[#13131A] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#FF9F43] focus:ring-1 focus:ring-[#FF9F43] transition-all appearance-none cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-[#13131A]">
                <button 
                  type="button" 
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-5 py-2.5 text-[#A0A0B2] hover:text-white bg-[#13131A] hover:bg-[#3A3A52] rounded-xl transition-colors font-medium"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-[#FF9F43] hover:bg-[#E07B22] text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  Create Policy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
