
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Cloud,
  Lightbulb,
  History,
  X,
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'AWS Accounts', path: '/aws-accounts', icon: Cloud },
  { name: 'Recommendations', path: '/recommendations', icon: Lightbulb },
  { name: 'Scan History', path: '/scan-history', icon: History },
]

function Sidebar({ isOpen = false, onClose = () => {} }) {
  return (
    <>
      {/* Mobile Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isOpen
            ? 'visible opacity-100'
            : 'invisible opacity-0 pointer-events-none'
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex min-h-screen w-72 shrink-0 flex-col border-r border-slate-200 bg-white p-5 shadow-2xl transition-transform duration-300 ease-in-out lg:sticky lg:top-0 lg:z-30 lg:h-screen lg:min-h-screen lg:w-64 lg:translate-x-0 lg:shadow-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >

        {/* Logo and Mobile Close Button */}
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-3 px-2">

            <div className="group relative flex h-12 w-12 items-center justify-center">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 opacity-35 blur-lg transition-all duration-500 group-hover:scale-125 group-hover:opacity-80" />

              <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-[#ede9fe] via-[#e0f2fe] to-[#ccfbf1] shadow-lg shadow-violet-200/60 transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-violet-300/70">

                <div
                  className="absolute h-10 w-10 animate-spin rounded-full border-2 border-dashed border-violet-600/80"
                  style={{ animationDuration: '8s' }}
                />

                <span className="relative z-10 bg-gradient-to-br from-violet-700 via-indigo-600 to-cyan-600 bg-clip-text text-3xl font-black italic text-transparent">
                  F
                </span>

                <span className="absolute right-2 top-1 h-1.5 w-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_#06b6d4]" />
              </div>
            </div>

            <div>
              <h1 className="bg-gradient-to-r from-violet-700 via-indigo-600 to-cyan-600 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
                Flux
              </h1>

              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Cloud Intelligence
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-violet-50 hover:text-violet-700 lg:hidden"
            aria-label="Close navigation menu"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation Label */}
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Workspace
        </p>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 overflow-hidden rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-violet-50 text-violet-700 shadow-sm'
                      : 'text-slate-500 hover:translate-x-1 hover:bg-slate-50 hover:text-violet-600'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute left-0 top-2 h-7 w-1 rounded-r-full bg-violet-600" />
                    )}

                    <Icon
                      size={20}
                      strokeWidth={isActive ? 2.4 : 1.8}
                      className={`transition-all duration-300 group-hover:scale-110 ${
                        isActive ? 'text-violet-600' : 'text-slate-400'
                      }`}
                    />

                    {item.name}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* Workspace Information */}
        <div className="mt-8 rounded-xl border border-violet-100 bg-gradient-to-br from-violet-50 to-cyan-50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />

            <p className="text-xs font-semibold text-slate-700">
              Flux Workspace
            </p>
          </div>

          <p className="text-xs leading-relaxed text-slate-500">
            Your cloud optimization workspace is ready.
          </p>
        </div>

      </aside>
    </>
  )
}

export default Sidebar
