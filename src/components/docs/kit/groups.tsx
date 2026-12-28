import { createContext, type ReactNode, use, useId } from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';

export const all = 'All';
const PickedGroup = createContext(all);

export type GroupProps = { title: string; about: string; children: ReactNode };

export const Group = ({ title, about, children }: GroupProps) => {
  const picked = use(PickedGroup);
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      hidden={picked !== all && picked !== title}
      className="flex flex-col gap-4 [&[hidden]]:hidden"
    >
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <h2 id={headingId} className="text-[22px] leading-7 font-semibold text-foreground">
          {title}
        </h2>
        <p className="text-sm text-muted-foreground">{about}</p>
      </div>
      {children}
    </section>
  );
};

type FilterProps = {
  label: string;
  titles: readonly string[];
  picked: string;
  onPick: (title: string) => void;
};

const Filter = ({ label, titles, picked, onPick }: FilterProps) => (
  <ToggleGroup
    aria-label={label}
    className="flex-wrap gap-2"
    value={[picked]}
    onValueChange={(value) => onPick(value.at(0) ?? picked)}
  >
    {[all, ...titles].map((title) => (
      <ToggleGroupItem
        key={title}
        value={title}
        className="border-input px-3 data-pressed:border-primary data-pressed:bg-primary/4 data-pressed:text-docs-ink dark:data-pressed:border-docs-ink dark:data-pressed:bg-docs-ink/8"
      >
        {title}
      </ToggleGroupItem>
    ))}
  </ToggleGroup>
);

export const Groups = ({ children, ...filter }: FilterProps & { children: ReactNode }) => (
  <PickedGroup value={filter.picked}>
    <div className="@container flex flex-col gap-10">
      <Filter {...filter} />
      {children}
    </div>
  </PickedGroup>
);
