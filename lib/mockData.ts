export type Movement = {
  id: string;
  date: string;
  title: string;
  category: string;
  amount: number;
  currency: "COP" | "USD";
  status: "Completado" | "Pendiente";
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  registeredAt: string;
  balanceCop: number;
  balanceUsd: number;
  averageBalanceCop: number;
  hasOverduePayments: boolean;
  hasRecurringIncome: boolean;
  cardLast4: string;
};

export const exchangeRate = {
  buyUsd: 4090,
  sellUsd: 3975,
  updatedAt: "2026-07-06T08:00:00-05:00"
};

export const currentUser: UserProfile = {
  id: "usr_luna_001",
  name: "Valentina Rojas",
  email: "valentina@lunabank.demo",
  registeredAt: "2026-02-18",
  balanceCop: 4832500,
  balanceUsd: 428.75,
  averageBalanceCop: 2910000,
  hasOverduePayments: false,
  hasRecurringIncome: true,
  cardLast4: "2841"
};

export const users: UserProfile[] = [
  currentUser,
  {
    id: "usr_luna_002",
    name: "Mateo Gómez",
    email: "mateo@lunabank.demo",
    registeredAt: "2026-05-22",
    balanceCop: 980000,
    balanceUsd: 64.2,
    averageBalanceCop: 620000,
    hasOverduePayments: false,
    hasRecurringIncome: true,
    cardLast4: "7304"
  },
  {
    id: "usr_luna_003",
    name: "Camila Torres",
    email: "camila@lunabank.demo",
    registeredAt: "2025-12-03",
    balanceCop: 214000,
    balanceUsd: 0,
    averageBalanceCop: -84000,
    hasOverduePayments: true,
    hasRecurringIncome: false,
    cardLast4: "1198"
  }
];

export const movements: Movement[] = [
  { id: "mov_001", date: "2026-07-05", title: "Ingreso nomina", category: "Ingreso", amount: 3800000, currency: "COP", status: "Completado" },
  { id: "mov_002", date: "2026-07-04", title: "Compra dólares", category: "Divisas", amount: -613500, currency: "COP", status: "Completado" },
  { id: "mov_003", date: "2026-07-04", title: "Abono cuenta USD", category: "Divisas", amount: 150, currency: "USD", status: "Completado" },
  { id: "mov_004", date: "2026-07-02", title: "Pago supermercado", category: "Tarjeta", amount: -186400, currency: "COP", status: "Completado" },
  { id: "mov_005", date: "2026-06-29", title: "Transferencia recibida", category: "Ingreso", amount: 420000, currency: "COP", status: "Completado" },
  { id: "mov_006", date: "2026-06-26", title: "Suscripción digital", category: "Tarjeta", amount: -39000, currency: "COP", status: "Completado" },
  { id: "mov_007", date: "2026-06-22", title: "Venta dólares", category: "Divisas", amount: 80, currency: "USD", status: "Completado" },
  { id: "mov_008", date: "2026-06-19", title: "Pago restaurante", category: "Tarjeta", amount: -94000, currency: "COP", status: "Completado" },
  { id: "mov_009", date: "2026-06-15", title: "Ingreso freelance", category: "Ingreso", amount: 1250000, currency: "COP", status: "Completado" },
  { id: "mov_010", date: "2026-06-11", title: "Compra dólares", category: "Divisas", amount: -409000, currency: "COP", status: "Completado" },
  { id: "mov_011", date: "2026-06-07", title: "Retiro cajero", category: "Efectivo", amount: -200000, currency: "COP", status: "Completado" },
  { id: "mov_012", date: "2026-06-03", title: "Pago servicios", category: "Hogar", amount: -318000, currency: "COP", status: "Completado" },
  { id: "mov_013", date: "2026-05-28", title: "Transferencia enviada", category: "Transferencia", amount: -150000, currency: "COP", status: "Completado" },
  { id: "mov_014", date: "2026-05-21", title: "Ingreso recurrente", category: "Ingreso", amount: 3800000, currency: "COP", status: "Completado" },
  { id: "mov_015", date: "2026-05-17", title: "Compra en línea", category: "Tarjeta", amount: -267000, currency: "COP", status: "Completado" },
  { id: "mov_016", date: "2026-05-12", title: "Compra dólares", category: "Divisas", amount: -204500, currency: "COP", status: "Completado" },
  { id: "mov_017", date: "2026-05-09", title: "Devolución comercio", category: "Tarjeta", amount: 83000, currency: "COP", status: "Completado" }
];
