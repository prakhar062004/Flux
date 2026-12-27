
function StatCard({ title, value, description }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <p className="text-sm text-slate-400 mb-3">
        {title}
      </p>

      <h2 className="text-3xl font-bold text-white mb-2">
        {value}
      </h2>

      <p className="text-sm text-slate-500">
        {description}
      </p>
    </div>
  )
}

export default StatCard
