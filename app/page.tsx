import Link from "next/link";
import { currentUser, exchangeRate } from "@/lib/mockData";
import { moneyCop, moneyUsd } from "@/lib/format";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-night text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 py-6">
        <nav className="flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold">
            Luna Bank
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/login" className="rounded-md border border-white/20 px-4 py-2 text-sm font-medium">
              Entrar
            </Link>
            <Link href="/dashboard" className="rounded-md bg-gold px-4 py-2 text-sm font-semibold text-night">
              Ver demo
            </Link>
          </div>
        </nav>

        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">Primera versión</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-tight md:text-7xl">
              Luna Bank
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-8 text-moon/80">
              La banca que evoluciona contigo.
            </p>
            <p className="mt-5 max-w-2xl leading-7 text-moon/65">
              Prototipo de banca digital con cuenta en pesos, cuenta en dólares, tarjeta virtual,
              crédito responsable y panel administrativo. Todo funciona con datos simulados.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/login" className="rounded-md bg-gold px-5 py-3 text-center font-semibold text-night">
                Crear cuenta demo
              </Link>
              <Link href="/admin" className="rounded-md border border-white/20 px-5 py-3 text-center font-semibold">
                Abrir panel admin
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/8 p-5 shadow-lunar backdrop-blur">
            <div className="rounded-lg bg-white p-5 text-night">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-night/55">Cliente demo</p>
                  <h2 className="text-2xl font-semibold">{currentUser.name}</h2>
                </div>
                <span className="rounded-md bg-emerald-100 px-3 py-2 text-sm font-semibold text-emerald-800">
                  Activo
                </span>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-md bg-moon p-4">
                  <p className="text-sm text-night/55">Cuenta COP</p>
                  <p className="mt-2 text-2xl font-semibold">{moneyCop(currentUser.balanceCop)}</p>
                </div>
                <div className="rounded-md bg-[#fff8e8] p-4">
                  <p className="text-sm text-night/55">Cuenta USD</p>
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
