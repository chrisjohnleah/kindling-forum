/**
 * Kindling Astro integration.
 *
 * Usage:
 * ```ts
 * // astro.config.mjs
 * import kindling from "kindling/astro";
 * import { d1 } from "kindling/db";
 *
 * export default defineConfig({
 *   integrations: [kindling({ database: d1() })],
 * });
 * ```
 */

import type { AstroIntegration } from "astro";

export interface KindlingConfig {
	database: unknown;
}

export default function kindling(_config: KindlingConfig): AstroIntegration {
	return {
		name: "kindling",
		hooks: {
			"astro:config:setup": ({ logger }) => {
				logger.info("Kindling forum integration loaded");
			},
		},
	};
}
