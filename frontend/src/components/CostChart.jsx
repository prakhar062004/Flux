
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
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h2 className="text-lg font-semibold text-white mb-6">
        Monthly AWS Cost Trend
      </h2>

      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={costData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

            <XAxis
              dataKey="month"
              stroke="#94a3b8"
            />

            <YAxis
              stroke="#94a3b8"
              tickFormatter={(value) => `$${value}`}
            />

            <Tooltip
              formatter={(value) => [`$${value}`, 'AWS Cost']}
            />

            <Line
              type="monotone"
              dataKey="cost"
              stroke="#38bdf8"
              strokeWidth={3}
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default CostChart
