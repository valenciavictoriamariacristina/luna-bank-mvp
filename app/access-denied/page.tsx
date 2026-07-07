import Link from "next/link";

export default function AccessDeniedPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <section className="w-full max-w-lg rounded-lg border border-night/10 bg-white p-6 shadow-lunar">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold">Acceso protegido</p>
        <h1 className="mt-3 text-3xl font-semibold text-night">Panel administrativo bloqueado</h1>
        <p className="mt-3 leading-7 text-night/65">
          Esta ruta solo esta disponible para usuarios con rol administrador. Inicia sesion como administrador demo
          para revisar usuarios, saldos, movimientos y elegibilidad de credito.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/login?next=/admin" className="rounded-md bg-night px-5 py-3 text-center font-semibold text-white">
            Entrar como admin
          </Link>
          <Link href="/dashboard" className="rounded-md border border-night/15 px-5 py-3 text-center font-semibold text-night">
            Volver al dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
