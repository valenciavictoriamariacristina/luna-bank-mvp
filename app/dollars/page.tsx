import { AppShell } from "@/components/AppShell";
import { DollarExchange } from "@/components/DollarExchange";
import { MetricCard } from "@/components/MetricCard";
import { MovementList } from "@/components/MovementList";
import { PageHeader } from "@/components/PageHeader";
import { moneyCop, moneyUsd } from "@/lib/format";
import { currentUser, exchangeRate, movements } from "@/lib/mockData";

export default function DollarsPage() {
  const dollarMovements = movements.filter((movement) => movement.category === "Divisas");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Dolares"
        title="Compra y venta simulada de USD"
        description="Explora conversiones COP/USD con tasas de demostracion. Ninguna operacion mueve dinero real."
      />
      <div className="grid gap-5 md:grid-cols-3">
        <MetricCard label="Saldo USD" value={moneyUsd(currentUser.balanceUsd)} helper="Disponible simulado" tone="dark" />
        <MetricCard label="Compra USD" value={moneyCop(exchangeRate.buyUsd)} helper="Tasa de referencia" tone="gold" />
        <MetricCard label="Venta USD" value={moneyCop(exchangeRate.sellUsd)} helper="Tasa de referencia" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <DollarExchange />
        <MovementList movements={dollarMovements} />
      </div>
    </AppShell>
  );
}
