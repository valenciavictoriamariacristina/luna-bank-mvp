"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { SessionRole } from "@/lib/session";

const allowedRoles = new Set(["customer", "admin"]);

export async function signInDemo(formData: FormData) {
  const role = String(formData.get("role") || "customer") as SessionRole;
  const next = String(formData.get("next") || "/dashboard");
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
  const finalRole: SessionRole = allowedRoles.has(role) ? role : "customer";
  const cookieStore = await cookies();

  cookieStore.set("luna_session_role", finalRole, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8
  });

  redirect(finalRole === "admin" ? "/admin" : safeNext);
}
