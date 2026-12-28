
import { useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import RecommendationCard from '../components/RecommendationCard'

const recommendations = [
  {
    id: 1,
    title: 'Unattached EBS Volume',
    description:
      'An EBS volume is not attached to any EC2 instance. Review whether it is still required.',
    severity: 'High',
    category: 'Storage',
    savings: 'Not calculated',
  },
  {
    id: 2,
    title: 'Unused Elastic IP',
    description:
      'An Elastic IP address may not be associated with a running EC2 instance.',
    severity: 'Medium',
    category: 'Networking',
    savings: 'Not calculated',
  },
  {
    id: 3,
    title: 'Underutilized EC2 Instance',
    description:
      'An EC2 instance may have consistently low CPU utilization. Review CloudWatch metrics.',
    severity: 'Low',
    category: 'Compute',
    savings: 'Not calculated',
  },
  {
    id: 4,
    title: 'Old EBS Snapshot',
    description:
      'An older EBS snapshot may no longer be required. Review its retention requirements.',
    severity: 'Medium',
    category: 'Storage',
    savings: 'Not calculated',
  },
]

function Recommendations() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filteredRecommendations = recommendations.filter((item) => {
    const matchesFilter =
      filter === 'All' || item.severity === filter

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const severityCount = (severity) =>
    recommendations.filter((item) => item.severity === severity).length

  return (
    <DashboardLayout>

      {/* Page Heading */}
      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-violet-600">
          Cloud Optimization Center
        </p>

        <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-800">
          Recommendations
        </h1>

        <p className="text-sm text-slate-500">
          Discover opportunities to improve your AWS infrastructure and reduce unnecessary costs.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <div className="flux-card p-5">
          <p className="mb-3 text-sm font-medium text-slate-500">
            Total Findings
          </p>
          <h2 className="text-3xl font-bold text-slate-800">
            {recommendations.length}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Sample recommendations
          </p>
        </div>

        <div className="flux-card p-5">
          <p className="mb-3 text-sm font-medium text-rose-500">
            High Priority
          </p>
          <h2 className="text-3xl font-bold text-rose-600">
            {severityCount('High')}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Requires careful review
          </p>
        </div>

        <div className="flux-card p-5">
          <p className="mb-3 text-sm font-medium text-amber-600">
            Medium Priority
          </p>
          <h2 className="text-3xl font-bold text-amber-600">
            {severityCount('Medium')}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Optimization opportunities
          </p>
        </div>

        <div className="flux-card p-5">
          <p className="mb-3 text-sm font-medium text-teal-600">
            Low Priority
          </p>
          <h2 className="text-3xl font-bold text-teal-600">
            {severityCount('Low')}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Review when convenient
          </p>
        </div>

      </div>

      {/* Findings Section */}
      <div className="flux-card p-6">

        {/* Section Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Optimization Findings
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Review and investigate detected opportunities.
            </p>
          </div>

          <span className="rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-700">
            Sample Data
          </span>

        </div>

        {/* Search and Filter */}
        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="w-full lg:max-w-sm">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recommendations..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'High', 'Medium', 'Low'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  filter === item
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-200'
                    : 'border border-slate-200 bg-white text-slate-500 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

        </div>

        {/* Recommendation Cards */}
        {filteredRecommendations.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

            {filteredRecommendations.map((item) => (
              <div key={item.id} className="relative">

                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {item.category}
                  </span>

                  <span className="text-xs font-medium text-slate-400">
                    Finding #{item.id}
                  </span>
                </div>

                <RecommendationCard
                  title={item.title}
                  description={item.description}
                  severity={item.severity}
                  savings={item.savings}
                />

              </div>
            ))}

          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-12 text-center">
            <div className="mb-3 text-3xl">🔍</div>
            <h3 className="mb-2 font-semibold text-slate-700">
              No recommendations found
            </h3>
            <p className="text-sm text-slate-400">
              Try another search term or severity filter.
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <p className="text-xs text-slate-400">
            Showing {filteredRecommendations.length} of {recommendations.length} findings
          </p>

          <p className="text-xs font-medium text-violet-600">
            Powered by Flux Optimization Engine
          </p>
        </div>

      </div>

    </DashboardLayout>
  )
}

export default Recommendations
