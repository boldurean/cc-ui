import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

const facts = [
  { label: 'Model', value: 'Rack server, 1U' },
  { label: 'Serial number', value: 'SN-7731-0048' },
  { label: 'Place', value: 'Rack A4, unit 12' },
  { label: 'Memory', value: '256 GB' },
  { label: 'Disks', value: '8 of 10' },
  { label: 'Support until', value: '30 June 2028' },
];

export function DescriptionList2() {
  return (
    <DescriptionList className="w-full max-w-md" layout="stacked">
      {facts.map(({ label, value }) => (
        <DescriptionItem key={label}>
          <DescriptionLabel>{label}</DescriptionLabel>
          <DescriptionValue>{value}</DescriptionValue>
        </DescriptionItem>
      ))}
    </DescriptionList>
  );
}
