
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu } from 'lucide-react'

import Sidebar from '../components/Sidebar'
import { useAuth } from '../context/AuthContext'

function DashboardLayout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()

  const { user, loading, isAuthenticated, logout } = useAuth()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const pageTitles = {
    '/': 'Dashboard',
    '/aws-accounts': 'AWS Accounts',
    '/recommendations': 'Recommendations',
    '/scan-history': 'Scan History',
  }

  const currentPage = pageTitles[location.pathname] || 'Workspace'

  const userInitial =
    user?.name?.trim()?.charAt(0).toUpperCase() ||
    user?.email?.charAt(0).toUpperCase() ||
    'U'

  const handleLogout = async () => {
    try {
      setLoggingOut(true)
      await logout()
      navigate('/login', { replace: true })
    } catch (error) {
      console.error('Unable to logout:', error)
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-[#f4f7fc] text-slate-800">

      <Sidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="min-w-0 flex-1">

        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl sm:px-8">

          <div className="flex items-center gap-3">

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-violet-50 hover:text-violet-700 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {currentPage}
              </h2>

              <p className="text-xs text-slate-400">
                Flux / Workspace / {currentPage}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">

            {/* Environment Indicator */}
            <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-emerald-700">
                Development
              </span>
            </div>

            {/* Authentication Controls */}
            {loading ? (
              <span className="text-sm text-slate-400">
                Checking...
              </span>
            ) : isAuthenticated ? (
              <div className="flex items-center gap-2 sm:gap-3">

                {/* User Information */}
                <div className="hidden text-right sm:block">
                  <p className="max-w-36 truncate text-sm font-semibold text-slate-800">
                    {user.name || 'Flux User'}
                  </p>
                  <p className="max-w-36 truncate text-xs text-slate-400">
                    {user.email}
                  </p>
                </div>

                {/* Profile Picture */}
                {user.imageUrl ? (
                  <img
                    src={user.imageUrl}
                    alt="User profile"
                    referrerPolicy="no-referrer"
                    className="h-9 w-9 rounded-full border border-slate-200 object-cover sm:h-10 sm:w-10"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-sm font-bold text-blue-600 sm:h-10 sm:w-10">
                    {userInitial}
                  </div>
                )}

                {/* Logout Button */}
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loggingOut ? 'Signing out...' : 'Logout'}
                </button>

              </div>
            ) : (
              <Link
                to="/login"
                className="flux-button rounded-md border border-[#E88B00] bg-[#FF9900] px-3 py-2.5 text-sm font-semibold text-[#232F3E] shadow-md shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EC7211] hover:shadow-lg hover:shadow-orange-500/30 sm:px-5"
              >
                Sign In →
              </Link>
            )}

          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <div key={location.pathname} className="flux-page-enter">
            {children}
          </div>
        </main>

      </div>
    </div>
  )
}

export default DashboardLayout
