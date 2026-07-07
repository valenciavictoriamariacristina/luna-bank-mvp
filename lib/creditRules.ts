import type { Movement, UserProfile } from "./mockData";

export type CreditDecision = {
  eligible: boolean;
  passed: Array<{ label: string; ok: boolean; detail: string }>;
};

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function getDaysRegistered(user: UserProfile, today = new Date("2026-07-06")) {
  return Math.floor((today.getTime() - new Date(user.registeredAt).getTime()) / MS_PER_DAY);
}

export function evaluateCredit(user: UserProfile, movements: Movement[]): CreditDecision {
  const daysRegistered = getDaysRegistered(user);
  const recentMovements = movements.filter((movement) => {
    const daysAgo = Math.floor(
      (new Date("2026-07-06").getTime() - new Date(movement.date).getTime()) / MS_PER_DAY
    );
    return daysAgo <= 60;
  });

  const passed = [
    {
      label: "Antigüedad mínima",
      ok: daysRegistered >= 90,
      detail: `${daysRegistered} días registrado`
    },
    {
      label: "Movimientos frecuentes",
      ok: recentMovements.length >= 15,
      detail: `${recentMovements.length} movimientos en 60 días`
    },
    {
      label: "Sin pagos vencidos",
      ok: !user.hasOverduePayments,
      detail: user.hasOverduePayments ? "Tiene pagos vencidos" : "Historial al día"
    },
    {
      label: "Saldo promedio positivo",
      ok: user.averageBalanceCop > 0,
      detail: `$${user.averageBalanceCop.toLocaleString("es-CO")} COP promedio`
    },
    {
      label: "Ingresos recurrentes",
      ok: user.hasRecurringIncome,
      detail: user.hasRecurringIncome ? "Ingresos detectados" : "Sin ingresos recurrentes"
    }
  ];

  return {
    eligible: passed.every((item) => item.ok),
    passed
  };
}
