import { useSelection } from '@/registry/default/hooks/use-selection';
import { Checkbox } from '@/registry/default/ui/checkbox';

type Ticket = { id: string; title: string };

export const Tickets = ({ tickets }: { tickets: Ticket[] }) => {
  const { allCheckbox, checkbox, picked } = useSelection(tickets.map(({ id }) => id));

  return (
    <>
      <Checkbox aria-label="All tickets" {...allCheckbox} />
      {tickets.map(({ id, title }) => (
        <Checkbox aria-label={title} key={id} {...checkbox(id)} />
      ))}
      <p>{picked.length} picked</p>
    </>
  );
};
