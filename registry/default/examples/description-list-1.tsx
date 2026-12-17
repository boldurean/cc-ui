import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

const facts = [
  { label: 'Supplier', value: 'Hartmann' },
  { label: 'Ordered by', value: 'Fergal Coffey' },
  { label: 'Arrives', value: 'Thursday 17 December' },
  { label: 'Delivery to', value: 'Dublin, Hall 1' },
  { label: 'Invoice', value: undefined },
];

export function DescriptionList1() {
  return (
    <DescriptionList className="w-full max-w-md">
      {facts.map(({ label, value }) => (
        <DescriptionItem key={label}>
          <DescriptionLabel>{label}</DescriptionLabel>
          <DescriptionValue>{value}</DescriptionValue>
        </DescriptionItem>
      ))}
    </DescriptionList>
  );
}
