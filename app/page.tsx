export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-(--bg-0) text-(--ink-0)">
      <div className="chemical-grid pointer-events-none absolute inset-0" />
      <div className="chemical-glow pointer-events-none absolute -top-28 left-1/2 h-112 w-md -translate-x-1/2 rounded-full" />
      <div className="chemical-ripple chemical-ripple-1 pointer-events-none absolute right-[8%] top-[22%] h-40 w-40 rounded-full" />
      <div className="chemical-ripple chemical-ripple-2 pointer-events-none absolute left-[6%] top-[58%] h-56 w-56 rounded-full" />

      <section className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-14 sm:px-10 lg:px-16">
        <div className="grid w-full gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
          <div className="fade-up flex flex-col justify-center">
            <span className="mb-5 inline-flex w-fit items-center rounded-full border border-(--line-soft) bg-(--glass) px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-(--accent-0) backdrop-blur-sm">
              Senior Engineers
            </span>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Chemical Engineering
              <span className="block text-(--accent-0)">Website Coming Soon</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-(--ink-1) sm:text-lg">
              We are engineering a modern digital experience focused on process design,
              optimization, and industrial innovation. Launch sequence is in progress.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-(--ink-1)">
              <span className="metric-chip">Process Safety</span>
              <span className="metric-chip">Plant Optimization</span>
              <span className="metric-chip">Sustainable Systems</span>
            </div>
          </div>

          <div className="fade-up-delay flex items-center justify-center lg:justify-end">
            <div className="lab-card relative w-full max-w-md rounded-3xl p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.16em] text-(--ink-1)">
                  Launch Indicator
                </p>
                <span className="status-dot">In Development</span>
              </div>

              <div className="molecule-wrap">
                <div className="molecule-center" />
                <span className="electron electron-a" />
                <span className="electron electron-b" />
                <span className="electron electron-c" />
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <div className="mb-2 flex justify-between text-xs uppercase tracking-[0.14em] text-(--ink-1)">
                    <span>Design calibration</span>
                    <span>84%</span>
                  </div>
                  <div className="progress-shell">
                    <div className="progress-fill" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center text-xs text-(--ink-1)">
                  <div className="mini-panel">
                    <p className="text-xl font-semibold text-(--ink-0)">12</p>
                    <p>Modules</p>
                  </div>
                  <div className="mini-panel">
                    <p className="text-xl font-semibold text-(--ink-0)">09</p>
                    <p>Case Studies</p>
                  </div>
                  <div className="mini-panel">
                    <p className="text-xl font-semibold text-(--ink-0)">24/7</p>
                    <p>Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
