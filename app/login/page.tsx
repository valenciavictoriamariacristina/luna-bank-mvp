import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <section className="w-full max-w-md rounded-lg border border-night/10 bg-white p-6 shadow-lunar">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.24em] text-gold">
          Luna Bank
        </Link>
        <h1 className="mt-3 text-3xl font-semibold text-night">Acceso simulado</h1>
        <p className="mt-2 text-sm leading-6 text-night/60">
          Usa cualquier correo y contraseña para entrar al prototipo. No se guardan credenciales reales.
        </p>
        <form className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-night" htmlFor="email">
              Correo
            </label>
            <input
              id="email"
              className="mt-2 w-full rounded-md border border-night/15 px-4 py-3 outline-none focus:border-gold"
              placeholder="cliente@lunabank.demo"
              type="email"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-night" htmlFor="password">
              Contraseña
            </label>
            <input
              id="password"
              className="mt-2 w-full rounded-md border border-night/15 px-4 py-3 outline-none focus:border-gold"
              placeholder="••••••••"
              type="password"
            />
          </div>
          <Link
            href="/dashboard"
            className="block w-full rounded-md bg-night px-5 py-3 text-center font-semibold text-white"
          >
            Iniciar sesión demo
          </Link>
        </form>
        <div className="mt-5 rounded-md bg-moon p-4 text-sm text-night/65">
          Registro simulado incluido: este acceso crea una sesión visual de demostración.
        </div>
      </section>
    </main>
  );
}
