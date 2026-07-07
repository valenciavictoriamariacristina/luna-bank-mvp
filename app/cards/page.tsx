import { AppShell } from "@/components/AppShell";
import { MetricCard } from "@/components/MetricCard";
import { MovementList } from "@/components/MovementList";
import { PageHeader } from "@/components/PageHeader";
import { VirtualCard } from "@/components/VirtualCard";
import { moneyCop } from "@/lib/format";
import { currentUser, movements } from "@/lib/mockData";

export default function CardsPage() {
  const cardMovements = movements.filter((movement) => movement.category === "Tarjeta");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Tarjeta"
        title="Tarjeta débito virtual"
        description="Número enmascarado, estado activo y movimientos de tarjeta dentro del ambiente simulado."
      />
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5">
          <VirtualCard name={currentUser.name} last4={currentUser.cardLast4} />
          <MetricCard label="Cupo diario demo" value={moneyCop(2500000)} helper="Límite operativo simulado" tone="gold" />
        </div>
        <MovementList movements={cardMovements} />
      </div>
    </AppShell>
  );
}
