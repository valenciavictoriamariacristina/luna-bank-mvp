import Link from "next/link";
import { getDemoSession } from "@/lib/session";

const navItems = [
  { href: "/dashboard", label: "Inicio" },
  { href: "/dollars", label: "Dolares" },
  { href: "/cards", label: "Tarjeta" },
  { href: "/credit", label: "Credito" },
  { href: "/admin", label: "Admin" }
];

export async function AppShell({ children }: { children: React.ReactNode }) {
  const session = await getDemoSession();
  const visibleNavItems = navItems.filter((item) => item.href !== "/admin" || session?.role === "admin");

  return (
    <main className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-gradient-to-b from-night via-night to-night-2 px-6 py-8 text-white lg:flex">
        <Link href="/" className="mb-10 block">
          <div className="text-sm uppercase tracking-[0.28em] text-gold">Luna</div>
          <div className="text-2xl font-semibold">Luna Bank</div>
        </Link>
        <nav className="space-y-2">
          {visibleNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-md px-4 py-3 text-sm font-medium text-moon/80 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-3">
          <div className="rounded-md border border-white/10 bg-white/5 p-4 text-sm text-moon/75 shadow-sm">
            <p className="font-semibold text-white">{session?.name || "Sesion demo"}</p>
            <p className="mt-1">{session?.role === "admin" ? "Administrador" : "Cliente"}</p>
          </div>
          <Link
            href="/logout"
            className="block rounded-md border border-white/10 px-4 py-3 text-sm font-medium text-moon/80 hover:bg-white/10"
          >
            Cerrar sesion
          </Link>
          <div className="rounded-md border border-gold/20 bg-gold/10 p-4 text-sm text-moon/80">
            Prototipo sin dinero real. Operaciones y saldos son simulados.
          </div>
        </div>
      </aside>
      <section className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-night/10 bg-white/85 px-5 py-4 backdrop-blur lg:hidden">
          <div className="mb-3 flex items-center justify-between">
            <Link href="/" className="font-semibold text-night">
              Luna Bank
            </Link>
            <Link href="/logout" className="rounded-md bg-night px-3 py-2 text-sm text-white">
              Salir
            </Link>
          </div>
          <nav className="flex gap-2 overflow-x-auto pb-1">
            {visibleNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-md bg-night/5 px-3 py-2 text-sm font-medium text-night"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <div className="mx-auto max-w-7xl px-5 py-8 lg:px-10">{children}</div>
      </section>
    </main>
  );
}
