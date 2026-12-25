import { useEffect, useState } from 'react'
import {
  getCompanies,
  getPracticeQuestions,
  createPracticeQuestion,
  updatePracticeQuestion,
  deletePracticeQuestion,
} from '../api/client'

function PlacementHub() {
  const [companies, setCompanies] = useState([])
  const [expandedId, setExpandedId] = useState(null)
  const [questions, setQuestions] = useState([])
  const [form, setForm] = useState({ title: '', topic: '', difficulty: 'Easy', source_url: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([getCompanies(), getPracticeQuestions()])
      .then(([companyData, questionData]) => {
        setCompanies(companyData)
        setQuestions(questionData)
      })
      .catch(() => setError('Could not load placement data.'))
      .finally(() => setLoading(false))
  }, [])

  function toggleCompany(id) {
    setExpandedId(expandedId === id ? null : id)
  }

  async function handleAddQuestion(e) {
    e.preventDefault()
    if (!form.title.trim()) return
    try {
      const newQuestion = await createPracticeQuestion(form)
      setQuestions((prev) => [newQuestion, ...prev])
      setForm({ title: '', topic: '', difficulty: 'Easy', source_url: '' })
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleToggleDone(question) {
    const newStatus = question.is_completed === 'yes' ? 'no' : 'yes'
    const updated = await updatePracticeQuestion(question.id, newStatus)
    setQuestions((prev) => prev.map((q) => (q.id === updated.id ? updated : q)))
  }

  async function handleDelete(id) {
    await deletePracticeQuestion(id)
    setQuestions((prev) => prev.filter((q) => q.id !== id))
  }

  const completedCount = questions.filter((q) => q.is_completed === 'yes').length

  if (loading) {
    return <p className="text-slate-500">Loading placement hub...</p>
  }

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold text-slate-900">Placement Preparation Hub</h1>
      <p className="mt-1 text-slate-600">
        Company prep notes and your coding practice tracker.
      </p>

      {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      {/* Company cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {companies.map((c) => (
          <div key={c.id} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <button
              onClick={() => toggleCompany(c.id)}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
            >
              <span className="font-semibold text-slate-900">{c.name}</span>
              <span className="text-slate-400">{expandedId === c.id ? '−' : '+'}</span>
            </button>
            {expandedId === c.id && (
              <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-600">
                <p className="font-medium text-slate-800">Eligibility</p>
                <p className="mt-1">{c.eligibility_requirements}</p>
                <p className="mt-3 font-medium text-slate-800">Recruitment Process</p>
                <p className="mt-1">{c.recruitment_process}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Practice tracker */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Coding Practice Tracker</h2>
          <span className="text-sm text-slate-500">
            {completedCount} / {questions.length} done
          </span>
        </div>

        <form onSubmit={handleAddQuestion} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
          <input
            placeholder="Question title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
          />
          <input
            placeholder="Topic (e.g. Arrays)"
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <select
            value={form.difficulty}
            onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
          <input
            placeholder="Link (optional)"
            value={form.source_url}
            onChange={(e) => setForm({ ...form, source_url: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-3"
          />
          <button
            type="submit"
            className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow transition hover:opacity-90"
          >
            Add
          </button>
        </form>

        <ul className="mt-5 flex flex-col gap-2">
          {questions.map((q) => (
            <li
              key={q.id}
              className="flex items-center gap-3 rounded-lg border border-slate-100 px-3 py-2"
            >
              <input
                type="checkbox"
                checked={q.is_completed === 'yes'}
                onChange={() => handleToggleDone(q)}
                className="h-4 w-4"
              />
              <div className="flex-1">
                <p className={`text-sm font-medium ${q.is_completed === 'yes' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                  {q.title}
                </p>
                <p className="text-xs text-slate-500">
                  {q.topic || 'No topic'} · {q.difficulty || 'Unrated'}
                </p>
              </div>
              {q.source_url && (
                <a
                  href={q.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-violet-600 hover:underline"
                >
                  Open
                </a>
              )}
              <button
                onClick={() => handleDelete(q.id)}
                className="text-xs font-medium text-red-500 hover:underline"
              >
                Delete
              </button>
            </li>
          ))}
          {questions.length === 0 && (
            <p className="text-sm text-slate-400">No questions added yet.</p>
          )}
        </ul>
      </div>
    </div>
  )
}

export default PlacementHub