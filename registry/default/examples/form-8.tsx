'use client';

import { type FormEvent, type ReactNode, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Field, FieldError, FieldItem, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';
import { Input } from '@/registry/default/ui/input';

const sites = ['Dublin', 'Cork', 'Leeds', 'Bristol'];

type SectionProps = { title: string; note: string; children: ReactNode };

const Section = ({ title, note, children }: SectionProps) => (
  <Fieldset className="grid min-w-0 grid-cols-[1fr_2fr] gap-x-8 gap-y-5 border-t py-6 @max-lg:grid-cols-1">
    <div className="flex flex-col gap-1">
      <FieldsetLegend className="text-sm leading-5">{title}</FieldsetLegend>
      <p className="text-muted-foreground text-sm">{note}</p>
    </div>
    <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-5 @max-sm:grid-cols-1">{children}</div>
  </Fieldset>
);

const CompanySection = () => (
  <Section note="As it stands on their bills" title="Company">
    <Field name="name">
      <FieldLabel>Name</FieldLabel>
      <Input defaultValue="Northlink" required />
      <FieldError>Give the supplier a name</FieldError>
    </Field>
    <Field name="customerNumber">
      <FieldLabel>Our customer number</FieldLabel>
      <Input defaultValue="NL-2041" />
    </Field>
    <Field className="col-span-full" name="goods">
      <FieldLabel>What they sell</FieldLabel>
      <Input defaultValue="Switches, firewalls and SSDs" />
    </Field>
  </Section>
);

const ContactSection = () => (
  <Section note="Where our orders go" title="Contact">
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input defaultValue="northlink@example.com" required type="email" />
      <FieldError>Type their whole email</FieldError>
    </Field>
    <Field name="phone">
      <FieldLabel>Phone</FieldLabel>
      <Input defaultValue="+44 117 496 0142" type="tel" />
    </Field>
  </Section>
);

const SitesField = () => (
  <Field className="col-span-full" name="sites" render={(props) => <Fieldset {...props} />}>
    <FieldsetLegend className="font-medium text-sm leading-4">Delivers to</FieldsetLegend>
    <CheckboxGroup
      className="flex-row flex-wrap gap-x-5 gap-y-3 pt-1"
      defaultValue={['Dublin', 'Cork']}
    >
      {sites.map((site) => (
        <FieldItem key={site}>
          <FieldLabel className="font-normal">
            <Checkbox value={site} />
            {site}
          </FieldLabel>
        </FieldItem>
      ))}
    </CheckboxGroup>
  </Field>
);

const DeliverySection = () => (
  <Section note="Used to plan new orders" title="Delivery">
    <Field name="days">
      <FieldLabel>Arrives within</FieldLabel>
      <InputGroup>
        <InputGroupInput defaultValue="4" inputMode="numeric" pattern="\d+" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>working days</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <FieldError>Type a number of days</FieldError>
    </Field>
    <Field name="smallestOrder">
      <FieldLabel>Smallest order</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>€</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput defaultValue="200" inputMode="numeric" pattern="\d+" />
      </InputGroup>
      <FieldError>Type whole euros</FieldError>
    </Field>
    <SitesField />
  </Section>
);

export function Form8() {
  const [answer, setAnswer] = useState('');

  const addSupplier = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAnswer(`${new FormData(event.currentTarget).get('name')} is added`);
  };

  return (
    <Form className="@container w-full max-w-2xl" onSubmit={addSupplier}>
      <p className="pb-5 font-bold font-heading text-xl leading-6">New supplier</p>
      <CompanySection />
      <ContactSection />
      <DeliverySection />
      <div className="flex flex-wrap items-center justify-end gap-2 border-t pt-4">
        <p aria-live="polite" className="flex-1 text-muted-foreground text-sm @max-sm:basis-full">
          {answer}
        </p>
        <Button onClick={() => setAnswer('Draft saved')} type="button" variant="outline">
          Save as draft
        </Button>
        <Button type="submit">Add supplier</Button>
      </div>
    </Form>
  );
}
