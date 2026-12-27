
import { Link, useLocation } from 'react-router-dom'

function Sidebar() {
  const location = useLocation()

  const menuItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'AWS Accounts', path: '/aws-accounts' },
    { name: 'Recommendations', path: '/recommendations' },
    { name: 'Scan History', path: '/scan-history' },
  ]

  return (
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 p-6 flex flex-col">

      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-400 mb-10">
        Flux
      </h1>

      {/* Navigation */}
      <nav className="space-y-2 flex-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`block px-4 py-3 rounded-lg transition ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Login Button */}
      <div className="border-t border-slate-800 pt-6 mt-6">
        <Link
          to="/login"
          className={`block px-4 py-3 rounded-lg text-center font-medium transition ${
            location.pathname === '/login'
              ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
              : 'border border-blue-500/30 text-blue-400 hover:bg-blue-500/10'
          }`}
        >
          Sign In →
        </Link>
      </div>

    </aside>
  )
}

export default Sidebar
