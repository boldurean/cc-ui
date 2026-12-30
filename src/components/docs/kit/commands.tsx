import { CopyButton } from '@/components/docs/kit/copy-button';

export type CommandRow = { name: string; note: string; command: string };

export const Commands = ({ rows }: { rows: readonly CommandRow[] }) => (
  <div className="not-prose @container my-6 rounded-xl border">
    <ul className="divide-y">
      {rows.map(({ name, note, command }) => (
        <li
          key={command}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5 py-2.5 ps-4 pe-2.5 text-sm leading-5 @xl:grid-cols-[minmax(0,1fr)_20rem_auto]"
        >
          <div>
            <p className="font-medium text-foreground">{name}</p>
            <p className="text-muted-foreground">{note}</p>
          </div>
          <code className="w-fit max-w-full wrap-anywhere @max-xl:row-start-2">{command}</code>
          <CopyButton className="@max-xl:row-span-2" value={command} />
        </li>
      ))}
    </ul>
  </div>
);
