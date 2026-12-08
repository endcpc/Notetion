/**
 * The sole admin's username. There is deliberately NO default: `ADMIN_USERNAME` must be set
 * explicitly (as a secret, like `ADMIN_PASSWORD`), and well-known names that brute-force tools
 * try first are refused. Returns null when unusable, which disables sign-in until it is fixed.
 */
export const FORBIDDEN_USERNAMES: ReadonlySet<string> = new Set([
  "admin",
  "administrator",
  "root",
  "user",
  "test",
  "guest",
  "notetion",
]);

export function configuredAdminUser(env: { ADMIN_USERNAME?: string }): string | null {
  const u = (env.ADMIN_USERNAME ?? "").trim();
  if (!u || FORBIDDEN_USERNAMES.has(u.toLowerCase())) return null;
  return u;
}
