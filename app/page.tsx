import { Illustration } from './components/Illustration';

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="relative mb-10 text-center">
        <div className="absolute inset-x-0 -top-20 -z-10 mx-auto h-64 w-64 rounded-full bg-gradient-to-br from-pink-500/30 via-orange-400/20 to-sky-400/30 blur-3xl" />
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Soaring Embrace</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">
          A romantic tableau of a woman in an olive gown and her partner in a dark coat, arms outstretched in a
          weightless embrace.
        </p>
      </div>
      <Illustration />
      <footer className="mt-14 text-sm text-slate-400">
        Crafted with layered SVG gradients to evoke motion, freedom, and warmth.
      </footer>
    </main>
  );
}
