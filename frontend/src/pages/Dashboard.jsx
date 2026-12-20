import { useEffect, useState } from 'react'
import { getHealth } from '../api/client'

function Dashboard() {
  const [backendStatus, setBackendStatus] = useState('Checking...')

  useEffect(() => {
    getHealth()
      .then((data) => setBackendStatus(`Connected (${data.status})`))
      .catch(() => setBackendStatus('Could not reach backend'))
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Welcome back, Student</h1>
      <p className="mt-2 text-slate-600">
        Your placement and government exam progress will appear here.
      </p>

      <div className="mt-4 inline-block rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
        Backend status: <span className="font-semibold">{backendStatus}</span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Placement progress</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">0%</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Govt exam progress</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">0%</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Study streak</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">0 days</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard