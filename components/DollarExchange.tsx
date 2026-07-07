"use client";

import { useMemo, useState } from "react";
import { moneyCop, moneyUsd } from "@/lib/format";
import { exchangeRate } from "@/lib/mockData";

export function DollarExchange() {
  const [mode, setMode] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState(100);

  const rate = mode === "buy" ? exchangeRate.buyUsd : exchangeRate.sellUsd;
  const result = useMemo(() => amount * rate, [amount, rate]);

  return (
    <div className="rounded-lg border border-night/10 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-night">Comprar y vender dólares</h2>
          <p className="mt-1 text-sm text-night/60">Conversión simulada, sin ejecución financiera real.</p>
        </div>
        <div className="grid grid-cols-2 rounded-md bg-night/5 p-1 text-sm font-semibold">
          <button
            className={`rounded px-4 py-2 ${mode === "buy" ? "bg-night text-white" : "text-night/65"}`}
            onClick={() => setMode("buy")}
          >
            Comprar
          </button>
          <button
            className={`rounded px-4 py-2 ${mode === "sell" ? "bg-night text-white" : "text-night/65"}`}
            onClick={() => setMode("sell")}
          >
            Vender
          </button>
        </div>
      </div>
      <label className="mt-6 block text-sm font-medium text-night" htmlFor="usd-amount">
        Monto en USD
      </label>
      <input
        id="usd-amount"
        className="mt-2 w-full rounded-md border border-night/15 bg-white px-4 py-3 text-lg outline-none focus:border-gold"
        min={1}
        type="number"
        value={amount}
        onChange={(event) => setAmount(Number(event.target.value))}
      />
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-md bg-moon p-4">
          <p className="text-sm text-night/60">Tasa simulada</p>
          <p className="mt-1 text-2xl font-semibold text-night">{moneyCop(rate)} / USD</p>
        </div>
        <div className="rounded-md bg-[#fff8e8] p-4">
          <p className="text-sm text-night/60">{mode === "buy" ? "Debitarías" : "Recibirías"}</p>
          <p className="mt-1 text-2xl font-semibold text-night">{moneyCop(result)}</p>
        </div>
      </div>
      <button className="mt-5 w-full rounded-md bg-gold px-5 py-3 font-semibold text-night">
        Simular {mode === "buy" ? "compra" : "venta"} de {moneyUsd(amount)}
      </button>
    </div>
  );
}
