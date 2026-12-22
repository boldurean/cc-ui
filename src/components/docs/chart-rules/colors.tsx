const colors = ['petrol', 'orange', 'amber', 'teal', 'sky', 'gray', 'soft'];

/** The colors of charts, as the page's theme shows them. */
export const ChartColors = () => (
  <ol className="not-prose my-6 grid grid-cols-4 gap-x-1 gap-y-3 sm:grid-cols-7">
    {colors.map((name) => (
      <li className="flex min-w-0 flex-col gap-1.5" key={name}>
        <span
          aria-hidden
          className="h-10 rounded-md"
          style={{ backgroundColor: `var(--chart-${name})` }}
        />
        <span className="font-mono text-[11px] text-foreground leading-4">{name}</span>
      </li>
    ))}
  </ol>
);
