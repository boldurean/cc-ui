import { useForm } from '@tanstack/react-form';
import { Autocomplete, AutocompleteInput } from '@/registry/default/ui/autocomplete';
import { Calendar } from '@/registry/default/ui/calendar';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Combobox, ComboboxInput } from '@/registry/default/ui/combobox';
import { FileUpload, FileUploadTrigger } from '@/registry/default/ui/file-upload';
import { Input } from '@/registry/default/ui/input';
import { Listbox, ListboxItem, ListboxList } from '@/registry/default/ui/listbox';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';
import { PasswordField } from '@/registry/default/ui/password-field';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import { Select, SelectTrigger, SelectValue } from '@/registry/default/ui/select';
import { Slider } from '@/registry/default/ui/slider';
import { Switch } from '@/registry/default/ui/switch';
import { Textarea } from '@/registry/default/ui/textarea';
import { TimeField } from '@/registry/default/ui/time-field';

type Values = {
  text: string;
  pieces: number | null;
  site: string | null;
  sites: string[];
  isUrgent: boolean;
  level: number;
  day: Date | undefined;
  time: string | null;
  files: File[];
};

const sites = ['Dublin', 'Leeds', 'Bristol', 'Cork'];

export const EveryControl = ({ defaultValues }: { defaultValues: Values }) => {
  const form = useForm({ defaultValues });

  return (
    <form>
      <form.Field name="text">
        {({ state: { value }, handleChange }) => (
          <>
            <Input onValueChange={handleChange} value={value} />
            <PasswordField onValueChange={handleChange} value={value} />
            <Textarea onChange={({ target }) => handleChange(target.value)} value={value} />
            <OTPField length={1} onValueChange={handleChange} value={value}>
              <OTPFieldInput />
            </OTPField>
            <Autocomplete items={sites} onValueChange={handleChange} value={value}>
              <AutocompleteInput />
            </Autocomplete>
          </>
        )}
      </form.Field>
      <form.Field name="pieces">
        {({ state: { value }, handleChange }) => (
          <NumberField onValueChange={handleChange} value={value}>
            <NumberFieldGroup>
              <NumberFieldInput />
            </NumberFieldGroup>
          </NumberField>
        )}
      </form.Field>
      <form.Field name="site">
        {({ state: { value }, handleChange }) => (
          <>
            <Select onValueChange={handleChange} value={value}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
            </Select>
            <Combobox items={sites} onValueChange={handleChange} value={value}>
              <ComboboxInput />
            </Combobox>
            <Listbox onValueChange={handleChange} value={value}>
              <ListboxList>
                <ListboxItem value="Dublin">Dublin</ListboxItem>
              </ListboxList>
            </Listbox>
            <RadioGroup onValueChange={handleChange} value={value}>
              <Radio value="Dublin" />
            </RadioGroup>
          </>
        )}
      </form.Field>
      <form.Field name="sites">
        {({ state: { value }, handleChange }) => (
          <CheckboxGroup onValueChange={handleChange} value={value}>
            <Checkbox value="Dublin" />
          </CheckboxGroup>
        )}
      </form.Field>
      <form.Field name="isUrgent">
        {({ state: { value }, handleChange }) => (
          <>
            <Checkbox checked={value} onCheckedChange={handleChange} />
            <Switch checked={value} onCheckedChange={handleChange} />
          </>
        )}
      </form.Field>
      <form.Field name="level">
        {({ state: { value }, handleChange }) => (
          <Slider onValueChange={handleChange} value={value} />
        )}
      </form.Field>
      <form.Field name="day">
        {({ state: { value }, handleChange }) => (
          <Calendar mode="single" onSelect={handleChange} selected={value} />
        )}
      </form.Field>
      <form.Field name="time">
        {({ state: { value }, handleChange }) => (
          <TimeField onValueChange={handleChange} value={value} />
        )}
      </form.Field>
      <form.Field name="files">
        {({ state: { value }, handleChange }) => (
          <FileUpload multiple onFilesAdd={(files) => handleChange([...value, ...files])}>
            <FileUploadTrigger>Choose files</FileUploadTrigger>
          </FileUpload>
        )}
      </form.Field>
    </form>
  );
};
