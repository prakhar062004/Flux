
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
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 p-6">
      <h1 className="text-2xl font-bold text-blue-400 mb-10">
        Flux
      </h1>

      <nav className="space-y-2">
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
    </aside>
  )
}

export default Sidebar
