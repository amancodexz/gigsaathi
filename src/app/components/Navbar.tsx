import { useState, useRef, useEffect } from 'react';
import { Bell, User, Settings, LogOut, ChevronDown, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface NavbarProps {
  onMenuClick?: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-[#13131A] h-20 flex items-center justify-between px-6 lg:px-8 shrink-0 relative z-30 pt-2 md:pt-0">
      {/* Mobile Menu & Logo */}
      <div className="flex items-center gap-4 md:hidden">
        <button 
          className="p-2 text-[#A0A0B2] hover:text-white transition-colors duration-300 hover:bg-[#FF9F43]/20 rounded-lg"
          onClick={onMenuClick}
        >
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="GigSaathi Logo" className="w-8 h-8 object-contain drop-shadow-[0_0_8px_rgba(255,159,67,0.4)]" />
        </div>
      </div>

      <div className="flex-1 hidden md:block"></div>

      {/* Right side */}
      <div className="flex items-center gap-6">
        <div className="relative" ref={notificationsRef}>
          <button 
            className="relative p-2 text-[#A0A0B2] hover:text-white transition-colors duration-300 hover:bg-[#FF9F43]/20 rounded-full"
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
          >
            <Bell size={22} />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#FF9F43] rounded-full shadow-[0_0_8px_#FF9F43]"></span>
          </button>
          
          {/* Notifications Dropdown */}
          {isNotificationsOpen && (
            <div className="absolute right-0 top-full mt-3 w-80 bg-[#1C1C24] rounded-xl shadow-2xl border border-white/10 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-50">
              <div className="p-4 border-b border-[#13131A] flex items-center justify-between">
                <h3 className="font-bold text-white">Notifications</h3>
                <span className="text-xs font-medium bg-[#FF9F43]/20 text-[#FF9F43] px-2 py-1 rounded-md">2 New</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                <div className="p-4 border-b border-[#13131A]/50 hover:bg-[#13131A] transition-colors cursor-pointer">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                      <User size={14} className="text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">New User Registered</p>
                      <p className="text-xs text-[#A0A0B2] mt-0.5">John Doe just created an account.</p>
                      <p className="text-[10px] text-[#A0A0B2]/70 mt-1">2 mins ago</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 hover:bg-[#13131A] transition-colors cursor-pointer">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <Bell size={14} className="text-green-500" />
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">System Update</p>
                      <p className="text-xs text-[#A0A0B2] mt-0.5">Server maintenance scheduled for 2 AM.</p>
                      <p className="text-[10px] text-[#A0A0B2]/70 mt-1">1 hour ago</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-2 border-t border-[#13131A] bg-[#13131A]/50">
                <button 
                  className="w-full text-center py-2 text-sm font-medium text-[#FF9F43] hover:text-[#FF9F43]/80 transition-colors cursor-pointer"
                  onClick={() => setIsNotificationsOpen(false)}
                >
                  Mark all as read
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="relative border-l border-[#13131A] pl-6" ref={dropdownRef}>
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-3 cursor-pointer group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FF9F43] to-[#E07B22] p-[2px] shadow-[0_0_10px_rgba(201,106,43,0.2)] group-hover:shadow-[0_0_15px_rgba(201,106,43,0.4)] transition-shadow duration-300">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                alt="Admin User" 
                className="w-full h-full rounded-full border-2 border-[#1C1C24] object-cover"
              />
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-white group-hover:text-[#FF9F43] transition-colors duration-300">Admin Name</p>
              <p className="text-xs text-[#A0A0B2] flex items-center gap-1">
                Chief Administrator
                <ChevronDown size={14} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-[#FF9F43]' : ''}`} />
              </p>
            </div>
          </button>

          {/* Profile Dropdown */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-3 w-56 bg-[#1C1C24] rounded-xl shadow-2xl border border-white/10 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-50">
              <div className="p-4 border-b border-[#13131A] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#13131A] flex items-center justify-center p-[2px]">
                   <img 
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                    alt="Current Admin" 
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-white leading-tight">Admin Name</p>
                  <p className="text-xs text-[#A0A0B2]">admin@sahara.com</p>
                </div>
              </div>

              <div className="p-2 space-y-1">
                <button 
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-[#A0A0B2] hover:text-white hover:bg-[#13131A] rounded-lg transition-colors group cursor-pointer"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    navigate('/profile');
                  }}
                >
                  <User size={16} className="group-hover:text-[#FF9F43] transition-colors" />
                  My Profile
                </button>
                <button 
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-[#A0A0B2] hover:text-white hover:bg-[#13131A] rounded-lg transition-colors group cursor-pointer"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    navigate('/settings');
                  }}
                >
                  <Settings size={16} className="group-hover:text-[#FF9F43] transition-colors" />
                  Account Settings
                </button>
              </div>

              <div className="p-2 border-t border-[#13131A] bg-[#13131A]/50">
                <button 
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-red-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors group cursor-pointer"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    if (window.confirm("Are you sure you want to log out?")) {
                      localStorage.removeItem('isAuthenticated');
                      localStorage.removeItem('isVerified');
                      navigate('/login');
                    }
                  }}
                >
                  <LogOut size={16} />
                  Log Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}