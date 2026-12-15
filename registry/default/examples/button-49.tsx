import { ArrowUpRightIcon, DownloadIcon } from 'lucide-react';
import { buttonVariants } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';

const cableList = ['Cable,From,To', 'PC-01,B4 unit 12,B5 unit 40', 'PC-02,B4 unit 14,B5 unit 41'];

const documents = [
  {
    name: 'Rack plan',
    note: 'Dublin, hall 1, changed yesterday',
    size: 'PDF, 2.4 MB',
    action: 'Open',
    Icon: ArrowUpRightIcon,
    link: { href: '#rack-plan' },
  },
  {
    name: 'Cable list',
    note: 'Rack B4 to rack B5',
    size: 'CSV, 1 KB',
    action: 'Download',
    Icon: DownloadIcon,
    link: {
      href: `data:text/csv;charset=utf-8,${encodeURIComponent(cableList.join('\n'))}`,
      download: 'cable-list.csv',
    },
  },
];

// The look of a button on a real link, so it can open in a new tab and is read out as a link.
const DocumentCard = ({ name, note, size, action, Icon, link }: (typeof documents)[number]) => (
  <Card render={<li />}>
    <CardHeader>
      <CardTitle>{name}</CardTitle>
      <CardDescription>{note}</CardDescription>
    </CardHeader>
    <CardFooter className="mt-auto">
      <CardDescription>{size}</CardDescription>
      <a
        {...link}
        aria-label={`${action} ${name}`}
        className={buttonVariants({ variant: 'outline' })}
      >
        <Icon aria-hidden="true" />
        {action}
      </a>
    </CardFooter>
  </Card>
);

export function Button49() {
  return (
    <div className="@container w-full max-w-2xl">
      <ul aria-label="Documents" className="grid grid-cols-2 gap-3 @max-md:grid-cols-1">
        {documents.map((item) => (
          <DocumentCard key={item.name} {...item} />
        ))}
      </ul>
    </div>
  );
}
