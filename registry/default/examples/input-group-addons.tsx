import { MailIcon, SearchIcon } from 'lucide-react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';

export function InputGroupAddons() {
  return (
    <div className="flex flex-col gap-4">
      <InputGroup>
        <InputGroupInput
          aria-label="Email"
          autoComplete="email"
          placeholder="e.g. tim@example.com"
          type="email"
        />
        <InputGroupAddon align="inline-end">
          <MailIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Search orders" placeholder="Search orders" type="search" />
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <Badge variant="info">24 open</Badge>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Search pages" placeholder="Search pages" type="search" />
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Search parts" placeholder="Search parts" type="search" />
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <Button size="xs" variant="secondary">
            Search
          </Button>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
