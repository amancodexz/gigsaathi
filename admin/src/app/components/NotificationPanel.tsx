import { CheckCircle2, DollarSign, FileText } from 'lucide-react';

const notifications = [
  {
    id: 1,
    title: 'System updated successfully',
    time: 'Just now',
    icon: CheckCircle2,
    color: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  {
    id: 2,
    title: 'Payment submitted successfully',
    time: '2 hours ago',
    icon: DollarSign,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  {
    id: 3,
    title: 'New claim received',
    time: '5 hours ago',
    icon: FileText,
    color: 'text-[#C2652A]',
    bgColor: 'bg-[#FEF3E7]'
  }
];

export default function NotificationPanel() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md h-full border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
        <button className="text-sm text-[#FF9F43] hover:text-[#E07B22] transition-colors font-medium">View All</button>
      </div>
      
      <div className="space-y-4">
        {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <div 
              key={notification.id} 
              className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 hover:translate-x-2 transition-all duration-300 cursor-pointer group"
            >
              <div className={`p-2 rounded-lg ${notification.bgColor} ${notification.color} mt-1 shadow-sm`}>
                <Icon size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800 group-hover:text-[#FF9F43] transition-colors">{notification.title}</p>
                <p className="text-xs text-gray-400 mt-1 font-medium">{notification.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}