import { useState } from 'react';
import { 
  Search, Filter, Plus, UserCircle, Edit2, Trash2, ShieldAlert, CheckCircle2, 
  ArrowLeft, UploadCloud, Camera, FileText, Download, Briefcase, MapPin, Users as UsersIcon, Calendar, Info, Clock, Check, X, History, Sparkles, Sun, CloudRain, CloudSun, Shield
} from 'lucide-react';

const INITIAL_USERS = [
  { 
    id: 1, name: 'Aman Gupta', email: 'aman@sahara.com', phone: '+91 98765 43210', 
    gigType: 'Quick Commerce (Blinkit/Zepto)', status: 'Approved', earningsDaily: '$0 (System Admin)', earningsMonthly: '$2,500', earningsTotal: '$35,000',
    gender: 'Male', dob: '15 May 1995', address: '123 Main Street, Appt 4B', city: 'Ahmedabad', state: 'Gujarat', pincode: '380001', role: 'Admin', subscriptionPlan: 'Pro',
    fatherName: 'Rajesh Gupta', motherName: 'Sunita Gupta', workingHours: '8 hours/day', pastCity: 'Surat', predictedCity: 'Pune', weatherCurrent: 'Clear, 34°C', weatherPredicted: 'Light Rain, 26°C',
    cameraImage: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    profileImage: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  },
  { 
    id: 2, name: 'Priya Patel', email: 'priya@sahara.com', phone: '+91 91234 56789', 
    gigType: 'Home Services (Urban Company)', status: 'Approved', earningsDaily: '$80', earningsMonthly: '$2,400', earningsTotal: '$28,000',
    gender: 'Female', dob: '22 Aug 1998', address: '45 Lake View Road', city: 'Mumbai', state: 'Maharashtra', pincode: '400001', role: 'Worker', subscriptionPlan: 'Standard',
    fatherName: 'Sanjay Patel', motherName: 'Rekha Patel', workingHours: '5 hours/day', pastCity: 'Pune', predictedCity: 'Bangalore', weatherCurrent: 'Humid, 31°C', weatherPredicted: 'Scattered Showers, 24°C',
    cameraImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  },
  { 
    id: 3, name: 'Rahul Sharma', email: 'rahul@sahara.com', phone: '+91 99887 76655', 
    gigType: 'Food Delivery (Zomato/Swiggy)', status: 'Rejected', earningsDaily: '$60', earningsMonthly: '$1,800', earningsTotal: '$15,000',
    gender: 'Male', dob: '10 Jan 1990', address: 'Flat 102, Phase 1', city: 'Delhi', state: 'Delhi', pincode: '110001', role: 'Worker', subscriptionPlan: 'Basic',
    fatherName: 'Vijay Sharma', motherName: 'Geeta Sharma', workingHours: 'Flexible', pastCity: 'Noida', predictedCity: 'Gurgaon', weatherCurrent: 'Sunny, 40°C', weatherPredicted: 'Windy, 35°C',
    cameraImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  }
];

export default function Users() {
  const [currentView, setCurrentView] = useState<'list' | 'detail' | 'add'>('list');
  const [users, setUsers] = useState(INITIAL_USERS);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState('All');
  
  const handleViewUser = (id: number) => {
    setSelectedUserId(id);
    setCurrentView('detail');
  };

  const handleBack = () => {
    setCurrentView('list');
    setSelectedUserId(null);
  };

  if (currentView === 'detail') {
    const user = users.find(u => u.id === selectedUserId);
    if (!user) return <div className="p-8 text-white">User not found</div>;
    return <UserDetailView user={user} onBack={handleBack} />;
  }

  const handleAddUserSubmit = (newUser: any) => {
    setUsers([newUser, ...users]); // Add to top
    setCurrentView('list');
  };

  if (currentView === 'add') {
    return <AddUserForm onBack={handleBack} onAddUser={handleAddUserSubmit} />;
  }

  return <UserListView users={users} activeTab={activeTab} setActiveTab={setActiveTab} onViewUser={handleViewUser} onAddUser={() => setCurrentView('add')} />;
}

function UserListView({ users, activeTab, setActiveTab, onViewUser, onAddUser }: any) {
  const tabs = ['All', 'Pending', 'Approved', 'Rejected'];
  const filteredUsers = activeTab === 'All' ? users : users.filter((u: any) => u.status === activeTab);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Approved': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Rejected': return 'bg-red-500/20 text-red-500 border-red-500/30';
      case 'Pending': return 'bg-[#FF9F43]/20 text-[#FF9F43] border-[#FF9F43]/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 md:space-y-8 pb-12 animate-in fade-in duration-300">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">User Applications</h2>
          <p className="text-[#A0A0B2] mt-1 text-sm md:text-base font-medium">Manage and review incoming gig workers</p>
        </div>
        <button onClick={onAddUser} className="flex items-center gap-2 px-5 py-2.5 bg-[#FF9F43] hover:bg-[#E07B22] text-white rounded-lg font-semibold transition-all duration-300 shadow-[0_4px_15px_rgba(201,106,43,0.3)]">
          <Plus size={20} /> Add User
        </button>
      </header>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-white/10 pb-4 overflow-x-auto custom-scrollbar">
        {tabs.map(tab => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors whitespace-nowrap ${activeTab === tab ? 'bg-[#FF9F43]/20 text-[#FF9F43]' : 'text-[#A0A0B2] hover:bg-[#13131A] hover:text-white'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table Card */}
      <div className="bg-[#1C1C24] rounded-xl shadow-md border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#13131A]/50 border-b border-white/5">
                <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Profile Image</th>
                <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Name</th>
                <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Phone</th>
                <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Gig Type</th>
                <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider">Earnings (Mo)</th>
                <th className="py-4 px-6 text-xs font-semibold text-[#A0A0B2] uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#13131A]">
              {filteredUsers.map((user: any) => (
                <tr key={user.id} className="hover:bg-[#13131A] transition-colors duration-200">
                  <td className="py-4 px-6">
                    <img src={user.profileImage} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-[#3A3A52]" />
                  </td>
                  <td className="py-4 px-6 text-sm font-semibold text-white">{user.name}</td>
                  <td className="py-4 px-6 text-sm text-[#A0A0B2]">{user.phone}</td>
                  <td className="py-4 px-6 text-sm text-[#A0A0B2]">{user.gigType}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm font-semibold text-white">{user.earningsMonthly}</td>
                  <td className="py-4 px-6 text-right">
                    <button 
                      onClick={() => onViewUser(user.id)}
                      className="px-4 py-1.5 text-xs font-medium text-[#FF9F43] border border-[#FF9F43]/30 hover:bg-[#FF9F43]/10 rounded-lg transition-colors"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function UserDetailView({ user, onBack }: any) {
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Approved': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Rejected': return 'bg-red-500/20 text-red-500 border-red-500/30';
      case 'Pending': return 'bg-[#FF9F43]/20 text-[#FF9F43] border-[#FF9F43]/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12 animate-in fade-in duration-300 relative">
      <button onClick={onBack} className="flex items-center gap-2 text-[#A0A0B2] hover:text-white transition-colors mb-6 font-medium text-sm">
        <ArrowLeft size={16} /> Back to List
      </button>

      {/* Top Section */}
      <div className="bg-[#1C1C24] rounded-xl shadow-md border border-white/5 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <img src={user.profileImage} alt={user.name} className="w-20 h-20 rounded-full object-cover border-4 border-[#13131A] shadow-lg" />
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              {user.name}
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(user.status)}`}>
                {user.status}
              </span>
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${user.role === 'Admin' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' : 'bg-blue-500/20 text-blue-400 border-blue-500/30'}`}>
                {user.role || 'Worker'}
              </span>
            </h2>
            <p className="text-[#A0A0B2] mt-1">Application ID: #{user.id.toString().padStart(4, '0')}</p>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-4 py-2 bg-green-500/10 text-green-500 border border-green-500/30 hover:bg-green-500/20 rounded-lg font-semibold transition-colors flex justify-center items-center gap-2">
            <Check size={18} /> Approve
          </button>
          <button className="flex-1 md:flex-none px-4 py-2 bg-red-500/10 text-red-500 border border-red-500/30 hover:bg-red-500/20 rounded-lg font-semibold transition-colors flex justify-center items-center gap-2">
            <X size={18} /> Reject
          </button>
          <button 
            disabled={user.role === 'Admin'} 
            className={`flex-1 md:flex-none px-4 py-2 border border-white/20 text-white rounded-lg font-semibold transition-colors flex justify-center items-center gap-2 ${user.role === 'Admin' ? 'opacity-50 cursor-not-allowed bg-[#13131A]' : 'hover:bg-white/5'}`}
            title={user.role === 'Admin' ? "Cannot edit admin accounts" : "Edit user"}
          >
            <Edit2 size={18} /> Edit
          </button>
        </div>
      </div>

      {/* Earnings Cards (3 Columns) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Daily Earnings', value: user.earningsDaily, icon: Clock },
          { label: 'Monthly Earnings', value: user.earningsMonthly, icon: Calendar },
          { label: 'Total Revenue', value: user.earningsTotal, icon: Briefcase },
        ].map((stat, i) => (
          <div key={i} className="bg-[#1C1C24] rounded-xl p-6 border border-white/5 shadow-md flex items-center gap-4">
            <div className="p-3 bg-[#13131A] rounded-xl"><stat.icon size={24} className="text-[#FF9F43]" /></div>
            <div>
              <p className="text-[#A0A0B2] text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Grid Layout for Detail Sections (12 Col System) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 bg-[#1C1C24] rounded-xl p-6 border border-white/5 shadow-md flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2"><Briefcase size={16} className="text-[#A0A0B2]" /> Work Details</h3>
          <div className="space-y-3 mt-2">
            <div><p className="text-xs text-[#A0A0B2] uppercase">Gig Type</p><p className="text-sm text-white font-medium">{user.gigType}</p></div>
            <div><p className="text-xs text-[#A0A0B2] uppercase">Working Hours</p><p className="text-sm text-white font-medium">{user.workingHours}</p></div>
            <div><p className="text-xs text-[#A0A0B2] uppercase mb-1">Status</p><span className="inline-block px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-md">● Online</span></div>
          </div>
        </div>

        <div className="md:col-span-4 bg-[#1C1C24] rounded-xl p-6 border border-white/5 shadow-md flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2"><UserCircle size={16} className="text-[#A0A0B2]" /> Personal Details</h3>
          <div className="space-y-3 mt-2">
            <div><p className="text-xs text-[#A0A0B2] uppercase">Full Name</p><p className="text-sm text-white font-medium">{user.name}</p></div>
            <div className="grid grid-cols-2 gap-2">
              <div><p className="text-xs text-[#A0A0B2] uppercase">Gender</p><p className="text-sm text-white font-medium">{user.gender}</p></div>
              <div><p className="text-xs text-[#A0A0B2] uppercase">DOB</p><p className="text-sm text-white font-medium">{user.dob}</p></div>
            </div>
            <div><p className="text-xs text-[#A0A0B2] uppercase">Phone</p><p className="text-sm text-white font-medium">{user.phone}</p></div>
            <div><p className="text-xs text-[#A0A0B2] uppercase">Email</p><p className="text-sm text-white font-medium break-all">{user.email}</p></div>
          </div>
        </div>

        <div className="md:col-span-4 bg-[#1C1C24] rounded-xl p-6 border border-white/5 shadow-md flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2"><MapPin size={16} className="text-[#A0A0B2]" /> Address</h3>
          <div className="space-y-3 mt-2">
            <div><p className="text-xs text-[#A0A0B2] uppercase">Full Address</p><p className="text-sm text-white font-medium leading-relaxed">{user.address}</p></div>
            <div className="grid grid-cols-2 gap-2">
              <div><p className="text-xs text-[#A0A0B2] uppercase">City</p><p className="text-sm text-white font-medium">{user.city}</p></div>
              <div><p className="text-xs text-[#A0A0B2] uppercase">State</p><p className="text-sm text-white font-medium">{user.state}</p></div>
            </div>
            <div><p className="text-xs text-[#A0A0B2] uppercase">Pincode</p><p className="text-sm text-white font-medium">{user.pincode}</p></div>
          </div>
        </div>

        <div className="md:col-span-4 bg-[#1C1C24] rounded-xl p-6 border border-white/5 shadow-md flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2"><UsersIcon size={16} className="text-[#A0A0B2]" /> Family Details</h3>
          <div className="grid grid-cols-1 gap-4 mt-2">
            <div><p className="text-xs text-[#A0A0B2] uppercase">Father's Name</p><p className="text-sm text-white font-medium">{user.fatherName}</p></div>
            <div><p className="text-xs text-[#A0A0B2] uppercase">Mother's Name</p><p className="text-sm text-white font-medium">{user.motherName}</p></div>
          </div>
        </div>

        <div className="md:col-span-4 bg-[#1C1C24] rounded-xl p-6 border border-white/5 shadow-md flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2"><FileText size={16} className="text-[#A0A0B2]" /> Documents</h3>
          <div className="flex flex-col gap-3 mt-2">
            {['ID Proof', 'Address Proof'].map((doc, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-[#13131A] rounded-lg border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#FF9F43]/20 rounded"><FileText size={18} className="text-[#FF9F43]" /></div>
                  <span className="text-xs text-white font-medium">{doc}.pdf</span>
                </div>
                <button className="p-1.5 text-[#A0A0B2] hover:text-white"><Download size={16} /></button>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 bg-[#1C1C24] rounded-xl p-6 border border-white/5 shadow-md flex flex-col gap-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF9F43]/10 rounded-full blur-2xl -mr-16 -mt-16 transition-all duration-500 group-hover:bg-[#FF9F43]/20"></div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 relative z-10"><Shield size={16} className="text-[#A0A0B2]" /> Subscription Plan</h3>
          <div className="space-y-3 mt-2 relative z-10 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-[#A0A0B2] uppercase">Current Tier</p>
              <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${user.subscriptionPlan === 'Pro' ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-400 border border-purple-500/30' : user.subscriptionPlan === 'Standard' ? 'bg-[#FF9F43]/20 text-[#FF9F43] border border-[#FF9F43]/30' : 'bg-gray-500/20 text-gray-300 border border-gray-500/30'}`}>
                {user.subscriptionPlan || 'Basic'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/5 mt-auto">
              <div><p className="text-xs text-[#A0A0B2] uppercase">Weekly Premium</p><p className="text-xl text-white font-bold mt-1 tracking-tight">₹{user.subscriptionPlan === 'Pro' ? '40' : user.subscriptionPlan === 'Standard' ? '25' : '15'}</p></div>
              <div><p className="text-xs text-[#A0A0B2] uppercase">Max Coverage</p><p className="text-xl text-white font-bold mt-1 tracking-tight">₹{user.subscriptionPlan === 'Pro' ? '2000' : user.subscriptionPlan === 'Standard' ? '1200' : '700'}</p></div>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 bg-[#1C1C24] rounded-xl p-6 border border-white/5 shadow-md flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2"><Camera size={16} className="text-[#A0A0B2]" /> Verification Images</h3>
          <div className="grid grid-cols-2 gap-4 mt-2">
            <div className="flex flex-col gap-2">
              <span className="text-xs text-[#A0A0B2] text-center">Live Camera Capture</span>
              <img src={user.cameraImage} alt="Live" className="w-full h-40 object-cover rounded-lg border border-white/10" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs text-[#A0A0B2] text-center">Uploaded ID Photo</span>
              <img src={user.profileImage} alt="Profile" className="w-full h-40 object-cover rounded-lg border border-white/10" />
            </div>
          </div>
        </div>

        <div className="md:col-span-6 bg-[#1C1C24] rounded-xl p-6 border border-white/5 shadow-md flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2"><Clock size={16} className="text-[#A0A0B2]" /> Timeline</h3>
          <div className="flex items-center justify-between mt-6 relative px-4">
            <div className="absolute left-8 right-8 top-1/2 h-0.5 bg-white/10 -translate-y-1/2 z-0"></div>
            <div className="absolute left-8 w-1/2 top-1/2 h-0.5 bg-[#FF9F43] -translate-y-1/2 z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#FF9F43] text-white" title="Submitted"><Check size={16} /></div>
              <span className="text-xs text-[#A0A0B2]">Submitted</span>
            </div>
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#FF9F43] text-white" title="Under Review"><Check size={16} /></div>
              <span className="text-xs text-white font-bold">Review</span>
            </div>
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#13131A] border-2 border-white/20 text-[#A0A0B2]" title="Decision"><Info size={16} /></div>
              <span className="text-xs text-[#A0A0B2]">Decision</span>
            </div>
          </div>
        </div>

        {/* Card 8: Location & Weather (12 col) */}
        <div className="md:col-span-12 bg-[#1C1C24] rounded-xl p-6 border border-white/5 shadow-md flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2"><MapPin size={16} className="text-[#A0A0B2]" /> Working City & Forecast</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-[25%] right-[25%] h-px bg-white/10 -translate-y-[20px] z-0"></div>

            <div className="bg-gradient-to-b from-[#FF9F43]/20 to-[#13131A] p-5 rounded-xl border border-[#FF9F43]/30 relative z-10 flex flex-col items-center text-center gap-3 shadow-[0_0_15px_rgba(201,106,43,0.15)] scale-105">
              <div className="w-12 h-12 rounded-full bg-[#FF9F43] flex items-center justify-center text-white shadow-lg shadow-[#FF9F43]/30"><MapPin size={20} /></div>
              <p className="text-xs text-[#FF9F43] uppercase font-bold tracking-wider">Current City</p>
              <p className="text-xl text-white font-bold">{user.city || 'Unknown'}</p>
              <div className="flex items-center gap-1.5 text-xs text-[#A0A0B2] mt-1 bg-[#1C1C24] px-3 py-1.5 rounded-full border border-white/10 shadow-inner">
                <Sun size={14} className="text-yellow-400" /> {user.weatherCurrent || 'Sunny, 32°C'}
              </div>
            </div>

            <div className="bg-[#13131A] p-5 rounded-xl border border-blue-500/30 relative z-10 flex flex-col items-center text-center gap-3 hover:border-blue-500/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 relative">
                <CloudRain size={20} />
                <span className="absolute -top-1 -right-1 flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span></span>
              </div>
              <p className="text-xs text-blue-400 uppercase font-bold tracking-wider">Weather Prediction</p>
              <p className="text-xl text-white font-bold">{user.weatherPredicted || 'Analyzing...'}</p>
              <p className="text-xs text-[#A0A0B2] mt-1 opacity-70">Forecast for {user.city || 'location'}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function AddUserForm({ onBack, onAddUser }: any) {
  const InputClass = "w-full bg-[#13131A] border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF9F43] focus:ring-1 focus:ring-[#FF9F43] transition-all";
  const LabelClass = "block text-xs font-semibold text-[#A0A0B2] mb-1.5 uppercase tracking-wide";
  const SectionClass = "bg-[#1C1C24] rounded-xl p-6 md:p-8 border border-white/5 shadow-md";
  const SectionHeader = "text-lg font-bold text-white mb-6 pb-4 border-b border-white/5 flex items-center gap-2";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newUser = {
      id: Math.floor(Math.random() * 10000),
      name: formData.get('fullName') || 'New User',
      role: formData.get('role') || 'Worker',
      gender: formData.get('gender') || 'Not specified',
      dob: formData.get('dob') || 'Not specified',
      phone: formData.get('phone') || 'Not provided',
      email: formData.get('email') || 'Not provided',
      fatherName: formData.get('fatherName') || 'N/A',
      motherName: formData.get('motherName') || 'N/A',
      address: formData.get('address') || 'N/A',
      city: formData.get('city') || 'N/A',
      state: formData.get('state') || 'N/A',
      pincode: formData.get('pincode') || 'N/A',
      pastCity: 'N/A (New)',
      predictedCity: formData.get('city') || 'Analyzing...',
      gigType: formData.get('gigType') || 'Unknown',
      workingHours: formData.get('workingHours') || 'Flexible',
      subscriptionPlan: formData.get('subscriptionPlan') || 'Basic',
      earningsDaily: formData.get('earningsDaily') ? `$${formData.get('earningsDaily')}` : '$0',
      earningsMonthly: formData.get('earningsMonthly') ? `$${formData.get('earningsMonthly')}` : '$0',
      earningsTotal: formData.get('earningsTotal') ? `$${formData.get('earningsTotal')}` : '$0',
      status: 'Pending',
      profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      cameraImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    };
    onAddUser(newUser);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 md:space-y-8 pb-12 animate-in fade-in duration-300">
      <header className="flex items-center justify-between mb-2">
        <button onClick={onBack} className="flex items-center gap-2 text-[#A0A0B2] hover:text-white transition-colors font-medium text-sm">
          <ArrowLeft size={16} /> Back
        </button>
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">Add New Application</h2>
        <div className="w-16"></div>
      </header>

      <form className="space-y-6" onSubmit={handleSubmit}>
        
        <div className={SectionClass}>
          <h3 className={SectionHeader}><UserCircle size={20} className="text-[#FF9F43]"/> Personal Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><label className={LabelClass}>Full Name</label><input type="text" name="fullName" required className={InputClass} placeholder="John Doe" /></div>
            <div>
              <label className={LabelClass}>Account Role</label>
              <select name="role" className={InputClass + " appearance-none cursor-not-allowed opacity-90"}>
                <option value="Worker">Gig Worker</option>
                <option value="Admin" disabled>Admin (Insufficient Privileges)</option>
              </select>
            </div>
            <div>
              <label className={LabelClass}>Gender</label>
              <select name="gender" className={InputClass + " appearance-none"}>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
            <div>
              <label className={LabelClass}>Date of Birth</label>
              <div className="relative group">
                <input 
                  type="date" 
                  name="dob" 
                  required 
                  className={InputClass + " [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:hidden cursor-pointer"} 
                  onClick={(e) => (e.target as HTMLInputElement).showPicker && (e.target as HTMLInputElement).showPicker()}
                />
                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A0A0B2] pointer-events-none group-hover:text-[#FF9F43] transition-colors" size={18} />
              </div>
            </div>
            <div><label className={LabelClass}>Phone Number</label><input type="tel" name="phone" required className={InputClass} placeholder="+1 234 567 890" /></div>
            <div><label className={LabelClass}>Email Address</label><input type="email" name="email" required className={InputClass} placeholder="john@example.com" /></div>
          </div>
        </div>

        <div className={SectionClass}>
          <h3 className={SectionHeader}><UsersIcon size={20} className="text-[#FF9F43]"/> Family Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><label className={LabelClass}>Father's Name</label><input type="text" name="fatherName" className={InputClass} /></div>
            <div><label className={LabelClass}>Mother's Name</label><input type="text" name="motherName" className={InputClass} /></div>
          </div>
        </div>

        <div className={SectionClass}>
          <h3 className={SectionHeader}><MapPin size={20} className="text-[#FF9F43]"/> Address</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-3"><label className={LabelClass}>Full Address</label><textarea rows={2} name="address" className={InputClass + " resize-none"} placeholder="Street, landmark..."></textarea></div>
            <div><label className={LabelClass}>City</label><input type="text" name="city" className={InputClass} /></div>
            <div><label className={LabelClass}>State</label><input type="text" name="state" className={InputClass} /></div>
            <div><label className={LabelClass}>Pincode</label><input type="text" name="pincode" className={InputClass} /></div>
          </div>
        </div>

        <div className={SectionClass}>
          <h3 className={SectionHeader}><Briefcase size={20} className="text-[#FF9F43]"/> Work Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className={LabelClass}>Gig Type</label>
              <select name="gigType" className={InputClass + " appearance-none"}>
                <option value="Quick Commerce (Blinkit/Zepto)">Quick Commerce (Blinkit/Zepto)</option>
                <option value="Food Delivery (Zomato/Swiggy)">Food Delivery (Zomato/Swiggy)</option>
                <option value="Ride Hailing (Uber/Ola)">Ride Hailing (Uber/Ola)</option>
                <option value="Parcel Delivery (Dunzo/Porter)">Parcel Delivery (Dunzo/Porter)</option>
                <option value="Home Services (Urban Company)">Home Services (Urban Company)</option>
                <option value="E-commerce (Amazon/Flipkart)">E-commerce (Amazon/Flipkart)</option>
              </select>
            </div>
            <div><label className={LabelClass}>Working Hours Setup</label><input type="text" name="workingHours" className={InputClass} placeholder="e.g. 8 hours/day" /></div>
            <div>
              <label className={LabelClass}>Subscription Plan</label>
              <select name="subscriptionPlan" className={InputClass + " appearance-none"}>
                <option value="Basic">Basic (₹15/wk)</option>
                <option value="Standard">Standard (₹25/wk)</option>
                <option value="Pro">Pro (₹40/wk)</option>
              </select>
            </div>
          </div>
        </div>

        <div className={SectionClass}>
          <h3 className={SectionHeader}><Clock size={20} className="text-[#FF9F43]"/> Projected Earnings</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div><label className={LabelClass}>Daily ($)</label><input type="number" name="earningsDaily" className={InputClass} placeholder="0" /></div>
            <div><label className={LabelClass}>Monthly ($)</label><input type="number" name="earningsMonthly" className={InputClass} placeholder="0" /></div>
            <div><label className={LabelClass}>Total Reference ($)</label><input type="number" name="earningsTotal" className={InputClass} placeholder="0" /></div>
          </div>
        </div>

        <div className={SectionClass}>
          <h3 className={SectionHeader}><UploadCloud size={20} className="text-[#FF9F43]"/> Uploads</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={LabelClass}>Document Upload (ID/Address)</label>
              <div className="border-2 border-dashed border-white/20 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#FF9F43] transition-colors bg-[#13131A]/50">
                <UploadCloud size={32} className="text-[#A0A0B2] mb-3" />
                <p className="text-sm font-medium text-white mb-1">Click to upload or drag & drop</p>
                <p className="text-xs text-[#A0A0B2]">PDF, JPG, PNG (Max 5MB)</p>
              </div>
            </div>
            <div>
              <label className={LabelClass}>Verification Image</label>
              <div className="border-2 border-dashed border-white/20 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#FF9F43] transition-colors bg-[#13131A]/50">
                <Camera size={32} className="text-[#A0A0B2] mb-3" />
                <p className="text-sm font-medium text-white mb-1">Capture photo using camera</p>
                <p className="text-xs text-[#A0A0B2]">Ensure face is clearly visible</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-4 pb-2 z-10 w-full md:w-1/2 ml-auto">
          <button type="button" onClick={onBack} className="flex-1 py-3.5 bg-[#13131A] hover:bg-[#3A3A52] text-white rounded-xl font-bold transition-all shadow-md">
            Cancel
          </button>
          <button type="submit" className="flex-1 py-3.5 bg-[#FF9F43] hover:bg-[#E07B22] text-white rounded-xl font-bold transition-all shadow-[0_4px_15px_rgba(201,106,43,0.3)] hover:-translate-y-0.5">
            Submit Application
          </button>
        </div>
      </form>
    </div>
  );
}
