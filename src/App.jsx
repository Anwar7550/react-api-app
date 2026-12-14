import Axios from "./Components/Axios"
import First from "./Components/First"
import Second from "./Components/Second"

function App() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#090d1a]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="API Studio home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 7h10v10H7z" />
                <path d="M3 12h4M17 12h4M12 3v4M12 17v4" />
              </svg>
            </span>
            <span>
              <span className="block text-sm font-bold tracking-wide text-white">API Studio</span>
              <span className="hidden text-[11px] text-slate-400 sm:block">Developer workspace</span>
            </span>
          </a>
          <nav className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1" aria-label="Data sections">
            <a href="#posts" className="nav-link">Posts</a>
            <a href="#users" className="nav-link">Users</a>
            <a href="#albums" className="nav-link">Albums</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 pb-12 pt-7 sm:px-6 lg:px-8 lg:pt-10">
        <section className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
              Live REST connection
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              API <span className="text-gradient">Overview</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
              Explore real-time data from JSONPlaceholder using fetch and Axios.
            </p>
          </div>
          <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 3v18M3 12h18" />
                <circle cx="12" cy="12" r="7" />
              </svg>
            </span>
            <div>
              <p className="text-xs text-slate-400">Data source</p>
              <p className="text-sm font-semibold text-slate-100">JSONPlaceholder</p>
            </div>
          </div>
        </section>

        <section className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <a href="#posts" className="stat-card stat-violet">
            <div>
              <p className="stat-label">Posts</p>
              <p className="stat-value">100</p>
            </div>
            <div className="stat-icon">P</div>
          </a>
          <a href="#users" className="stat-card stat-cyan">
            <div>
              <p className="stat-label">Users</p>
              <p className="stat-value">10</p>
            </div>
            <div className="stat-icon">U</div>
          </a>
          <a href="#albums" className="stat-card stat-amber">
            <div>
              <p className="stat-label">Albums</p>
              <p className="stat-value">100</p>
            </div>
            <div className="stat-icon">A</div>
          </a>
        </section>

        <div className="space-y-5">
          <First />
          <Second />
          <Axios />
        </div>
      </main>
    </div>
  )
}

export default App
