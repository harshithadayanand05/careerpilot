import { useEffect, useState } from 'react'
import {
  getTodayTasks,
  addPlannerTask,
  togglePlannerTask,
  deletePlannerTask,
  getStreak,
} from '../api/client'

function Planner() {
  const [tasks, setTasks] = useState([])
  const [streak, setStreak] = useState({ current_streak: 0, longest_streak: 0 })
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', category: 'General' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadAll()
  }, [])

  function loadAll() {
    setLoading(true)
    Promise.all([getTodayTasks(), getStreak()])
      .then(([t, s]) => {
        setTasks(t)
        setStreak(s)
      })
      .catch(() => setError('Could not load your planner.'))
      .finally(() => setLoading(false))
  }

  async function handleToggle(task) {
    if (task.task_type === 'linked') return // can't toggle linked tasks by hand
    const updated = await togglePlannerTask(task.id)
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
    const s = await getStreak()
    setStreak(s)
  }

  async function handleDelete(id) {
    await deletePlannerTask(id)
    setTasks((prev) => prev.filter((t) => t.id !== id))
    const s = await getStreak()
    setStreak(s)
  }

  async function handleAddTask(e) {
    e.preventDefault()
    if (!form.title.trim()) return
    try {
      const newTask = await addPlannerTask({ ...form, task_type: 'manual' })
      setTasks((prev) => [...prev, newTask])
      setForm({ title: '', category: 'General' })
      setShowForm(false)
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) {
    return <p className="text-slate-500">Loading your planner...</p>
  }

  const doneCount = tasks.filter((t) => t.is_done).length
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-slate-900">Today's Plan</h1>
      <p className="mt-1 text-slate-600">
        Linked tasks tick themselves off from your real progress.
      </p>

      {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      {/* Streaks */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
          <p className="text-3xl font-bold text-orange-600">{streak.current_streak}</p>
          <p className="mt-1 text-xs font-medium text-slate-500">current streak</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
          <p className="text-3xl font-bold text-slate-900">{streak.longest_streak}</p>
          <p className="mt-1 text-xs font-medium text-slate-500">longest streak</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-600">{doneCount} of {tasks.length} done today ({pct}%)</p>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Tasks */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Tasks</h2>
          <button
            onClick={() => setShowForm((v) => !v)}
            className="text-sm font-semibold text-violet-600 hover:underline"
          >
            {showForm ? 'Cancel' : '+ Add task'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleAddTask} className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              placeholder="e.g. Read 1 DBMS chapter"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option>General</option>
              <option>Placement</option>
              <option>Revision</option>
              <option>Aptitude</option>
            </select>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Add
            </button>
          </form>
        )}

        <ul className="mt-4 flex flex-col gap-2">
          {tasks.map((t) => (
            <li
              key={t.id}
              className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 ${
                t.is_done ? 'border-emerald-100 bg-emerald-50' : 'border-slate-100'
              }`}
            >
              <input
                type="checkbox"
                checked={t.is_done}
                disabled={t.task_type === 'linked'}
                onChange={() => handleToggle(t)}
                className="h-4 w-4"
              />
              <div className="flex-1">
                <p className={`text-sm font-medium ${t.is_done ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                  {t.title}
                </p>
                <p className="text-xs text-slate-500">
                  {t.category}
                  {t.task_type === 'linked' && (
                    <span className="ml-2 rounded-full bg-violet-50 px-2 py-0.5 text-violet-600">
                      Auto-tracked
                    </span>
                  )}
                </p>
              </div>
              {t.task_type === 'manual' && (
                <button
                  onClick={() => handleDelete(t.id)}
                  className="text-xs font-medium text-red-500 hover:underline"
                >
                  Delete
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Planner