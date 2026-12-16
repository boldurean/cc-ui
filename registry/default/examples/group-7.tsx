import { Group, GroupSeparator, GroupText } from '@/registry/default/ui/group';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

export function Group7() {
  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor="domain">Domain</Label>
      <Group aria-label="Domain">
        <GroupText render={<Label htmlFor="domain" />}>https://</GroupText>
        <GroupSeparator />
        <Input aria-label="Domain" defaultValue="example.com" id="domain" type="text" />
      </Group>
    </div>
  );
}
