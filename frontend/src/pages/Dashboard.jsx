import { useEffect, useState } from 'react'
import { getDashboardSummary } from '../api/client'

function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getDashboardSummary()
      .then(setSummary)
      .catch(() => setError('Could not load your dashboard.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <p className="text-slate-500">Loading your dashboard...</p>
  }

  if (error) {
    return <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Welcome back, Student</h1>
      <p className="mt-2 text-slate-600">Here's where your placement prep stands right now.</p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Placement progress"
          value={`${summary.placement_progress_percent}%`}
          detail={`${summary.dsa_solved_count} of ${summary.dsa_total_count} problems solved`}
        />
        <StatCard
          label="Mock tests taken"
          value={summary.mock_tests_taken}
          detail={
            summary.average_mock_score != null
              ? `Avg score ${summary.average_mock_score}%`
              : 'No attempts yet'
          }
        />
        <StatCard
          label="Applications tracked"
          value={summary.applications_count}
          detail="Across all companies"
        />
        <StatCard
          label="Study streak"
          value={`${summary.current_streak} days`}
          detail={`Longest: ${summary.longest_streak} days`}
          highlight
        />
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Recent Activity</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {summary.recent_activity.map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-sm">
              <span className="h-2 w-2 flex-shrink-0 rounded-full bg-violet-500" />
              <span className="font-medium text-slate-800">{item.label}:</span>
              <span className="text-slate-600">{item.detail}</span>
            </li>
          ))}
          {summary.recent_activity.length === 0 && (
            <p className="text-sm text-slate-400">
              No activity yet. Solve a problem or take a mock test to see it here.
            </p>
          )}
        </ul>
      </div>
    </div>
  )
}

function StatCard({ label, value, detail, highlight }) {
  return (
    <div
      className={`rounded-2xl border p-6 shadow-sm ${
        highlight ? 'border-violet-200 bg-violet-50' : 'border-slate-200 bg-white'
      }`}
    >
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{detail}</p>
    </div>
  )
}

export default Dashboard