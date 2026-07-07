import { moneyCop, moneyUsd, shortDate } from "@/lib/format";
import type { Movement } from "@/lib/mockData";

export function MovementList({ movements }: { movements: Movement[] }) {
  return (
    <div className="rounded-lg border border-night/10 bg-white shadow-sm">
      <div className="border-b border-night/10 px-5 py-4">
        <h2 className="text-lg font-semibold text-night">Movimientos recientes</h2>
      </div>
      <div className="divide-y divide-night/10">
        {movements.slice(0, 8).map((movement) => (
          <div key={movement.id} className="grid grid-cols-[1fr_auto] gap-4 px-5 py-4">
            <div>
              <p className="font-medium text-night">{movement.title}</p>
              <p className="mt-1 text-sm text-night/55">
                {shortDate(movement.date)} · {movement.category} · {movement.status}
              </p>
            </div>
            <p className={movement.amount < 0 ? "font-semibold text-rose-700" : "font-semibold text-emerald-700"}>
              {movement.currency === "COP" ? moneyCop(movement.amount) : moneyUsd(movement.amount)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
