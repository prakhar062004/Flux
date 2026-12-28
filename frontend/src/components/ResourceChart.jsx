
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const resourceData = [
  { name: 'EC2', resources: 12 },
  { name: 'EBS', resources: 18 },
  { name: 'Elastic IP', resources: 5 },
  { name: 'Snapshots', resources: 9 },
]

function ResourceChart() {
  return (
    <div className="flux-card p-6">
      <h2 className="mb-2 text-lg font-semibold text-slate-800">
        AWS Resource Distribution
      </h2>

      <p className="mb-6 text-sm text-slate-400">
        Resource breakdown by category
      </p>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={resourceData} barSize={38}>
            <defs>
              <linearGradient id="resourceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 6"
              vertical={false}
              stroke="#E9EAF2"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94A3B8', fontSize: 12 }}
            />

            <Tooltip
              cursor={{ fill: '#F5F3FF' }}
              contentStyle={{
                background: '#FFFFFF',
                border: '1px solid #E9D5FF',
                borderRadius: '12px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
              }}
              itemStyle={{ color: '#7C3AED', fontWeight: 600 }}
            />

            <Bar
              dataKey="resources"
              name="Resources"
              fill="url(#resourceGradient)"
              radius={[8, 8, 0, 0]}
              animationDuration={1200}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ResourceChart
