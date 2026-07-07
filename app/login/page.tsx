import Link from "next/link";
import { signInDemo } from "./actions";

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next = "/dashboard" } = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <section className="w-full max-w-md rounded-lg border border-night/10 bg-white p-6 shadow-lunar">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.24em] text-gold">
          Luna Bank
        </Link>
        <h1 className="mt-3 text-3xl font-semibold text-night">Acceso demo protegido</h1>
        <p className="mt-2 text-sm leading-6 text-night/60">
          La sesion usa cookies seguras de demostracion. En la siguiente etapa se reemplaza por autenticacion real.
        </p>
        <form action={signInDemo} className="mt-6 space-y-4">
          <input name="next" type="hidden" value={next} />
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
              Contrasena
            </label>
            <input
              id="password"
              className="mt-2 w-full rounded-md border border-night/15 px-4 py-3 outline-none focus:border-gold"
              placeholder="********"
              type="password"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-night" htmlFor="role">
              Perfil
            </label>
            <select
              id="role"
              name="role"
              className="mt-2 w-full rounded-md border border-night/15 bg-white px-4 py-3 outline-none focus:border-gold"
              defaultValue={next.startsWith("/admin") ? "admin" : "customer"}
            >
              <option value="customer">Cliente demo</option>
              <option value="admin">Administrador demo</option>
            </select>
          </div>
          <button className="block w-full rounded-md bg-night px-5 py-3 text-center font-semibold text-white">
            Iniciar sesion
          </button>
        </form>
        <div className="mt-5 rounded-md bg-moon p-4 text-sm text-night/65">
          Siguiente paso real: conectar este flujo con Clerk o Auth.js y guardar usuarios en PostgreSQL.
        </div>
      </section>
    </main>
  );
}
