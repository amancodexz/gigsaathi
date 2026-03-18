import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Renewed", value: 320, color: "#FEF3E7" },
  { name: "Active", value: 450, color: "#FDE8D5" },
  { name: "Expiring", value: 380, color: "#F4D4BC" },
  { name: "Cancelled", value: 320, color: "#D89A63", striped: true },
  { name: "Lapsed", value: 480, color: "#C2652A", striped: true },
  { name: "Under Review", value: 520, color: "#A0541F" },
  { name: "Approved", value: 580, color: "#8C3C3C" },
];

// Custom Bar Shape Component
const RoundedBar = (props: any) => {
  const { fill, x, y, width, height, striped } = props;
  
  return (
    <g>
      <defs>
        {striped && (
          <pattern
            id={`stripe-${x}-${y}`}
            patternUnits="userSpaceOnUse"
            width="8"
            height="8"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="8"
              stroke="#ffffff"
              strokeWidth="3"
              opacity="0.3"
            />
          </pattern>
        )}
      </defs>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={striped ? `url(#stripe-${x}-${y})` : fill}
        rx={12}
        ry={12}
        style={{ filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.08))' }}
      />
      {striped && (
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill={fill}
          rx={12}
          ry={12}
          opacity={0.4}
        />
      )}
    </g>
  );
};

export default function PoliciesChart() {
  return (
    <div className="p-8 rounded-3xl bg-white/90 backdrop-blur-md shadow-sm border border-gray-100/50">
      <div className="mb-2">
        <h3 className="text-2xl font-bold text-gray-900">Policies by status</h3>
        <p className="text-sm text-gray-500 mt-1">Manage all your policies easily</p>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data} margin={{ top: 20, right: 20, left: -10, bottom: 40 }}>
          <CartesianGrid strokeDasharray="0" stroke="transparent" />
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#9CA3AF', fontSize: 13, angle: -15, textAnchor: 'end' }}
            dy={10}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#9CA3AF', fontSize: 12 }}
            domain={[0, 600]}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.98)',
              border: 'none',
              borderRadius: '16px',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.12)',
              padding: '12px 16px',
            }}
            cursor={{ fill: 'transparent' }}
          />
          <Bar 
            dataKey="value" 
            shape={(props: any) => {
              const dataPoint = data.find(d => d.name === props.payload.name);
              return <RoundedBar {...props} fill={dataPoint?.color} striped={dataPoint?.striped} />;
            }}
            maxBarSize={60}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}