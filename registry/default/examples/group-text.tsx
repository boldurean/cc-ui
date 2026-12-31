import { Group, GroupSeparator, GroupText } from '@/registry/default/ui/group';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

export const GroupWithText = () => (
  <div className="flex flex-col gap-5">
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor="site-address">Site address</Label>
      <Group aria-label="Site address">
        <GroupText render={<Label htmlFor="site-address" />}>https://</GroupText>
        <GroupSeparator />
        <Input aria-label="Site address" defaultValue="example.com" id="site-address" type="text" />
      </Group>
    </div>
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor="domain-name">Domain name</Label>
      <Group aria-label="Domain name">
        <Input aria-label="Domain name" defaultValue="example" id="domain-name" type="text" />
        <GroupSeparator />
        <GroupText render={<Label htmlFor="domain-name" />}>.com</GroupText>
      </Group>
    </div>
  </div>
);
