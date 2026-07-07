import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { evaluateCredit } from "@/lib/creditRules";
import { moneyCop, moneyUsd } from "@/lib/format";
import { movements, users } from "@/lib/mockData";

export default function AdminPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Panel administrativo"
        title="Operación simulada de Luna Bank"
        description="Vista interna para revisar usuarios, saldos, actividad y elegibilidad de crédito."
      />
      <div className="overflow-hidden rounded-lg border border-night/10 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left text-sm">
            <thead className="bg-night text-white">
              <tr>
                <th className="px-5 py-4 font-semibold">Usuario</th>
                <th className="px-5 py-4 font-semibold">Registro</th>
                <th className="px-5 py-4 font-semibold">Saldo COP</th>
                <th className="px-5 py-4 font-semibold">Saldo USD</th>
                <th className="px-5 py-4 font-semibold">Movimientos</th>
                <th className="px-5 py-4 font-semibold">Crédito</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-night/10">
              {users.map((user) => {
                const decision = evaluateCredit(user, user.id === "usr_luna_001" ? movements : movements.slice(0, 6));
                return (
                  <tr key={user.id} className="align-top">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-night">{user.name}</p>
                      <p className="mt-1 text-night/55">{user.email}</p>
                    </td>
                    <td className="px-5 py-4 text-night/70">{user.registeredAt}</td>
                    <td className="px-5 py-4 font-medium text-night">{moneyCop(user.balanceCop)}</td>
                    <td className="px-5 py-4 font-medium text-night">{moneyUsd(user.balanceUsd)}</td>
                    <td className="px-5 py-4 text-night/70">{user.id === "usr_luna_001" ? movements.length : 6}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-md px-3 py-2 text-xs font-semibold ${
                          decision.eligible ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {decision.eligible ? "Elegible" : "Bloqueado"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-6 rounded-lg border border-night/10 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold text-night">Historial global</h2>
        <p className="mt-1 text-sm text-night/60">Últimos movimientos del ambiente demo.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {movements.slice(0, 6).map((movement) => (
            <div key={movement.id} className="rounded-md bg-moon p-4">
              <p className="font-medium text-night">{movement.title}</p>
              <p className="mt-1 text-sm text-night/60">
                {movement.date} · {movement.category} · {movement.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
