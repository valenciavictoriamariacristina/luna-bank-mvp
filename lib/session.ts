import { cookies } from "next/headers";

export type SessionRole = "customer" | "admin";

export type DemoSession = {
  name: string;
  email: string;
  role: SessionRole;
};

const sessions: Record<SessionRole, DemoSession> = {
  customer: {
    name: "Valentina Rojas",
    email: "valentina@lunabank.demo",
    role: "customer"
  },
  admin: {
    name: "Equipo Riesgo Luna",
    email: "admin@lunabank.demo",
    role: "admin"
  }
};

export async function getDemoSession() {
  const cookieStore = await cookies();
  const role = cookieStore.get("luna_session_role")?.value as SessionRole | undefined;

  if (!role || !sessions[role]) {
    return null;
  }

  return sessions[role];
}
