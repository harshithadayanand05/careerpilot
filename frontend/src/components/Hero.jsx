function Hero() {
  return (
    <section className="bg-gradient-to-b from-slate-900 to-slate-800 px-6 py-24 text-center">
      <div className="mx-auto max-w-3xl">
        <span className="inline-block rounded-full bg-violet-500/10 px-4 py-1 text-sm font-medium text-violet-300 ring-1 ring-inset ring-violet-500/30">
          For CSE & IT students
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Prepare for placements and
          <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent"> government jobs</span>
          {' '}in one place
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-slate-300">
          Track your aptitude, coding and interview prep for campus placements,
          alongside GATE, PSU and government IT recruitment, with one AI-powered dashboard.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#register" className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:opacity-90 sm:w-auto">
            Start preparing for free
          </a>
          <a href="#features" className="w-full rounded-lg border border-slate-600 px-6 py-3 text-base font-medium text-slate-200 transition hover:bg-slate-800 sm:w-auto">
            See how it works
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero