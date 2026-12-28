
export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F5EF] text-[#263C32]">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 md:px-16">
        <h1 className="text-2xl font-bold tracking-[0.2em]">
          PARADISE.
        </h1>

        <span className="text-sm tracking-wide">
          AI HOUSE LAYOUT PLANNER
        </span>
      </nav>

      {/* Welcome Section */}
      <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">

        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-[#9A8060]">
          Design • Imagine • Build
        </p>

        <h2 className="max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
          Your Dream Home
          <br />
          <span className="text-[#9A8060]">
            Begins With a Plan.
          </span>
        </h2>

        <p className="mt-8 max-w-2xl text-base leading-8 text-[#68736B] md:text-lg">
          Welcome to Paradise, your AI-powered house layout
          planner. Turn your plot dimensions and ideas into
          thoughtful home layouts. Explore possibilities,
          plan your spaces, and take the first step towards
          building your dream home.
        </p>

        <button
          className="mt-10 rounded-full bg-[#263C32] px-10 py-4
          text-sm font-semibold tracking-wide text-white
          transition hover:bg-[#405B4C]"
        >
          Start Planning →
        </button>

        <p className="mt-16 text-xs tracking-widest text-[#9A8060]">
          A BETTER WAY TO IMAGINE YOUR HOME
        </p>

      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5E0D5] px-8 py-6 text-center text-xs text-[#899087]">
        © 2026 Paradise. Designed for the home of your dreams.
      </footer>

    </main>
  );
}
