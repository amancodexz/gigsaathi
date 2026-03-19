import { User, Mail, Phone, MapPin, Calendar, Award, Bell, LogOut } from "lucide-react";

export default function AdminProfile() {
  return (
    <div className="p-8 rounded-3xl bg-white/90 backdrop-blur-md shadow-sm border border-gray-100/50">
      {/* Profile Header */}
      <div className="flex items-start gap-6 mb-8 pb-8 border-b border-gray-100">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#C2652A] to-[#8C3C3C] flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-3xl">SM</span>
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">Sarah Mitchell</h2>
          <p className="text-gray-500 mt-1">System Administrator</p>
          <div className="flex items-center gap-2 mt-3">
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
              Active
            </span>
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#FEF3E7] text-[#C2652A] border border-[#F4D4BC]">
              Premium Member
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-200">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-3 rounded-xl bg-[#FEF3E7] hover:bg-[#FDE8D5] transition-colors border border-[#F4D4BC]">
            <LogOut className="w-5 h-5 text-[#C2652A]" />
          </button>
        </div>
      </div>

      {/* Contact Information */}
      <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br from-white to-gray-50/50 border border-gray-100">
            <div className="p-2.5 rounded-xl bg-[#FEF3E7]">
              <Mail className="w-5 h-5 text-[#C2652A]" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Email</p>
              <p className="text-sm font-semibold text-gray-900">sarah.mitchell@company.com</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br from-white to-gray-50/50 border border-gray-100">
            <div className="p-2.5 rounded-xl bg-[#FEF3E7]">
              <Phone className="w-5 h-5 text-[#C2652A]" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Phone</p>
              <p className="text-sm font-semibold text-gray-900">+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br from-white to-gray-50/50 border border-gray-100">
            <div className="p-2.5 rounded-xl bg-[#FEF3E7]">
              <MapPin className="w-5 h-5 text-[#C2652A]" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Location</p>
              <p className="text-sm font-semibold text-gray-900">San Francisco, CA</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br from-white to-gray-50/50 border border-gray-100">
            <div className="p-2.5 rounded-xl bg-[#FEF3E7]">
              <Calendar className="w-5 h-5 text-[#C2652A]" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Joined</p>
              <p className="text-sm font-semibold text-gray-900">January 2024</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Performance</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-5 rounded-2xl bg-gradient-to-br from-[#FEF3E7] to-white border border-[#F4D4BC]">
            <p className="text-3xl font-bold text-[#C2652A]">156</p>
            <p className="text-sm text-gray-600 mt-1">Claims Processed</p>
          </div>
          <div className="text-center p-5 rounded-2xl bg-gradient-to-br from-[#FEF3E7] to-white border border-[#F4D4BC]">
            <p className="text-3xl font-bold text-[#8C3C3C]">98.5%</p>
            <p className="text-sm text-gray-600 mt-1">Accuracy Rate</p>
          </div>
          <div className="text-center p-5 rounded-2xl bg-gradient-to-br from-[#FEF3E7] to-white border border-[#F4D4BC]">
            <p className="text-3xl font-bold text-[#78706A]">24</p>
            <p className="text-sm text-gray-600 mt-1">Team Members</p>
          </div>
        </div>
      </div>

      {/* Permissions & Roles */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Permissions & Access</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-br from-white to-gray-50/50 border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-50">
                <Award className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Full Admin Access</p>
                <p className="text-xs text-gray-500">All system privileges</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-green-600">Enabled</span>
          </div>
          <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-br from-white to-gray-50/50 border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#FEF3E7]">
                <User className="w-4 h-4 text-[#C2652A]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">User Management</p>
                <p className="text-xs text-gray-500">Create, edit, and delete users</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-green-600">Enabled</span>
          </div>
          <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-br from-white to-gray-50/50 border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-50">
                <Mail className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Claims Processing</p>
                <p className="text-xs text-gray-500">Approve and manage claims</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-green-600">Enabled</span>
          </div>
        </div>
      </div>
    </div>
  );
}
