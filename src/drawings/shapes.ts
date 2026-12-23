// The lines and arcs the drawings of the charts are made of. Numbers in, the `d` of a path out.

export type Point = readonly [x: number, y: number];

const short = (value: number) => Number(value.toFixed(2));

export const lineThrough = (points: readonly Point[]) =>
  `M${points.map(([x, y]) => `${short(x)} ${short(y)}`).join('L')}`;

/** Down to the floor on both ends, so the line can be filled. */
export const areaUnder = (points: readonly Point[], floor: number) =>
  `${lineThrough(points)}L${short(points.at(-1)?.[0] ?? 0)} ${floor}L${short(points.at(0)?.[0] ?? 0)} ${floor}Z`;

/** A place on a circle. The share runs from 0 at the top once around to 1. */
export const onCircle = (share: number, radius: number, [x, y]: Point): Point => {
  const angle = (share - 0.25) * 2 * Math.PI;
  return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
};

export const arcBetween = (from: number, to: number, radius: number, center: Point) => {
  const [x, y] = onCircle(from, radius, center);
  const [endX, endY] = onCircle(to, radius, center);
  return `M${short(x)} ${short(y)}A${radius} ${radius} 0 ${to - from > 0.5 ? 1 : 0} 1 ${short(endX)} ${short(endY)}`;
};

/** A soft way from left to right, level at both ends. */
export const flowBetween = ([x, y]: Point, [endX, endY]: Point) => {
  const middle = (x + endX) / 2;
  return `M${x} ${y}C${middle} ${y} ${middle} ${endY} ${endX} ${endY}`;
};
