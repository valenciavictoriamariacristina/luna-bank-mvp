import { AppShell } from "@/components/AppShell";
import { CreditStatus } from "@/components/CreditStatus";
import { MetricCard } from "@/components/MetricCard";
import { MovementList } from "@/components/MovementList";
import { PageHeader } from "@/components/PageHeader";
import { VirtualCard } from "@/components/VirtualCard";
import { moneyCop, moneyUsd } from "@/lib/format";
import { currentUser, movements } from "@/lib/mockData";

export default function DashboardPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Dashboard"
        title={`Hola, ${currentUser.name.split(" ")[0]}`}
        description="Vista principal del cliente con saldos, tarjeta virtual, movimientos y estado de crédito."
      />
      <div className="grid gap-5 md:grid-cols-3">
        <MetricCard label="Saldo en pesos" value={moneyCop(currentUser.balanceCop)} helper="Cuenta principal COP" tone="dark" />
        <MetricCard label="Saldo en dólares" value={moneyUsd(currentUser.balanceUsd)} helper="Cuenta USD simulada" tone="gold" />
        <MetricCard label="Antigüedad" value="138 días" helper="Cliente desde febrero de 2026" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <VirtualCard name={currentUser.name} last4={currentUser.cardLast4} />
        <CreditStatus user={currentUser} movements={movements} />
      </div>
      <div className="mt-6">
        <MovementList movements={movements} />
      </div>
    </AppShell>
  );
}
