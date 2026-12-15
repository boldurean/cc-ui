import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const roles = [
  { label: 'Site lead', note: 'Does everything and gives out roles', value: 'site-lead' },
  { label: 'Purchasing', note: 'Orders and receives equipment', value: 'purchasing' },
  { label: 'Field engineer', note: 'Sees stock and own visits', value: 'field-engineer' },
];

export function Select27() {
  return (
    <div className="flex w-full max-w-82 items-center gap-3">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
        <AvatarFallback className="bg-ember-400/12 text-[.625rem] text-ember-700 dark:bg-ember-300/16 dark:text-ember-300">
          FC
        </AvatarFallback>
      </Avatar>
      <p className="min-w-0 flex-1 truncate font-medium text-sm">Fergal Coffey</p>
      <Select defaultValue="purchasing" items={roles}>
        <SelectTrigger aria-label="Role of Fergal Coffey" className="w-fit min-w-0">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup align="end" alignItemWithTrigger={false}>
          {roles.map(({ label, note, value }) => (
            <SelectItem className="py-1.5" key={value} value={value}>
              <span className="block font-medium text-sm leading-5">{label}</span>
              <span className="block text-muted-foreground text-xs leading-4">{note}</span>
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
}
