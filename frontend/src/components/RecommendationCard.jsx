
function RecommendationCard({ title, description, severity, savings }) {
  const severityStyles = {
    High: 'bg-red-500/10 text-red-400',
    Medium: 'bg-yellow-500/10 text-yellow-400',
    Low: 'bg-blue-500/10 text-blue-400',
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h3 className="text-white font-semibold">
          {title}
        </h3>

        <span className={`text-xs px-3 py-1 rounded-full ${severityStyles[severity] || severityStyles.Low}`}>
          {severity}
        </span>
      </div>

      <p className="text-sm text-slate-400 mb-4">
        {description}
      </p>

      <p className="text-sm text-green-400 font-medium">
        Potential savings: {savings}
      </p>
    </div>
  )
}

export default RecommendationCard
