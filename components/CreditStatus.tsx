import { evaluateCredit } from "@/lib/creditRules";
import type { Movement, UserProfile } from "@/lib/mockData";

export function CreditStatus({ user, movements }: { user: UserProfile; movements: Movement[] }) {
  const decision = evaluateCredit(user, movements);

  return (
    <div className="rounded-lg border border-night/10 bg-white/90 p-5 shadow-premium">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-ink">Microcredito Luna</h2>
          <p className="mt-1 text-sm text-ink/60">
            {decision.eligible
              ? "El usuario puede solicitar credito simulado."
              : "La solicitud esta bloqueada hasta cumplir la regla inicial."}
          </p>
        </div>
        <span
          className={`rounded-md px-3 py-2 text-sm font-semibold ${
            decision.eligible ? "bg-teal/10 text-teal" : "bg-night/10 text-night"
          }`}
        >
          {decision.eligible ? "Elegible" : "Bloqueado"}
        </span>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {decision.passed.map((item) => (
          <div key={item.label} className="rounded-md border border-night/10 bg-moon/60 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-medium text-ink">{item.label}</p>
              <span className={item.ok ? "text-sm font-bold text-teal" : "text-sm font-bold text-rose-700"}>
                {item.ok ? "OK" : "Falta"}
              </span>
            </div>
            <p className="mt-1 text-sm text-ink/60">{item.detail}</p>
          </div>
        ))}
      </div>
      {decision.eligible ? (
        <button className="mt-5 rounded-md bg-gold px-5 py-3 font-semibold text-night shadow-sm">
          Solicitar credito simulado
        </button>
      ) : (
        <p className="mt-5 rounded-md bg-night/5 px-4 py-3 text-sm text-ink/65">
          Luna Bank mostrara la opcion de solicitud cuando todas las condiciones esten en verde.
        </p>
      )}
    </div>
  );
}
