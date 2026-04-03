/**
 * Plugin system for Kindling forums.
 */

export interface PluginDefinition {
	id: string;
	capabilities?: string[];
	hooks?: Record<string, (...args: unknown[]) => Promise<void>>;
}

export function definePlugin(definition: PluginDefinition): PluginDefinition {
	return definition;
}
