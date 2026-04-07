export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-(--bg-0) text-(--ink-0)">
      <div className="chemical-grid pointer-events-none absolute inset-0" />
      <div className="chemical-glow pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full" />

      <section className="relative z-10 mx-auto w-full max-w-3xl px-6 text-center sm:px-10">
        <span className="inline-flex rounded-full border border-(--line-soft) bg-(--glass) px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-(--accent-0)">
          Chemical Engineers
        </span>

        <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
          Senior Engineer Website
          <span className="block text-(--accent-0)">Coming Soon</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-(--ink-1) sm:text-lg">
          Process design, plant safety, and sustainable chemical innovation.
        </p>

        <div className="atom mt-10">
          <span className="atom-core" />
          <span className="orbit orbit-one" />
          <span className="orbit orbit-two" />
          <span className="orbit orbit-three" />
        </div>
      </section>
    </main>
  );
}
