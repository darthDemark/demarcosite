import { cookies } from "next/headers";
import { env } from "@/lib/env";

export const ADMIN_COOKIE = "di_admin";

/**
 * Returns true when the current request is allowed to use the admin dashboard.
 * In open/demo mode (no ADMIN_PASSWORD configured) access is always granted so
 * the platform never hard-crashes on a missing secret.
 */
export async function isAdminAuthed(): Promise<boolean> {
  if (!env.adminPassword) return true;
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === "1";
}

export function isAdminProtected(): boolean {
  return Boolean(env.adminPassword);
}
