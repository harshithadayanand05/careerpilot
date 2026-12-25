import { useEffect, useState } from 'react'
import { getProfile, updateProfile } from '../api/client'

const emptyForm = {
  degree: '',
  branch: '',
  college: '',
  graduation_year: '',
  cgpa: '',
  has_backlog: false,
  technical_skills: '',
  programming_languages: '',
  areas_of_interest: '',
}

function Profile() {
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    getProfile()
      .then((data) => {
        setForm({
          degree: data.degree ?? '',
          branch: data.branch ?? '',
          college: data.college ?? '',
          graduation_year: data.graduation_year ?? '',
          cgpa: data.cgpa ?? '',
          has_backlog: data.has_backlog ?? false,
          technical_skills: data.technical_skills ?? '',
          programming_languages: data.programming_languages ?? '',
          areas_of_interest: data.areas_of_interest ?? '',
        })
      })
      .catch(() => setMessage('Could not load your profile.'))
      .finally(() => setLoading(false))
  }, [])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      const payload = {
        ...form,
        graduation_year: form.graduation_year === '' ? null : Number(form.graduation_year),
        cgpa: form.cgpa === '' ? null : Number(form.cgpa),
      }
      await updateProfile(payload)
      setMessage('Profile saved.')
    } catch (err) {
      setMessage(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="text-slate-500">Loading your profile...</p>
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-slate-900">Your Profile</h1>
      <p className="mt-1 text-slate-600">
        Used to match you with eligible placements and government opportunities.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Degree" name="degree" value={form.degree} onChange={handleChange} />
          <Field label="Branch / Specialization" name="branch" value={form.branch} onChange={handleChange} />
          <Field label="College" name="college" value={form.college} onChange={handleChange} />
          <Field
            label="Graduation Year"
            name="graduation_year"
            type="number"
            value={form.graduation_year}
            onChange={handleChange}
          />
          <Field
            label="CGPA"
            name="cgpa"
            type="number"
            step="0.01"
            value={form.cgpa}
            onChange={handleChange}
          />
          <div className="flex items-center gap-2 pt-6">
            <input
              type="checkbox"
              name="has_backlog"
              checked={form.has_backlog}
              onChange={handleChange}
              className="h-4 w-4"
            />
            <label className="text-sm font-medium text-slate-700">I currently have a backlog</label>
          </div>
        </div>

        <Field
          label="Technical Skills (comma-separated)"
          name="technical_skills"
          value={form.technical_skills}
          onChange={handleChange}
        />
        <Field
          label="Programming Languages (comma-separated)"
          name="programming_languages"
          value={form.programming_languages}
          onChange={handleChange}
        />
        <Field
          label="Areas of Interest (comma-separated)"
          name="areas_of_interest"
          value={form.areas_of_interest}
          onChange={handleChange}
        />

        {message && (
          <p className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">{message}</p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="mt-2 w-fit rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  )
}

function Field({ label, name, value, onChange, type = 'text', step }) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <input
        type={type}
        step={step}
        name={name}
        value={value}
        onChange={onChange}
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-violet-500 focus:outline-none"
      />
    </div>
  )
}

export default Profile