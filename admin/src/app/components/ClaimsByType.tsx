const claimTypes = [
  { type: "Auto Insurance", count: 156, color: "bg-[#FEF3E7]" },
  { type: "Health Insurance", count: 234, color: "bg-[#F4D4BC]" },
  { type: "Home Insurance", count: 98, color: "bg-[#C2652A]" },
  { type: "Life Insurance", count: 67, color: "bg-[#8C3C3C]" },
];

export default function ClaimsByType() {
  const maxCount = Math.max(...claimTypes.map(c => c.count));
  
  return (
    <div className="p-8 rounded-3xl bg-white/90 backdrop-blur-md shadow-sm border border-gray-100/50">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-900">Claims by Type</h3>
        <p className="text-sm text-gray-500 mt-1">Track claims by type easily</p>
      </div>
      <div className="space-y-5">
        {claimTypes.map((claim, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{claim.type}</span>
              <span className="text-sm font-bold text-gray-900">{claim.count}</span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${claim.color} rounded-full transition-all duration-500`}
                style={{ width: `${(claim.count / maxCount) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}