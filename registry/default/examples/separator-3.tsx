'use client';

import { ScanBarcodeIcon } from 'lucide-react';
import { type FormEvent, useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import { Separator } from '@/registry/default/ui/separator';

const laptop = { serial: 'LT-30418', answer: '14-inch laptop, given out in March 2023' };

const answerTo = (serial: string) =>
  serial.trim().toUpperCase() === laptop.serial
    ? laptop.answer
    : 'No laptop has this number, check the label again';

const Or = () => (
  <div className="flex items-center gap-3 text-muted-foreground text-xs">
    <Separator className="flex-1" />
    or
    <Separator className="flex-1" />
  </div>
);

type SerialFormProps = { serial: string; onChange: (serial: string) => void; onFind: () => void };

const SerialForm = ({ serial, onChange, onFind }: SerialFormProps) => {
  const id = useId();
  const find = (event: FormEvent) => {
    event.preventDefault();
    onFind();
  };

  return (
    <form className="flex flex-col gap-2" onSubmit={find}>
      <Label htmlFor={id}>Serial number</Label>
      <div className="flex gap-2">
        <Input
          autoComplete="off"
          className="min-w-0 flex-1"
          id={id}
          onValueChange={onChange}
          placeholder="e.g. LT-30418"
          required
          value={serial}
        />
        <Button type="submit" variant="outline">
          Find
        </Button>
      </div>
    </form>
  );
};

export function Separator3() {
  const [serial, setSerial] = useState('');
  const [answer, setAnswer] = useState('');

  const scan = () => {
    setSerial(laptop.serial);
    setAnswer(laptop.answer);
  };
  const change = (next: string) => {
    setSerial(next);
    setAnswer('');
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Take a laptop back</CardTitle>
        <CardDescription>We wipe it for the next new starter</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <Button className="w-full" icon={<ScanBarcodeIcon aria-hidden="true" />} onClick={scan}>
          Scan the label
        </Button>
        <Or />
        <div>
          <SerialForm
            onChange={change}
            onFind={() => setAnswer(answerTo(serial))}
            serial={serial}
          />
          <p aria-live="polite" className="min-h-6 pt-2 text-muted-foreground text-xs leading-4">
            {answer === '' ? 'You find it on the bottom of the laptop' : answer}
          </p>
        </div>
      </CardPanel>
    </Card>
  );
}
