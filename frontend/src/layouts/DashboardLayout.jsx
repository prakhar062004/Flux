
import { Link, useLocation } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

function DashboardLayout({ children }) {
  const location = useLocation()

  const pageTitles = {
    '/': 'Dashboard',
    '/aws-accounts': 'AWS Accounts',
    '/recommendations': 'Recommendations',
    '/scan-history': 'Scan History',
  }

  const currentPage = pageTitles[location.pathname] || 'Workspace'

  return (
    <div className="flex min-h-screen bg-[#f4f7fc] text-slate-800">

      <Sidebar />

      <div className="min-w-0 flex-1">

        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-8 backdrop-blur-xl">

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              {currentPage}
            </h2>

            <p className="text-xs text-slate-400">
              Flux / Workspace / {currentPage}
            </p>
          </div>

          <div className="flex items-center gap-4">

            {/* Environment indicator */}
            <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-emerald-700">
                Development
              </span>
            </div>

            {/* Sign In */}
            <Link
              to="/login"
              className="flux-button rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 hover:shadow-blue-500/30"
            >
              Sign In →
            </Link>

            {/* Profile placeholder */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-blue-50 font-bold text-blue-600">
              G
            </div>

          </div>
        </header>

        {/* Page Content */}
        <main className="p-8">
          {children}
        </main>

      </div>
    </div>
  )
}

export default DashboardLayout
