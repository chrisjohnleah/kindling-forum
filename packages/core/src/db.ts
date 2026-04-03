/**
 * Database adapters for Kindling.
 */

/** Cloudflare D1 adapter */
export function d1() {
	return { type: "d1" as const };
}

/** SQLite adapter (for local dev) */
export function sqlite(path?: string) {
	return { type: "sqlite" as const, path: path ?? "kindling.db" };
}
