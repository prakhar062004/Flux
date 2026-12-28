
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const costData = [
  { month: 'Jan', cost: 120 },
  { month: 'Feb', cost: 145 },
  { month: 'Mar', cost: 110 },
  { month: 'Apr', cost: 180 },
  { month: 'May', cost: 155 },
  { month: 'Jun', cost: 130 },
]

function CostChart() {
  return (
    <div className="flux-card p-6">
      <h2 className="mb-2 text-lg font-semibold text-slate-800">
        Monthly AWS Cost Trend
      </h2>

      <p className="mb-6 text-sm text-slate-400">
        Illustrative monthly spending overview
      </p>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={costData}>
            <defs>
              <linearGradient id="costGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#14B8A6" />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 6"
              vertical={false}
              stroke="#E9EAF2"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94A3B8', fontSize: 12 }}
              tickFormatter={(value) => `$${value}`}
            />

            <Tooltip
              formatter={(value) => [`$${value}`, 'Illustrative Cost']}
              contentStyle={{
                background: '#FFFFFF',
                border: '1px solid #CCFBF1',
                borderRadius: '12px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
              }}
            />

            <Line
              type="monotone"
              dataKey="cost"
              name="Monthly Cost"
              stroke="url(#costGradient)"
              strokeWidth={3}
              dot={{
                r: 4,
                fill: '#8B5CF6',
                stroke: '#FFFFFF',
                strokeWidth: 2,
              }}
              activeDot={{
                r: 7,
                fill: '#14B8A6',
                stroke: '#FFFFFF',
                strokeWidth: 3,
              }}
              animationDuration={1400}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default CostChart
