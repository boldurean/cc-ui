import { circle, ease, lineBetween, middleOf, part, soft, type Spot } from '@/drawings/geometry';
import { Dot, Ink, Joint, Label, makePlan } from '@/drawings/plan';

type Place = Spot & { name: string; up?: string };

const home: Place = { name: 'Home', x: 240, y: 32 };
const places: Record<string, Place> = {
  home,
  sites: { name: 'Sites', x: 100, y: 98, up: 'home' },
  stock: { name: 'Stock', x: 252, y: 98, up: 'home' },
  people: { name: 'People', x: 388, y: 98, up: 'home' },
  dublin: { name: 'Dublin', x: 44, y: 164, up: 'sites' },
  leeds: { name: 'Leeds', x: 100, y: 164, up: 'sites' },
  cork: { name: 'Cork', x: 156, y: 164, up: 'sites' },
  racks: { name: 'Racks', x: 224, y: 164, up: 'stock' },
  parts: { name: 'Parts', x: 280, y: 164, up: 'stock' },
  teams: { name: 'Teams', x: 360, y: 164, up: 'people' },
  rota: { name: 'Rota', x: 416, y: 164, up: 'people' },
};
const walks = [
  ['dublin', 'sites', 'home', 'stock', 'parts'],
  ['parts', 'stock', 'home', 'people', 'rota'],
  ['rota', 'people', 'home', 'sites', 'dublin'],
];
const stays = 1.4;
const takes = 3.1;
const node = 6;
const ring = 13;
const lowest = 164;
const crumbs = [150, 240, 330];

const placeOf = (key: string) => places[key] ?? home;
const trailTo = (key: string): string[] => {
  const { up } = placeOf(key);
  return up ? [...trailTo(up), key] : [key];
};

const walkAt = (time: number) => {
  const turn = Math.floor(time / takes);
  const walk = walks.at(turn) ?? [];
  const gone = 4 * ease(part(time, turn * takes + stays, (turn + 1) * takes));
  const step = Math.min(3, Math.floor(gone));
  const [from, to] = [walk.at(step) ?? 'home', walk.at(step + 1) ?? 'home'];
  return {
    here: middleOf(placeOf(from), placeOf(to), gone - step),
    trail: trailTo(placeOf(from).up === to ? to : from),
    target: trailTo((gone < 2 ? walk.at(0) : walk.at(-1)) ?? 'home'),
    depth: Math.abs(gone - 2),
  };
};

const links = Object.values(places)
  .map((place) => (place.up ? lineBetween(placeOf(place.up), place, node) : ''))
  .join('');

const Crumbs = ({ target, depth }: { target: readonly string[]; depth: number }) =>
  crumbs.map((x, level) => {
    const shown = level === 0 ? 1 : soft(depth, level - 0.6, level - 0.1);
    return (
      <g key={x} opacity={shown}>
        <Label quiet={level < 2} x={x} y={228}>
          {placeOf(target.at(level) ?? 'home').name}
        </Label>
        {level > 0 ? (
          <Label quiet x={x - 45} y={228}>
            /
          </Label>
        ) : null}
      </g>
    );
  });

export const { Hero, Compact, Still } = makePlan({
  loop: walks.length * takes,
  still: 0.6,
  compact: { x: 12, y: 16, width: 456, height: 166 },
  draw: (time) => {
    const { here, trail, target, depth } = walkAt(time);
    const way = trail.map(placeOf);
    const walked = way
      .slice(1)
      .map((place, index) => lineBetween(way.at(index) ?? home, place, node));

    return (
      <>
        <Ink as="guide" d="M12 32H468M12 98H468M12 164H468" />
        <Ink as="detail" d={links} />
        <Ink d={walked.join('') + lineBetween(way.at(-1) ?? home, here, node, ring)} />
        {Object.entries(places).map(([key, place]) => (
          <g key={key}>
            <g opacity={trail.includes(key) ? 1 : 0.45}>
              <Joint x={place.x} y={place.y} r={node} />
            </g>
            {place.y === lowest ? (
              <Label quiet x={place.x} y={place.y + 24}>
                {place.name}
              </Label>
            ) : null}
          </g>
        ))}
        <Ink d={circle(here.x, here.y, ring)} />
        <Dot x={here.x} y={here.y} r={2.5} />
        <Crumbs target={target} depth={depth} />
      </>
    );
  },
});
