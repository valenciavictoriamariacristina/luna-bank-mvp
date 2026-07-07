export function VirtualCard({ name, last4 }: { name: string; last4: string }) {
  return (
    <div className="relative overflow-hidden rounded-lg bg-night p-6 text-white shadow-lunar">
      <div className="absolute right-4 top-4 h-24 w-24 rounded-full border border-gold/25" />
      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-gold">Luna Debit</p>
            <p className="mt-1 text-xl font-semibold">Tarjeta virtual</p>
          </div>
          <div className="rounded-md border border-white/15 px-3 py-2 text-sm text-moon">Activa</div>
        </div>
        <div className="mt-12 font-mono text-xl tracking-[0.2em]">•••• •••• •••• {last4}</div>
        <div className="mt-8 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase text-moon/50">Titular</p>
            <p className="font-medium">{name}</p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase text-moon/50">Vence</p>
            <p className="font-medium">08/29</p>
          </div>
        </div>
      </div>
    </div>
  );
}
