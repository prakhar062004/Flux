
import { useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'

const scanData = [
  {
    id: 'FLX-1004',
    date: '28 Dec 2026',
    time: '10:30 AM',
    resources: 42,
    findings: 8,
    status: 'Completed',
    region: 'ap-south-1',
  },
  {
    id: 'FLX-1003',
    date: '27 Dec 2026',
    time: '04:15 PM',
    resources: 36,
    findings: 5,
    status: 'Completed',
    region: 'us-east-1',
  },
  {
    id: 'FLX-1002',
    date: '26 Dec 2026',
    time: '11:45 AM',
    resources: 28,
    findings: 3,
    status: 'Completed',
    region: 'ap-south-1',
  },
  {
    id: 'FLX-1001',
    date: '25 Dec 2026',
    time: '09:20 AM',
    resources: 0,
    findings: 0,
    status: 'Failed',
    region: 'eu-west-1',
  },
]

function ScanHistory() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const completedScans = scanData.filter(
    (scan) => scan.status === 'Completed'
  ).length

  const filteredScans = scanData.filter((scan) => {
    const matchesFilter =
      filter === 'All' || scan.status === filter

    const matchesSearch =
      scan.id.toLowerCase().includes(search.toLowerCase()) ||
      scan.region.toLowerCase().includes(search.toLowerCase())

    return matchesFilter && matchesSearch
  })

  return (
    <DashboardLayout>

      {/* Page Heading */}
      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-violet-600">
          Activity Center
        </p>

        <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-800">
          Scan History
        </h1>

        <p className="text-sm text-slate-500">
          Monitor previous infrastructure scans and track optimization activity.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <div className="flux-card p-5">
          <p className="mb-3 text-sm font-medium text-slate-500">
            Total Scans
          </p>
          <h2 className="text-3xl font-bold text-slate-800">
            {scanData.length}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Sample scan records
          </p>
        </div>

        <div className="flux-card p-5">
          <p className="mb-3 text-sm font-medium text-emerald-600">
            Successful Scans
          </p>
          <h2 className="text-3xl font-bold text-emerald-600">
            {completedScans}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Completed successfully
          </p>
        </div>

        <div className="flux-card p-5">
          <p className="mb-3 text-sm font-medium text-rose-500">
            Failed Scans
          </p>
          <h2 className="text-3xl font-bold text-rose-600">
            {scanData.length - completedScans}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Require investigation
          </p>
        </div>

        <div className="flux-card p-5">
          <p className="mb-3 text-sm font-medium text-violet-600">
            Resources Scanned
          </p>
          <h2 className="text-3xl font-bold text-violet-700">
            {scanData.reduce((total, scan) => total + scan.resources, 0)}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Across sample scan records
          </p>
        </div>

      </div>

      {/* Scan History Table */}
      <div className="flux-card overflow-hidden">

        {/* Table Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Previous Scans
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              View and search your scan activity.
            </p>
          </div>

          <span className="rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-700">
            Sample Data
          </span>

        </div>

        {/* Search and Filters */}
        <div className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search scan ID or region..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100 md:max-w-sm"
          />

          <div className="flex flex-wrap gap-2">
            {['All', 'Completed', 'Failed'].map((item) => (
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

        {/* Responsive Table */}
        {filteredScans.length > 0 ? (
          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] text-left">

              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Scan ID</th>
                  <th className="px-6 py-4 font-semibold">Date & Time</th>
                  <th className="px-6 py-4 font-semibold">Region</th>
                  <th className="px-6 py-4 font-semibold">Resources</th>
                  <th className="px-6 py-4 font-semibold">Findings</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredScans.map((scan) => (
                  <tr
                    key={scan.id}
                    className="transition-colors duration-200 hover:bg-violet-50/40"
                  >
                    <td className="px-6 py-5">
                      <span className="font-semibold text-violet-700">
                        {scan.id}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <p className="text-sm font-medium text-slate-700">
                        {scan.date}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {scan.time}
                      </p>
                    </td>

                    <td className="px-6 py-5">
                      <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                        {scan.region}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-sm font-semibold text-slate-700">
                      {scan.resources}
                    </td>

                    <td className="px-6 py-5 text-sm font-semibold text-slate-700">
                      {scan.findings}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                          scan.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            scan.status === 'Completed'
                              ? 'bg-emerald-500'
                              : 'bg-rose-500'
                          }`}
                        />
                        {scan.status}
                      </span>
                    </td>
                  </tr>
                ))}

              </tbody>
            </table>

          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="mb-3 text-3xl">🔍</div>
            <h3 className="mb-2 font-semibold text-slate-700">
              No scans found
            </h3>
            <p className="text-sm text-slate-400">
              Try changing your search or status filter.
            </p>
          </div>
        )}

        {/* Table Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 p-5">
          <p className="text-xs text-slate-400">
            Showing {filteredScans.length} of {scanData.length} scans
          </p>

          <p className="text-xs font-medium text-violet-600">
            Flux Scan Monitor
          </p>
        </div>

      </div>

    </DashboardLayout>
  )
}

export default ScanHistory
