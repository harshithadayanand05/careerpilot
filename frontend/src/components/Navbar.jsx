function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 text-lg font-bold text-white">
            C
          </span>
          <span className="text-xl font-bold text-white">CareerPilot</span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
          <a href="#features" className="transition hover:text-white">Features</a>
          <a href="#placements" className="transition hover:text-white">Placements</a>
          <a href="#govt-jobs" className="transition hover:text-white">Govt Jobs</a>
          <a href="#about" className="transition hover:text-white">About</a>
        </div>

        <div className="flex items-center gap-3">
          <a href="/login" className="rounded-lg px-4 py-2 text-sm font-medium text-slate-200 transition hover:text-white">
            Log in
          </a>
          <a href="#register" className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:opacity-90">
            Get started
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar