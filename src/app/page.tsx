export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="w-full max-w-2xl space-y-6">
        <p className="text-sm font-medium tracking-[0.2em] text-slate-400">
          COMPUTER SCIENCE LABORATORY
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          FORGE
        </h1>
        <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
          A workspace for exploring algorithms, running controlled experiments,
          and understanding how computer science systems behave.
        </p>
        <p className="border-l border-slate-700 pl-4 text-sm text-slate-400">
          Foundation milestone · M0
        </p>
      </section>
    </main>
  );
}
