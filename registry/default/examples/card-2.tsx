import { ArrowDownRightIcon, EllipsisIcon } from 'lucide-react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

export function Card2() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle className="font-normal text-muted-foreground text-sm">
          Patch cables in stock
        </CardTitle>
        <CardAction>
          <Menu>
            <MenuTrigger
              render={
                <Button aria-label="Actions for patch cables" size="icon-sm" variant="ghost" />
              }
            >
              <EllipsisIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="end">
              <MenuItem>Order more</MenuItem>
              <MenuItem>See where they are</MenuItem>
            </MenuPopup>
          </Menu>
        </CardAction>
      </CardHeader>
      <CardPanel className="flex items-center gap-2.5">
        <p className="font-bold text-4xl tabular-nums leading-10">340</p>
        <Badge variant="warning">
          <ArrowDownRightIcon aria-hidden="true" />
          <span className="sr-only">Down</span>
          12%
        </Badge>
      </CardPanel>
      <CardFooter>
        <CardDescription>
          Running low, a month ago it was{' '}
          <span className="font-medium text-foreground tabular-nums">386</span>
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
