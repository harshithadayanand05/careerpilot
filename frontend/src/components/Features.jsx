const features = [
  {
    title: 'Placement prep hub',
    desc: 'Company-wise aptitude, coding, and interview prep for TCS, Infosys, Accenture and more, with a tracker for every question you complete.',
    icon: '💼',
  },
  {
    title: 'Government job hub',
    desc: 'GATE, PSU, IBPS SO IT, and other technical government openings, with eligibility, syllabus, and official links in one place.',
    icon: '🏛️',
  },
  {
    title: 'AI study assistant',
    desc: 'Get a personalized study plan, concept explanations, and practice questions based on your own profile and progress.',
    icon: '🤖',
  },
  {
    title: 'Mock tests & analytics',
    desc: 'Timed tests across aptitude, DSA, and core subjects, with subject-wise scores so you know exactly what to revise.',
    icon: '📊',
  },
  {
    title: 'Smart study planner',
    desc: 'Daily and weekly targets split between placement and government prep, with streaks to keep you consistent.',
    icon: '🗓️',
  },
  {
    title: 'Opportunity tracker',
    desc: 'Track every application, from interested to applied to interview, for both private and government openings.',
    icon: '📌',
  },
]

function Features() {
  return (
    <section id="features" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Everything you need in one platform
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            CareerPilot replaces scattered notes, spreadsheets, and bookmarks with a single,
            organized preparation system.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-2xl">
                {f.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features