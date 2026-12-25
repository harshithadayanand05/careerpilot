import { useEffect, useState } from 'react'
import {
  getMockTests,
  getMockTestDetail,
  submitMockTest,
  getMockTestHistory,
} from '../api/client'

function MockTests() {
  const [tests, setTests] = useState([])
  const [history, setHistory] = useState([])
  const [activeTest, setActiveTest] = useState(null)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [startTime, setStartTime] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadList()
  }, [])

  function loadList() {
    setLoading(true)
    Promise.all([getMockTests(), getMockTestHistory()])
      .then(([t, h]) => {
        setTests(t)
        setHistory(h)
      })
      .catch(() => setError('Could not load mock tests.'))
      .finally(() => setLoading(false))
  }

  async function startTest(id) {
    setError('')
    setResult(null)
    setAnswers({})
    try {
      const detail = await getMockTestDetail(id)
      setActiveTest(detail)
      setStartTime(Date.now())
    } catch (err) {
      setError(err.message)
    }
  }

  function selectAnswer(questionId, option) {
    setAnswers((prev) => ({ ...prev, [questionId]: option }))
  }

  async function handleSubmit() {
    const timeTakenSeconds = Math.round((Date.now() - startTime) / 1000)
    const answerList = Object.entries(answers).map(([question_id, selected_option]) => ({
      question_id: Number(question_id),
      selected_option,
    }))

    try {
      const res = await submitMockTest(activeTest.id, answerList, timeTakenSeconds)
      setResult(res)
      const h = await getMockTestHistory()
      setHistory(h)
    } catch (err) {
      setError(err.message)
    }
  }

  function backToList() {
    setActiveTest(null)
    setResult(null)
    setAnswers({})
  }

  if (loading) {
    return <p className="text-slate-500">Loading mock tests...</p>
  }

  // Result screen after submitting
  if (result) {
    return (
      <div className="max-w-xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-medium text-slate-500">Your Score</p>
          <p className="mt-2 text-5xl font-bold text-slate-900">{result.score_percent}%</p>
          <p className="mt-3 text-slate-600">
            {result.correct_answers} out of {result.total_questions} correct
          </p>
          {result.time_taken_seconds != null && (
            <p className="mt-1 text-sm text-slate-400">
              Time taken: {Math.floor(result.time_taken_seconds / 60)}m {result.time_taken_seconds % 60}s
            </p>
          )}
          <button
            onClick={backToList}
            className="mt-6 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:opacity-90"
          >
            Back to Tests
          </button>
        </div>
      </div>
    )
  }

  // Quiz-taking screen
  if (activeTest) {
    const answeredCount = Object.keys(answers).length
    return (
      <div className="max-w-2xl">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">{activeTest.title}</h1>
          <button onClick={backToList} className="text-sm font-medium text-slate-500 hover:underline">
            Cancel
          </button>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          {answeredCount} / {activeTest.questions.length} answered
        </p>

        <div className="mt-6 flex flex-col gap-5">
          {activeTest.questions.map((q, idx) => (
            <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="font-medium text-slate-900">
                {idx + 1}. {q.question_text}
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {['a', 'b', 'c', 'd'].map((opt) => (
                  <label
                    key={opt}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm ${
                      answers[q.id] === opt
                        ? 'border-violet-500 bg-violet-50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${q.id}`}
                      checked={answers[q.id] === opt}
                      onChange={() => selectAnswer(q.id, opt)}
                      className="h-4 w-4"
                    />
                    {q[`option_${opt}`]}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={answeredCount === 0}
          className="mt-6 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow transition hover:opacity-90 disabled:opacity-50"
        >
          Submit Test
        </button>
      </div>
    )
  }

  // Test list screen
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-900">Mock Tests</h1>
      <p className="mt-1 text-slate-600">Timed practice tests with instant scoring.</p>

      {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {tests.map((t) => (
          <div key={t.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="font-semibold text-slate-900">{t.title}</p>
            <p className="text-sm text-slate-500">{t.subject} · {t.question_count} questions</p>
            <button
              onClick={() => startTest(t.id)}
              className="mt-4 rounded-lg bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-100"
            >
              Start Test
            </button>
          </div>
        ))}
        {tests.length === 0 && <p className="text-sm text-slate-400">No tests available yet.</p>}
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold text-slate-900">Your Past Attempts</h2>
        <div className="mt-3 flex flex-col gap-2">
          {history.map((h) => (
            <div
              key={h.id}
              className="flex items-center justify-between rounded-lg border border-slate-100 bg-white px-4 py-3 text-sm"
            >
              <span className="text-slate-600">
                {new Date(h.completed_at).toLocaleString()}
              </span>
              <span className="font-semibold text-slate-900">
                {h.correct_answers}/{h.total_questions} · {h.score_percent}%
              </span>
            </div>
          ))}
          {history.length === 0 && <p className="text-sm text-slate-400">No attempts yet.</p>}
        </div>
      </div>
    </div>
  )
}

export default MockTests