function Footer() {
  return (
    <footer id="about" className="border-t border-slate-200 bg-white px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 text-sm font-bold text-white">
            C
          </span>
          <span className="text-lg font-bold text-slate-900">CareerPilot</span>
        </div>

        <p className="text-center text-sm text-slate-500 sm:text-left">
          Built by an engineering student, for engineering students preparing
          for placements and government jobs.
        </p>

        <div className="flex gap-6 text-sm text-slate-500">
          <a href="#features" className="transition hover:text-slate-900">Features</a>
          <a href="#placements" className="transition hover:text-slate-900">Placements</a>
          <a href="#govt-jobs" className="transition hover:text-slate-900">Govt Jobs</a>
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} CareerPilot. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer