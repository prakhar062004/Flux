
import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      <Sidebar />

      <div className="flex-1 min-w-0">

        {/* Top Header */}
        <header className="h-20 px-8 flex items-center justify-between border-b border-slate-800 bg-slate-950">

          <div>
            <p className="text-sm text-slate-400">
              Cloud Cost Optimization
            </p>
          </div>

          <Link
            to="/login"
            className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium text-sm hover:opacity-90 transition"
          >
            Sign In →
          </Link>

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
