import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';

const shapes = [
  { initials: 'H', name: 'Hartmann', radius: 'rounded-sm' },
  { initials: 'N', name: 'Northlink', radius: 'rounded-lg' },
  { initials: 'TC', name: 'Tim Collins', radius: 'rounded-full' },
];

export function Avatar4() {
  return (
    <div className="flex items-center gap-4">
      {shapes.map(({ initials, name, radius }) => (
        <Avatar className={radius} key={name}>
          <AvatarFallback>
            <span aria-hidden="true">{initials}</span>
            <span className="sr-only">{name}</span>
          </AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}
