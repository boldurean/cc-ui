import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

type OrderFactsProps = { supplier: string; arrives?: string };

export const OrderFacts = ({ supplier, arrives }: OrderFactsProps) => (
  <DescriptionList>
    <DescriptionItem>
      <DescriptionLabel>Supplier</DescriptionLabel>
      <DescriptionValue>{supplier}</DescriptionValue>
    </DescriptionItem>
    <DescriptionItem>
      <DescriptionLabel>Arrives</DescriptionLabel>
      <DescriptionValue>{arrives}</DescriptionValue>
    </DescriptionItem>
  </DescriptionList>
);
