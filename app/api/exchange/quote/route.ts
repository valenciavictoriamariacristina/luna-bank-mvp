import { NextResponse, type NextRequest } from "next/server";
import { getDollarQuote } from "@/lib/bankingService";

export function GET(request: NextRequest) {
  const modeParam = request.nextUrl.searchParams.get("mode");
  const amountParam = Number(request.nextUrl.searchParams.get("amountUsd") || "100");
  const mode = modeParam === "sell" ? "sell" : "buy";

  return NextResponse.json(getDollarQuote({ mode, amountUsd: amountParam }));
}
