// Types for cc-ui.mjs, for the tests and the page that checks a screen. Apps load the plugin from a
// lint config, which needs none.
type Node = { type: string; loc?: { start: { line: number } } | null };
type Report = { node: Node; messageId: string; data: Record<string, string | number> };
type Visitors = { ImportDeclaration: (node: Node) => void; JSXElement: (node: Node) => void };
type Rule = {
  meta: { docs: { description: string; url: string }; messages: { advice: string } };
  create: (context: { report: (report: Report) => void }) => Visitors;
};

export declare const recommended: {
  plugins: Record<string, unknown>;
  rules: Record<string, 'error'>;
};

declare const plugin: { meta: { name: string; version: string }; rules: Record<string, Rule> };
export default plugin;
