import { evaluateCredit } from "@/lib/creditRules";
import { currentUser, exchangeRate, movements, users } from "@/lib/mockData";

export function getHealthStatus() {
  return {
    app: "Luna Bank",
    status: "ok",
    mode: "prototype",
    realMoneyEnabled: false,
    timestamp: new Date().toISOString()
  };
}

export function getCreditEligibility(userId = currentUser.id) {
  const user = users.find((item) => item.id === userId) || currentUser;
  const userMovements = user.id === currentUser.id ? movements : movements.slice(0, 6);
  const decision = evaluateCredit(user, userMovements);

  return {
    userId: user.id,
    userName: user.name,
    eligible: decision.eligible,
    requirements: decision.passed
  };
}

export function getDollarQuote({ mode, amountUsd }: { mode: "buy" | "sell"; amountUsd: number }) {
  const safeAmount = Number.isFinite(amountUsd) && amountUsd > 0 ? amountUsd : 1;
  const rate = mode === "sell" ? exchangeRate.sellUsd : exchangeRate.buyUsd;

  return {
    mode,
    amountUsd: safeAmount,
    rateCop: rate,
    totalCop: Math.round(safeAmount * rate),
    simulated: true,
    realMoneyEnabled: false,
    updatedAt: exchangeRate.updatedAt
  };
}
