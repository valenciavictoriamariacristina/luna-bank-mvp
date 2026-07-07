import { NextResponse } from "next/server";
import { getHealthStatus } from "@/lib/bankingService";

export function GET() {
  return NextResponse.json(getHealthStatus());
}
