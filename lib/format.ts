export function moneyCop(value: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(value);
}

export function moneyUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(value);
}

export function shortDate(value: string) {
  return new Intl.DateTimeFormat("es-CO", {
    month: "short",
    day: "2-digit"
  }).format(new Date(value));
}
