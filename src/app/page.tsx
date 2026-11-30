import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <section className="mx-auto flex min-h-[calc(100vh-8.5rem)] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
          Escuela digital
        </p>
        <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-5xl leading-[1.05] tracking-tight text-[var(--ink)] sm:text-6xl md:text-7xl">
          COT Learning
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
          Aprende a tu ritmo con progreso que te sigue entre dispositivos.
          Catálogo, reproductor y diplomas — la suscripción llega al final.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/catalog"
            className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Ver catálogo
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition hover:bg-white"
          >
            Entrar con Google
          </Link>
        </div>
      </section>
    </div>
  );
}
