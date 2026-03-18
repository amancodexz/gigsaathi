import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Shield, FileText, AlertTriangle, BarChart3, X } from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Users', path: '/users', icon: Users },
  { name: 'Policies', path: '/policies', icon: Shield },
  { name: 'Claims', path: '/claims', icon: FileText },
  { name: 'Fraud Detection', path: '/fraud', icon: AlertTriangle },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-50 md:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}
      
      <div className={`fixed md:static inset-y-0 left-0 md:bg-transparent bg-[#1C1C24] w-64 h-screen flex-col shrink-0 z-[100] md:z-auto transition-transform duration-300 md:translate-x-0 flex ${isOpen ? 'translate-x-0 shadow-2xl md:shadow-none' : '-translate-x-full'}`}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="GigSaathi Logo" className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(255,159,67,0.4)]" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#FF9F43] to-[#E07B22] bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,159,67,0.3)]">
              GigSaathi
            </h1>
          </div>
          <button 
            className="md:hidden p-1 text-[#A0A0B2] hover:text-white transition-colors duration-300 hover:bg-[#FF9F43]/20 rounded-lg"
            onClick={onClose}
          >
            <X size={24} />
          </button>
        </div>
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 overflow-hidden ${
                isActive 
                  ? 'bg-gradient-to-r from-[#FF9F43]/20 to-transparent text-[#FF9F43] shadow-[inset_4px_0_0_0_#FF9F43]' 
                  : 'text-[#A0A0B2] hover:bg-[#FF9F43]/10 hover:text-white hover:pl-6'
              }`}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#FF9F43] shadow-[0_0_15px_rgba(201,106,43,0.8)] rounded-r-full"></div>
                  )}
                  <Icon size={20} />
                  <span className="font-medium">{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
    </>
  );
}
