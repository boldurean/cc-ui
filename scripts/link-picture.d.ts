type Picture = { slug: string; title: string; widthOf: (text: string, size: number) => number };

export const square: { from: number; to: number; room: number };
export const pictureSvg: (picture: Picture) => string;
export const sitePictureSvg: (site: { name: string; lines: string[] }) => string;
