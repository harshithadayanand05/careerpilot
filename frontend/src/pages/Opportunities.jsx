import { useEffect, useState } from 'react'
import {
  getOpportunities,
  createOpportunity,
  deleteOpportunity,
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from '../api/client'

const STATUSES = ['Interested', 'Applied', 'Assessment', 'Interview', 'Selected', 'Rejected']

const emptyForm = {
  organization_name: '',
  post_name: '',
  educational_qualification: '',
  min_cgpa: '',
  selection_process: '',
  employment_type: 'permanent',
  application_open_date: '',
  application_close_date: '',
  official_notification_link: '',
  official_application_link: '',
}

function Opportunities() {
  const [opportunities, setOpportunities] = useState([])
  const [applications, setApplications] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadAll()
  }, [])

  function loadAll() {
    setLoading(true)
    Promise.all([getOpportunities(), getApplications()])
      .then(([opps, apps]) => {
        setOpportunities(opps)
        setApplications(apps)
      })
      .catch(() => setError('Could not load opportunities.'))
      .finally(() => setLoading(false))
  }

  function trackedOpportunityIds() {
    return new Set(applications.map((a) => a.opportunity.id))
  }

  async function handleCreateOpportunity(e) {
    e.preventDefault()
    try {
      const payload = {
        ...form,
        min_cgpa: form.min_cgpa === '' ? null : Number(form.min_cgpa),
        application_open_date: form.application_open_date || null,
        application_close_date: form.application_close_date || null,
      }
      const newOpp = await createOpportunity(payload)
      setOpportunities((prev) => [newOpp, ...prev])
      setForm(emptyForm)
      setShowForm(false)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleTrack(opportunityId) {
    try {
      const newApp = await createApplication({ opportunity_id: opportunityId, status: 'Interested' })
      setApplications((prev) => [newApp, ...prev])
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleStatusChange(application, newStatus) {
    const updated = await updateApplication(application.id, { status: newStatus })
    setApplications((prev) => prev.map((a) => (a.id === updated.id ? updated : a)))
  }

  async function handleUntrack(applicationId) {
    await deleteApplication(applicationId)
    setApplications((prev) => prev.filter((a) => a.id !== applicationId))
  }

  async function handleDeleteOpportunity(id) {
    await deleteOpportunity(id)
    setOpportunities((prev) => prev.filter((o) => o.id !== id))
    setApplications((prev) => prev.filter((a) => a.opportunity.id !== id))
  }

  if (loading) {
    return <p className="text-slate-500">Loading opportunities...</p>
  }

  const tracked = trackedOpportunityIds()

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Opportunity Tracker</h1>
          <p className="mt-1 text-slate-600">Track placement drives from Interested to Selected.</p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow transition hover:opacity-90"
        >
          {showForm ? 'Cancel' : '+ Add Opportunity'}
        </button>
      </div>

      {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      {showForm && (
        <form
          onSubmit={handleCreateOpportunity}
          className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2"
        >
          <input
            placeholder="Company / Organization"
            required
            value={form.organization_name}
            onChange={(e) => setForm({ ...form, organization_name: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            placeholder="Post name (e.g. SDE, Ninja)"
            value={form.post_name}
            onChange={(e) => setForm({ ...form, post_name: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            placeholder="Min CGPA"
            type="number"
            step="0.1"
            value={form.min_cgpa}
            onChange={(e) => setForm({ ...form, min_cgpa: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <select
            value={form.employment_type}
            onChange={(e) => setForm({ ...form, employment_type: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="permanent">Permanent</option>
            <option value="contractual">Contractual</option>
            <option value="temporary">Temporary</option>
          </select>
          <input
            placeholder="Educational qualification"
            value={form.educational_qualification}
            onChange={(e) => setForm({ ...form, educational_qualification: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
          />
          <input
            placeholder="Selection process"
            value={form.selection_process}
            onChange={(e) => setForm({ ...form, selection_process: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
          />
          <div>
            <label className="text-xs font-medium text-slate-500">Application opens</label>
            <input
              type="date"
              value={form.application_open_date}
              onChange={(e) => setForm({ ...form, application_open_date: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">Application closes</label>
            <input
              type="date"
              value={form.application_close_date}
              onChange={(e) => setForm({ ...form, application_close_date: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <input
            placeholder="Official notification link"
            value={form.official_notification_link}
            onChange={(e) => setForm({ ...form, official_notification_link: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
          />
          <input
            placeholder="Official application link"
            value={form.official_application_link}
            onChange={(e) => setForm({ ...form, official_application_link: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
          />
          <button
            type="submit"
            className="w-fit rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white sm:col-span-2"
          >
            Save Opportunity
          </button>
        </form>
      )}

      {/* Tracked applications */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-slate-900">Your Applications</h2>
        <div className="mt-3 flex flex-col gap-3">
          {applications.map((app) => (
            <div
              key={app.id}
              className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-slate-900">
                  {app.opportunity.organization_name}
                  {app.opportunity.post_name && (
                    <span className="font-normal text-slate-500"> — {app.opportunity.post_name}</span>
                  )}
                </p>
                <p className="text-xs text-slate-500">
                  {app.opportunity.employment_type || 'Not specified'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={app.status}
                  onChange={(e) => handleStatusChange(app, e.target.value)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <button
                  onClick={() => handleUntrack(app.id)}
                  className="text-xs font-medium text-red-500 hover:underline"
                >
                  Stop tracking
                </button>
              </div>
            </div>
          ))}
          {applications.length === 0 && (
            <p className="text-sm text-slate-400">Not tracking any applications yet.</p>
          )}
        </div>
      </div>

      {/* All saved opportunities */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-slate-900">All Saved Opportunities</h2>
        <div className="mt-3 flex flex-col gap-3">
          {opportunities.map((opp) => (
            <div
              key={opp.id}
              className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-slate-900">
                  {opp.organization_name}
                  {opp.post_name && <span className="font-normal text-slate-500"> — {opp.post_name}</span>}
                </p>
                <p className="text-xs text-slate-500">
                  {opp.application_open_date || '—'} to {opp.application_close_date || '—'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {tracked.has(opp.id) ? (
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                    Tracking
                  </span>
                ) : (
                  <button
                    onClick={() => handleTrack(opp.id)}
                    className="rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 hover:bg-violet-100"
                  >
                    Track
                  </button>
                )}
                <button
                  onClick={() => handleDeleteOpportunity(opp.id)}
                  className="text-xs font-medium text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {opportunities.length === 0 && (
            <p className="text-sm text-slate-400">No opportunities saved yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Opportunities