import StatsCards from "../components/StatsCards";
import ChartSection from "../components/ChartSection";
import NotificationPanel from "../components/NotificationPanel";
import ClaimsTable from "../components/ClaimsTable";
import QuickActions from "../components/QuickActions";


export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6 md:space-y-8 pb-12">
      <header className="animate-in fade-in slide-in-from-top-4 duration-500 flex items-center gap-4">

        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Admin Dashboard</h2>
          <p className="text-[#A0A0B2] mt-1 md:mt-2 text-sm md:text-base font-medium">Real-time admin control</p>
        </div>
      </header>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150 fill-mode-both">
        <StatsCards />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 fill-mode-both">
        <div className="lg:col-span-2">
          <ChartSection />
        </div>
        <div className="lg:col-span-1 flex flex-col gap-6">
          <QuickActions />
          <NotificationPanel />
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500 fill-mode-both">
        <ClaimsTable />
      </div>
    </div>
  );
}
