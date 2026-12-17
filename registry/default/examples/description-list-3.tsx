import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

const lines = [
  { label: '2 rack servers, 1U', value: '€6,840.00' },
  { label: '2 rail kits, 1U', value: '€25.00' },
  { label: 'Delivery', value: 'Free' },
];

export function DescriptionList3() {
  return (
    <DescriptionList className="w-full max-w-md" layout="between">
      {lines.map(({ label, value }) => (
        <DescriptionItem key={label}>
          <DescriptionLabel>{label}</DescriptionLabel>
          <DescriptionValue>{value}</DescriptionValue>
        </DescriptionItem>
      ))}
      <DescriptionItem total>
        <DescriptionLabel>Total</DescriptionLabel>
        <DescriptionValue>€6,865.00</DescriptionValue>
      </DescriptionItem>
    </DescriptionList>
  );
}
