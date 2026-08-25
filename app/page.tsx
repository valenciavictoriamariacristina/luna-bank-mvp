import Link from "next/link";
import { currentUser, exchangeRate } from "@/lib/mockData";
import { moneyCop, moneyUsd } from "@/lib/format";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-night text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 py-6">
        <nav className="flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            Luna Financial Group
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/login" className="rounded-md border border-white/20 px-4 py-2 text-sm font-medium">
              Entrar
            </Link>
            <Link href="/login" className="rounded-md bg-gold px-4 py-2 text-sm font-semibold text-night">
              Ver demo
            </Link>
          </div>
        </nav>

        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">Plataforma financiera en desarrollo</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-tight md:text-7xl">
              Luna Financial Group
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-8 text-moon/85">
              Tecnologia financiera que evoluciona contigo.
            </p>
            <p className="mt-5 max-w-2xl leading-7 text-moon/68">
              Una experiencia tecnologica para explorar herramientas de gestion financiera, cuentas simuladas en
              diferentes monedas, tarjetas virtuales, analitica y soluciones de credito responsable. Todas las
              funcionalidades disponibles actualmente corresponden a un entorno de demostracion y no constituyen
              servicios bancarios reales. Prototipo en etapa de desarrollo.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/login" className="rounded-md bg-gold px-5 py-3 text-center font-semibold text-night shadow-sm">
                Crear cuenta demo
              </Link>
              <Link href="/login?next=/admin" className="rounded-md border border-white/20 px-5 py-3 text-center font-semibold">
                Entrar al panel admin
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/10 p-5 shadow-lunar backdrop-blur">
            <div className="rounded-lg bg-ivory p-5 text-ink shadow-premium">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-ink/55">Cliente demo</p>
                  <h2 className="text-2xl font-semibold">{currentUser.name}</h2>
                </div>
                <span className="rounded-md bg-teal/10 px-3 py-2 text-sm font-semibold text-teal">
                  Activo
                </span>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-md bg-moon p-4">
                  <p className="text-sm text-ink/55">Cuenta COP</p>
                  <p className="mt-2 text-2xl font-semibold">{moneyCop(currentUser.balanceCop)}</p>
                </div>
                <div className="rounded-md bg-[#fff8e8] p-4">
                  <p className="text-sm text-ink/55">Cuenta USD</p>
                  <p className="mt-2 text-2xl font-semibold">{moneyUsd(currentUser.balanceUsd)}</p>
                </div>
              </div>
              <div className="mt-4 rounded-md bg-night p-4 text-white">
                <p className="text-sm text-moon/60">Tasa demo de compra</p>
                <p className="mt-1 text-2xl font-semibold">{moneyCop(exchangeRate.buyUsd)} / USD</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
