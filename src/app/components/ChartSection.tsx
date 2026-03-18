import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Renewed', value: 400 },
  { name: 'Active', value: 1250 },
  { name: 'Expiring', value: 300 },
  { name: 'Cancelled', value: 150 },
  { name: 'Lapsed', value: 200 },
  { name: 'Under Review', value: 450 },
  { name: 'Approved', value: 800 },
];

export default function ChartSection() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm h-full flex flex-col hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Policies by Status</h3>
      </div>
      
      <div className="flex-1 min-h-[300px] w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} opacity={0.5} />
            <XAxis 
              dataKey="name" 
              tick={{ fill: '#6B7280', fontSize: 12 }} 
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis 
              tick={{ fill: '#6B7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dx={-10}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(201, 106, 43, 0.05)', radius: 4 }}
              contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #E5E7EB', borderRadius: '8px', color: '#111827', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              itemStyle={{ color: '#111827', fontWeight: 'bold' }}
              labelStyle={{ color: '#6B7280', marginBottom: '8px' }}
            />
            <Bar dataKey="value" radius={[10, 10, 10, 10]} animationDuration={1500}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.name === 'Active' ? 'url(#colorOrange)' : '#D1D5DB'} 
                  className="transition-all duration-300 hover:opacity-80"
                />
              ))}
            </Bar>
            <defs>
              <linearGradient id="colorOrange" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF9F43" stopOpacity={1}/>
                <stop offset="95%" stopColor="#E07B22" stopOpacity={1}/>
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
