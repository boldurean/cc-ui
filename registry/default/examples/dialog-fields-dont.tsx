import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

// Don't: white fields on the white dialog. A picture of a dialog, so nothing in it takes focus.
export const DialogFieldsDont = () => (
  <div
    className="w-full max-w-72 overflow-clip rounded-2xl border bg-popover bg-clip-padding text-start text-popover-foreground shadow-lg/5"
    inert
  >
    <div className="flex flex-col gap-1 px-6 pt-5 pb-4">
      <p className="font-bold text-lg/6">Edit profile</p>
      <p className="text-muted-foreground text-sm">People see this next to your orders.</p>
    </div>
    <div className="flex flex-col gap-4 px-6 pb-6">
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input defaultValue="Margaret Welsh" />
      </Field>
      <Field>
        <FieldLabel>Username</FieldLabel>
        <Input defaultValue="@maggie.welsh" />
      </Field>
    </div>
    <div className="flex justify-end gap-2 border-t bg-muted/72 px-6 py-3">
      <Button size="sm" variant="ghost">
        Cancel
      </Button>
      <Button size="sm">Save</Button>
    </div>
  </div>
);
