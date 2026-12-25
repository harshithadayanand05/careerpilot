import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: '🏠', end: true },
  { to: '/dashboard/profile', label: 'Profile', icon: '👤' },
  { to: '/dashboard/placements', label: 'Placement Hub', icon: '💼' },
  { to: '/dashboard/govt-jobs', label: 'Govt Job Hub', icon: '🏛️' },
  { to: '/dashboard/learning', label: 'Learning Centre', icon: '📚' },
  { to: '/dashboard/assistant', label: 'AI Assistant', icon: '🤖' },
  { to: '/dashboard/planner', label: 'Study Planner', icon: '🗓️' },
  { to: '/dashboard/mock-tests', label: 'Mock Tests', icon: '📊' },
  { to: '/dashboard/opportunities', label: 'Opportunities', icon: '📌' },
  { to: '/dashboard/settings', label: 'Settings', icon: '⚙️' },
]

function DashboardLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="flex w-64 flex-col bg-slate-900 px-4 py-6">
        <a href="/" className="mb-8 flex items-center gap-2 px-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 text-lg font-bold text-white">
            C
          </span>
          <span className="text-xl font-bold text-white">CareerPilot</span>
        </a>

        <nav className="flex flex-1 flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mb-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          <span>🚪</span>
          <span>Log out</span>
        </button>

        <div className="rounded-lg bg-slate-800 px-3 py-3">
          <p className="text-xs font-medium text-slate-400">Logged in as</p>
          <p className="truncate text-sm font-semibold text-white">Student Name</p>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout