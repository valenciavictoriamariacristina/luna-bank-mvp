import { AppShell } from "@/components/AppShell";
import { CreditStatus } from "@/components/CreditStatus";
import { PageHeader } from "@/components/PageHeader";
import { currentUser, movements } from "@/lib/mockData";

export default function CreditPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Crédito"
        title="Crédito responsable, bloqueado al inicio"
        description="Luna Bank desbloquea microcrédito solo cuando el cliente demuestra antigüedad, uso frecuente, buen comportamiento, saldo positivo e ingresos recurrentes."
      />
      <CreditStatus user={currentUser} movements={movements} />
      <div className="mt-6 rounded-lg border border-night/10 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold text-night">Regla inicial</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {[
            "Mínimo 90 días registrado",
            "Mínimo 15 movimientos en los últimos 60 días",
            "Sin pagos vencidos",
            "Saldo promedio positivo",
            "Ingresos recurrentes"
          ].map((rule) => (
            <div key={rule} className="rounded-md bg-moon px-4 py-3 text-sm font-medium text-night">
              {rule}
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
