type Picture = { slug: string; title: string; widthOf: (text: string, size: number) => number };

export const pictureSvg: (picture: Picture) => string;
