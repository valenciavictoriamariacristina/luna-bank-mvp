import { evaluateCredit } from "@/lib/creditRules";
import type { Movement, UserProfile } from "@/lib/mockData";

export function CreditStatus({ user, movements }: { user: UserProfile; movements: Movement[] }) {
  const decision = evaluateCredit(user, movements);

  return (
    <div className="rounded-lg border border-night/10 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-night">Microcrédito Luna</h2>
          <p className="mt-1 text-sm text-night/60">
            {decision.eligible
              ? "El usuario puede solicitar crédito simulado."
              : "La solicitud está bloqueada hasta cumplir la regla inicial."}
          </p>
        </div>
        <span
          className={`rounded-md px-3 py-2 text-sm font-semibold ${
            decision.eligible ? "bg-emerald-100 text-emerald-800" : "bg-night/10 text-night"
          }`}
        >
          {decision.eligible ? "Elegible" : "Bloqueado"}
        </span>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {decision.passed.map((item) => (
          <div key={item.label} className="rounded-md border border-night/10 bg-moon/50 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-medium text-night">{item.label}</p>
              <span className={item.ok ? "text-sm font-bold text-emerald-700" : "text-sm font-bold text-rose-700"}>
                {item.ok ? "OK" : "Falta"}
              </span>
            </div>
            <p className="mt-1 text-sm text-night/60">{item.detail}</p>
          </div>
        ))}
      </div>
      {decision.eligible ? (
        <button className="mt-5 rounded-md bg-gold px-5 py-3 font-semibold text-night shadow-sm">
          Solicitar crédito simulado
        </button>
      ) : (
        <p className="mt-5 rounded-md bg-night/5 px-4 py-3 text-sm text-night/65">
          Luna Bank mostrará la opción de solicitud cuando todas las condiciones estén en verde.
        </p>
      )}
    </div>
  );
}
