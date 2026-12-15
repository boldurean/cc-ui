import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const linkClassName =
  'rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-primary';

const rules = [
  'Send it back within 30 days.',
  'Use the box it came in.',
  'Write the order number on top.',
];

const FirstPage = () => (
  <div className="-mx-3 -mt-3 rounded-md bg-muted px-6 pt-4">
    <div className="flex flex-col gap-2 rounded-t-sm border border-b-0 bg-popover px-5 pt-4 pb-5 text-xs">
      <p className="font-semibold text-sm">Return rules</p>
      <ol className="flex list-inside list-decimal flex-col gap-1.5 text-muted-foreground">
        {rules.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ol>
      <div aria-hidden="true" className="flex flex-col gap-2 pt-1">
        <span className="h-1 rounded-full bg-foreground/10" />
        <span className="h-1 w-3/4 rounded-full bg-foreground/10" />
      </div>
    </div>
  </div>
);

const DocumentCard = () => (
  <div className="flex flex-col gap-3">
    <FirstPage />
    <div>
      <p className="font-medium leading-5">Return rules.pdf</p>
      <p className="text-muted-foreground text-xs leading-4">3 pages, changed on 2 December</p>
    </div>
  </div>
);

export function PreviewCard10() {
  return (
    <p className="w-full max-w-82 rounded-xl bg-muted px-4 py-3 text-sm">
      Two SSDs came broken. Before you send them back, read the{' '}
      <PreviewCard>
        <PreviewCardTrigger className={linkClassName} href="#return-rules">
          return rules
        </PreviewCardTrigger>
        <PreviewCardPopup align="end" className="w-74">
          <DocumentCard />
        </PreviewCardPopup>
      </PreviewCard>
      .
    </p>
  );
}
