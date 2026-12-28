
function StatCard({ title, value, description }) {
  return (
    <div className="flux-card group relative overflow-hidden p-6">

      {/* Decorative accent */}
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-violet-100/70 blur-2xl transition-all duration-300 group-hover:scale-150" />

      <div className="relative z-10">
        <p className="mb-4 text-sm font-medium text-slate-500">
          {title}
        </p>

        <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-800 transition-colors duration-300 group-hover:text-violet-700">
          {value}
        </h2>

        <p className="text-xs text-slate-400">
          {description}
        </p>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />

    </div>
  )
}

export default StatCard
