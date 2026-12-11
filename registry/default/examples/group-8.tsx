import { Group, GroupSeparator, GroupText } from '@/registry/default/ui/group';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

export function Group8() {
  return (
    <Group aria-label="Domain input">
      <Input aria-label="Domain" defaultValue="example" id="domain-suffix" type="text" />
      <GroupSeparator />
      <GroupText render={<Label aria-label="Domain suffix" htmlFor="domain-suffix" />}>
        .com
      </GroupText>
    </Group>
  );
}
