// Types for registry-theme.mjs, which the registry build runs as plain Node.
type CssBlock = { [key: string]: string | CssBlock };

export declare const themeFields: (cssText: string) => {
  cssVars: { theme: Record<string, string> };
  css: Record<string, CssBlock>;
};
