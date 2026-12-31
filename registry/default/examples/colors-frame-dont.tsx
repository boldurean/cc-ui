import { Badge } from '@/registry/default/ui/badge';
import { Card, CardFrame, CardFrameHeader, CardFrameTitle } from '@/registry/default/ui/card';

const servers = [
  { name: 'web-07', state: 'Healthy', variant: 'success' },
  { name: 'db-02', state: 'Almost full', variant: 'warning' },
  { name: 'mail-01', state: 'Down', variant: 'error' },
] as const;

const Rows = () => (
  <ul>
    {servers.map(({ name, state, variant }) => (
      <li
        className="flex h-10 items-center justify-between border-t px-4 text-sm first:border-t-0"
        key={name}
      >
        {name}
        <Badge variant={variant}>{state}</Badge>
      </li>
    ))}
  </ul>
);

export const ColorsFrameDont = () => (
  <CardFrame className="w-70 max-w-full bg-azure-400 text-start">
    <CardFrameHeader className="py-2">
      <CardFrameTitle className="text-white">Servers in Dublin</CardFrameTitle>
    </CardFrameHeader>
    <Card className="bg-azure-50 dark:bg-azure-950">
      <Rows />
    </Card>
  </CardFrame>
);
