type CssBlock = { [key: string]: string | CssBlock };
type Declarations = Record<string, string>;

export declare const rolesShadcnLacks: string[];

export declare const tokenFields: (cssText: string) => {
  cssVars: { theme: Declarations; light: Declarations; dark: Declarations };
  css: Record<string, CssBlock>;
};

export declare const styleFields: (cssText: string) => {
  cssVars: { theme: Declarations };
  css: Record<string, Declarations>;
};

export declare const chartFields: (cssText: string) => {
  cssVars: { light: Declarations; dark: Declarations };
};
