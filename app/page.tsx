export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6 text-zinc-950">
      <main className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
          Build smarter with AI
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 sm:text-xl">
          Launch your AI-powered workflow in minutes with a clean, simple
          platform made for modern teams.
        </p>
        <a
          href="#"
          className="mt-10 rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-zinc-800"
        >
          Get started
        </a>
      </main>
    </div>
  );
}
