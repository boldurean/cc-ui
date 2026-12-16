import { Group, GroupSeparator, GroupText } from '@/registry/default/ui/group';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

export function Group8() {
  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor="domain-suffix">Domain</Label>
      <Group aria-label="Domain">
        <Input aria-label="Domain" defaultValue="example" id="domain-suffix" type="text" />
        <GroupSeparator />
        <GroupText render={<Label htmlFor="domain-suffix" />}>.com</GroupText>
      </Group>
    </div>
  );
}
