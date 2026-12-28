const minutesInDay = 1440;
const firstTime = '00:00';
const lastTime = '23:59';

const twoDigits = (value: number) => String(value).padStart(2, '0');

export const minutesOf = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return (hours ?? 0) * 60 + (minutes ?? 0);
};

export const timeOf = (minutes: number) => {
  const minuteOfDay = ((minutes % minutesInDay) + minutesInDay) % minutesInDay;
  return `${twoDigits(Math.floor(minuteOfDay / 60))}:${twoDigits(minuteOfDay % 60)}`;
};

export const addMinutes = (time: string, minutes: number) => timeOf(minutesOf(time) + minutes);

export const minutesBetween = (from: string, until: string) =>
  (minutesOf(until) - minutesOf(from) + minutesInDay) % minutesInDay;

export const lengthText = (minutes: number) =>
  [
    { amount: Math.floor(minutes / 60), unit: 'h' },
    { amount: minutes % 60, unit: 'min' },
  ]
    .filter(({ amount, unit }) => amount > 0 || (minutes === 0 && unit === 'min'))
    .map(({ amount, unit }) => `${amount} ${unit}`)
    .join(' ');

const someDayInUtcAt = (time: string) => new Date(Date.UTC(2026, 0, 1, 0, minutesOf(time)));

export const countsToTwelve = (locale?: string) =>
  new Intl.DateTimeFormat(locale, { hour: 'numeric' }).resolvedOptions().hour12 === true;

const withPlainSpaces = (text: string) => text.replaceAll(/\s/g, ' ');

export const timeText = (time: string, locale?: string, isTwelve = countsToTwelve(locale)) =>
  withPlainSpaces(
    new Intl.DateTimeFormat(locale, {
      hour: isTwelve ? 'numeric' : '2-digit',
      hourCycle: isTwelve ? 'h12' : 'h23',
      minute: '2-digit',
      timeZone: 'UTC',
    }).format(someDayInUtcAt(time))
  );

type HalfOfDay = 'am' | 'pm';

const localHalfOfDay = (time: string, locale?: string) =>
  new Intl.DateTimeFormat(locale, { hour: 'numeric', hourCycle: 'h12', timeZone: 'UTC' })
    .formatToParts(someDayInUtcAt(time))
    .find(({ type }) => type === 'dayPeriod')
    ?.value.toLowerCase();

const halfOfDayFrom = (word: string, locale?: string): HalfOfDay | undefined => {
  const letters = word.replaceAll(/[.\s]/g, '');
  if (/^am?$/.test(letters) || word === localHalfOfDay('09:00', locale)) return 'am';
  if (/^pm?$/.test(letters) || word === localHalfOfDay('15:00', locale)) return 'pm';
  return undefined;
};

type TypedTime = { hours: number; minutes: number; half?: HalfOfDay };

const hoursWithMaybeMinutes = /^(\d{1,2})(?:\s*[:.,h]\s*(\d{0,2}))?$/;
const hoursThenTwoMinuteDigits = /^(\d{1,2})(\d{2})$/;
const numberThenWord = /^([\d:.,h\s]*\d[:.,h]?)\s*(\D*)$/;

const numbersIn = (text: string) => {
  const [, hours, minutes = ''] =
    hoursWithMaybeMinutes.exec(text) ?? hoursThenTwoMinuteDigits.exec(text) ?? [];
  return hours === undefined
    ? undefined
    : { hours: Number(hours), minutes: Number(minutes.padEnd(2, '0')) };
};

const typedTimeIn = (text: string, locale?: string): TypedTime | undefined => {
  const [, number = '', word = ''] = numberThenWord.exec(text.trim().toLowerCase()) ?? [];
  const numbers = numbersIn(number.trim());
  if (numbers === undefined || word === '') return numbers;
  const half = halfOfDayFrom(word.trim(), locale);
  return half && { ...numbers, half };
};

const hourOfDay = ({ hours, half }: TypedTime) => {
  if (half === undefined) return hours <= 23 ? hours : undefined;
  if (hours < 1 || hours > 12) return undefined;
  return (hours % 12) + (half === 'pm' ? 12 : 0);
};

export const readTime = (text: string, locale?: string) => {
  const typed = typedTimeIn(text, locale);
  const hour = typed && hourOfDay(typed);
  if (typed === undefined || hour === undefined || typed.minutes > 59) return undefined;
  return `${twoDigits(hour)}:${twoDigits(typed.minutes)}`;
};

export const writtenOut = (text: string) => {
  const numbers = numbersIn(text.trim());
  return numbers ? `${twoDigits(numbers.hours)}:${twoDigits(numbers.minutes)}` : text.trim();
};

type Settling = {
  locale?: string;
  isAllowed: (time: string) => boolean;
  write: (time: string) => string;
};
export type SettledTime = { time: string | null; wrongText?: string };

export const settleTime = (text: string, { locale, isAllowed, write }: Settling): SettledTime => {
  if (text.trim() === '') return { time: null };
  const time = readTime(text, locale);
  if (time === undefined) return { time: null, wrongText: writtenOut(text) };
  return isAllowed(time) ? { time } : { time: null, wrongText: write(time) };
};

type TimeRange = { min?: string; max?: string; step?: number };

export const timesIn = ({ min = firstTime, max = lastTime, step = 15 }: TimeRange = {}) =>
  Array.from({ length: Math.ceil(minutesInDay / step) }, (_, index) => timeOf(index * step)).filter(
    (time) => time >= min && time <= max
  );

const withTimeInOrder = (times: string[], time?: string | null) =>
  time && !times.includes(time) ? [...times, time].toSorted() : times;

export const timesWith = (value: string | null, range?: TimeRange) =>
  withTimeInOrder(timesIn(range), value);

const longestReadableStart = (text: string, locale?: string): string | undefined =>
  text === ''
    ? undefined
    : (readTime(text, locale) ?? longestReadableStart(text.slice(0, -1), locale));

export const timesFrom = (text: string, range: TimeRange = {}, locale?: string) => {
  const { min = firstTime, max = lastTime } = range;
  const start = longestReadableStart(text.trim(), locale) ?? min;
  const isMeantExactly = readTime(text, locale) === start && start >= min && start <= max;
  const laterTimes = timesIn(range).filter((time) => time >= start);
  return isMeantExactly ? withTimeInOrder(laterTimes, start) : laterTimes;
};
