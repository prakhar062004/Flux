
import { NavLink } from 'react-router-dom'

const menuItems = [
  { name: 'Dashboard', path: '/', icon: '◫' },
  { name: 'AWS Accounts', path: '/aws-accounts', icon: '☁' },
  { name: 'Recommendations', path: '/recommendations', icon: '✧' },
  { name: 'Scan History', path: '/scan-history', icon: '◷' },
]

function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 flex-col border-r border-slate-200 bg-white p-5">

      {/* Futuristic Flux Logo */}
      <div className="mb-12 flex items-center gap-3 px-2">

        <div className="group relative flex h-12 w-12 items-center justify-center">

          {/* Outer Glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 opacity-35 blur-lg transition-all duration-500 group-hover:scale-125 group-hover:opacity-80" />

          {/* Logo Background */}
          <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-[#ede9fe] via-[#e0f2fe] to-[#ccfbf1] shadow-lg shadow-violet-200/60 transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-violet-300/70">

            {/* Rotating Dotted Orbital Ring */}
            <div
              className="absolute h-10 w-10 animate-spin rounded-full border-2 border-dashed border-violet-600/80"
              style={{ animationDuration: '8s' }}
            />

            {/* Flux F Symbol */}
            <span className="relative z-10 bg-gradient-to-br from-violet-700 via-indigo-600 to-cyan-600 bg-clip-text text-3xl font-black italic text-transparent">
              F
            </span>

            {/* Glowing Spark */}
            <span className="absolute right-2 top-1 h-1.5 w-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_#06b6d4]" />

          </div>
        </div>

        {/* Brand Name */}
        <div>
          <h1 className="bg-gradient-to-r from-violet-700 via-indigo-600 to-cyan-600 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
            Flux
          </h1>

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Cloud Intelligence
          </p>
        </div>

      </div>

      {/* Navigation Label */}
      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
        Workspace
      </p>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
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

                <span
                  className={`text-xl transition-transform duration-300 group-hover:scale-110 ${
                    isActive ? 'text-violet-600' : 'text-slate-400'
                  }`}
                >
                  {item.icon}
                </span>

                {item.name}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Workspace Information */}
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
  )
}

export default Sidebar
