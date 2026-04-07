export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-(--bg-0) text-(--ink-0)">
      <div className="chemical-grid pointer-events-none absolute inset-0" />
      <div className="chemical-glow pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full" />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-5 py-16 text-center sm:px-10 sm:py-20">
        <span className="inline-flex rounded-full border border-(--line-soft) bg-(--glass) px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-(--accent-0)">
          Chemical Engineers
        </span>

        <h1 className="mt-5 text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
          Senior Engineer Website
          <span className="block text-(--accent-0)">Coming Soon</span>
        </h1>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-(--ink-1) sm:mt-5 sm:text-base sm:leading-8">
          Process design, plant safety, and sustainable chemical innovation.
        </p>

        <div className="bottom-atom mt-12 sm:mt-14" aria-hidden="true">
          <span className="bottom-atom-core" />
          <span className="bottom-atom-orbit orbit-a">
            <span className="bottom-electron" />
          </span>
          <span className="bottom-atom-orbit orbit-b">
            <span className="bottom-electron" />
          </span>
          <span className="bottom-atom-orbit orbit-c">
            <span className="bottom-electron" />
          </span>
        </div>
      </section>
    </main>
  );
}
