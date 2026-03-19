import AdminProfile from "../components/AdminProfile";

export default function Profile() {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-[#A0A0B2]">
          My Profile
        </h1>
        <p className="text-[#A0A0B2] mt-2 text-sm max-w-2xl">
          View and manage your account details and performance metrics.
        </p>
      </div>
      <AdminProfile />
    </div>
  );
}
