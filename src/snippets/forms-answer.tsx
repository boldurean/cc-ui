import { revalidateLogic, useForm } from '@tanstack/react-form';
import { CircleAlertIcon } from 'lucide-react';
import { Alert, AlertTitle } from '@/registry/default/ui/alert';

type Truck = { day: string; time: string; code: string };
type Answer = 'booked' | 'taken' | 'wrongCode';

const whatToSay = {
  booked: undefined,
  taken: 'Another truck is at the dock then. Pick another day or another time.',
  wrongCode: { fields: { code: 'This is not the code we sent' } },
};

export const useTruckForm = (book: (truck: Truck) => Promise<Answer>) =>
  useForm({
    defaultValues: { day: '', time: '', code: '' },
    validationLogic: revalidateLogic(),
    validators: {
      onSubmitAsync: ({ value }) =>
        book(value).then(
          (answer) => whatToSay[answer],
          () => 'The server does not answer. Try again in a minute.'
        ),
    },
  });

export const Problem = ({ form }: { form: ReturnType<typeof useTruckForm> }) => (
  <form.Subscribe selector={({ errorMap }) => errorMap.onSubmit}>
    {(problem) =>
      typeof problem === 'string' && (
        <Alert variant="error">
          <CircleAlertIcon aria-hidden="true" />
          <AlertTitle>{problem}</AlertTitle>
        </Alert>
      )
    }
  </form.Subscribe>
);
