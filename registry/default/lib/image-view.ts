export type Point = { x: number; y: number };
export type Size = { width: number; height: number };
export type View = Point & { zoom: number };
export type Box = Point & Size;
export type Room = { picture: Size; stage: Size };
export type Way = 'next' | 'previous';

export const wholePicture: View = { x: 0, y: 0, zoom: 1 };

const zoomSteps = [1, 1.5, 2, 2.5, 3, 4, 6];
const smallestZoom = 1;
const largestZoom = 6;
const almostTheSame = 0.01;

const between = (value: number, least: number, most: number) =>
  Math.min(Math.max(value, least), most);

const reach = (pictureLength: number, stageLength: number, zoom: number) =>
  Math.max(0, (pictureLength * zoom - stageLength) / 2);

export const keepInView = ({ x, y, zoom }: View, { picture, stage }: Room): View => {
  const mostX = reach(picture.width, stage.width, zoom);
  const mostY = reach(picture.height, stage.height, zoom);
  return { x: between(x, -mostX, mostX), y: between(y, -mostY, mostY), zoom };
};

export const moveBy = (view: View, { x, y }: Point, room: Room) =>
  keepInView({ ...view, x: view.x + x, y: view.y + y }, room);

export const zoomAround = (view: View, wanted: number, { x, y }: Point, room: Room) => {
  const zoom = between(wanted, smallestZoom, largestZoom);
  const growth = zoom / view.zoom;
  return keepInView({ x: x - (x - view.x) * growth, y: y - (y - view.y) * growth, zoom }, room);
};

export const largerStep = (zoom: number) =>
  zoomSteps.find((step) => step > zoom + almostTheSame) ?? largestZoom;

export const smallerStep = (zoom: number) =>
  zoomSteps.findLast((step) => step < zoom - almostTheSame) ?? smallestZoom;

export const isZoomed = ({ zoom }: View) => zoom > smallestZoom + almostTheSame;
export const isLargest = ({ zoom }: View) => zoom > largestZoom - almostTheSame;

export const percentOf = ({ zoom }: View) => `${Math.round(zoom * 100)}%`;

const percent = (share: number) => `${share * 100}%`;

export const partInView = ({ x, y, zoom }: View, { picture, stage }: Room) => {
  const width = Math.min(1, stage.width / (picture.width * zoom));
  const height = Math.min(1, stage.height / (picture.height * zoom));
  return {
    height: percent(height),
    left: percent((1 - width) / 2 - x / (picture.width * zoom)),
    top: percent((1 - height) / 2 - y / (picture.height * zoom)),
    width: percent(width),
  };
};

type TwoFingers = { one: Point; other: Point };

const distanceOf = ({ one, other }: TwoFingers) =>
  Math.max(Math.hypot(one.x - other.x, one.y - other.y), 1);

const middleOf = ({ one, other }: TwoFingers): Point => ({
  x: (one.x + other.x) / 2,
  y: (one.y + other.y) / 2,
});

export const pinchBy = (view: View, before: TwoFingers, after: TwoFingers, room: Room) => {
  const from = middleOf(before);
  const to = middleOf(after);
  const moved = { ...view, x: view.x + to.x - from.x, y: view.y + to.y - from.y };
  return zoomAround(moved, (view.zoom * distanceOf(after)) / distanceOf(before), to, room);
};

const farPull = 72;
const shortPull = 24;
const quickPull = 0.4;

const isFarOrQuick = (length: number, milliseconds: number) =>
  length >= farPull || (length > shortPull && length / Math.max(milliseconds, 1) > quickPull);

export const wayOfSwipe = ({ x, y }: Point, milliseconds: number): Way | undefined => {
  const isSideways = Math.abs(x) > Math.abs(y);
  if (!isSideways || !isFarOrQuick(Math.abs(x), milliseconds)) return undefined;
  return x < 0 ? 'next' : 'previous';
};

export type Goal = 'turn' | 'pull';

export const goalOf = ({ x, y }: Point, canTurn: boolean): Goal =>
  canTurn && Math.abs(x) > Math.abs(y) ? 'turn' : 'pull';

const slipAtTheEnd = 1 / 3;

export const slideTowards = (x: number, neighbors: Partial<Record<Way, unknown>>) => {
  const neighbor = x < 0 ? neighbors.next : neighbors.previous;
  return neighbor === undefined ? x * slipAtTheEnd : x;
};

export const isPulledAway = ({ x, y }: Point, milliseconds: number) =>
  isFarOrQuick(Math.hypot(x, y), milliseconds);

const farthestFade = 400;
const leastGround = 0.4;

export const groundUnder = ({ x, y }: Point) =>
  Math.max(1 - Math.hypot(x, y) / farthestFade, leastGround);

type SmallPicture = Box & { radius: number; isWhole: boolean };

export const flightFrom = (small: SmallPicture, large: Box) => {
  const shares = [small.width / large.width, small.height / large.height];
  const scale = small.isWhole ? Math.min(...shares) : Math.max(...shares);
  const cutOff = (largeLength: number, smallLength: number) =>
    Math.max((largeLength - smallLength / scale) / 2, 0);
  return {
    clip: {
      radius: small.radius / scale,
      x: cutOff(large.width, small.width),
      y: cutOff(large.height, small.height),
    },
    move: {
      x: small.x + small.width / 2 - large.x - large.width / 2,
      y: small.y + small.height / 2 - large.y - large.height / 2,
    },
    scale,
  };
};

export const placeOf = <Image extends { src: string }>(images: readonly Image[], src: string) => {
  const index = Math.max(
    images.findIndex((image) => image.src === src),
    0
  );
  return {
    count: images.length,
    image: images.at(index),
    next: images.at(index + 1),
    number: index + 1,
    previous: index > 0 ? images.at(index - 1) : undefined,
  };
};

const seldomShown = /\.(heic|heif|tiff?)$/i;

export const formatNobodyShows = (name: string) => seldomShown.exec(name)?.at(1)?.toUpperCase();
