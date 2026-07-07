import { NextResponse, type NextRequest } from "next/server";
import { getCreditEligibility } from "@/lib/bankingService";

export function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId") || undefined;
  return NextResponse.json(getCreditEligibility(userId));
}
