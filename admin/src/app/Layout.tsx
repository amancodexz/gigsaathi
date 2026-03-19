import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

export type SidebarContextType = {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
};

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#1C1C24] text-white flex font-['Inter'] relative overflow-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      {/* Main Content Wrapper - Floating Rounded Box */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden w-full p-0 md:py-3 md:pr-3">
        <div className="flex-1 flex flex-col bg-[#13131A] md:rounded-l-[32px] md:rounded-r-3xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] relative w-full h-full border border-white/5">
          <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
          
          {/* Scrollable Dashboard Area */}
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar">
            <Outlet context={{ isSidebarOpen, setIsSidebarOpen }} />
          </main>
        </div>
      </div>
    </div>
  );
}
