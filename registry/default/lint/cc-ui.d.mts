// Types for cc-ui.mjs, for the tests. Apps load the plugin from a lint config, which needs none.
type Rule = { meta: { docs: { description: string; url: string }; messages: { advice: string } } };

export declare const recommended: {
  plugins: Record<string, unknown>;
  rules: Record<string, 'error'>;
};

declare const plugin: { meta: { name: string; version: string }; rules: Record<string, Rule> };
export default plugin;
