import { describe, expect, it } from 'vitest';
import {
  addMinutes,
  countsToTwelve,
  lengthText,
  minutesBetween,
  readTime,
  settleTime,
  timesFrom,
  timesIn,
  timesWith,
  timeText,
  writtenOut,
} from './time';

describe('reading what people type', () => {
  it.each([
    ['9', '09:00'],
    ['930', '09:30'],
    ['0930', '09:30'],
    ['9:30', '09:30'],
    ['9.30', '09:30'],
    ['9h30', '09:30'],
    ['9:3', '09:30'],
    ['9:', '09:00'],
    ['937', '09:37'],
    ['1430', '14:30'],
    ['0', '00:00'],
    ['2359', '23:59'],
    [' 7 : 15 ', '07:15'],
  ])('%s is %s', (text, time) => {
    expect(readTime(text)).toBe(time);
  });

  it.each([
    ['2 pm', '14:00'],
    ['2pm', '14:00'],
    ['2:30 p.m.', '14:30'],
    ['930a', '09:30'],
    ['12 am', '00:00'],
    ['12 pm', '12:00'],
    ['12:30 AM', '00:30'],
  ])('%s is %s', (text, time) => {
    expect(readTime(text, 'en-US')).toBe(time);
  });

  it('knows the halves of the day in other languages', () => {
    expect(readTime(timeText('15:30', 'ko-KR', true), 'en-US')).toBeUndefined();
    expect(readTime('3:30 오후', 'ko-KR')).toBe('15:30');
  });

  it.each(['', '25', '24:00', '9:75', '14 pm', '0 am', 'noon', '12345', '-5'])(
    '%s is no time',
    (text) => {
      expect(readTime(text)).toBeUndefined();
    }
  );

  it('writes a wrong time out, so people see what they typed', () => {
    expect(writtenOut('25')).toBe('25:00');
    expect(writtenOut('975')).toBe('09:75');
    expect(writtenOut('noon')).toBe('noon');
  });
});

describe('leaving the field', () => {
  const rules = {
    isAllowed: (time: string) => time <= '18:00',
    write: (time: string) => timeText(time, 'en-GB'),
  };

  it('takes a time that is allowed', () => {
    expect(settleTime('930', rules)).toEqual({ time: '09:30' });
  });

  it('empties the field when nothing is in it', () => {
    expect(settleTime('  ', rules)).toEqual({ time: null });
  });

  it('keeps the wrong words in view and holds no time', () => {
    expect(settleTime('25', rules)).toEqual({ time: null, wrongText: '25:00' });
    expect(settleTime('1830', rules)).toEqual({ time: null, wrongText: '18:30' });
    expect(settleTime('noon', rules)).toEqual({ time: null, wrongText: 'noon' });
  });
});

describe('writing a time', () => {
  it('follows the language', () => {
    expect(timeText('09:30', 'en-GB')).toBe('09:30');
    expect(timeText('09:30', 'en-US')).toBe('9:30 AM');
    expect(timeText('00:05', 'en-GB')).toBe('00:05');
    expect(timeText('00:05', 'en-US')).toBe('12:05 AM');
    expect(countsToTwelve('en-US')).toBe(true);
    expect(countsToTwelve('de-DE')).toBe(false);
  });

  it('reads back everything it writes', () => {
    const times = timesIn({ step: 7 });
    const readBack = (locale: string) =>
      times.map((time) => readTime(timeText(time, locale), locale));
    expect(readBack('en-GB')).toEqual(times);
    expect(readBack('en-US')).toEqual(times);
    expect(readBack('da-DK')).toEqual(times);
  });
});

describe('counting', () => {
  it('goes over midnight', () => {
    expect(addMinutes('23:45', 30)).toBe('00:15');
    expect(addMinutes('00:15', -30)).toBe('23:45');
    expect(minutesBetween('22:00', '07:00')).toBe(540);
    expect(minutesBetween('09:30', '12:00')).toBe(150);
  });

  it('says how long it is', () => {
    expect([0, 45, 120, 150].map(lengthText)).toEqual(['0 min', '45 min', '2 h', '2 h 30 min']);
  });
});

describe('the list', () => {
  it('has steps from the first to the last time', () => {
    expect(timesIn()).toHaveLength(96);
    expect(timesIn({ min: '17:20', max: '18:00' })).toEqual(['17:30', '17:45', '18:00']);
    expect(timesIn({ step: 60, max: '02:30' })).toEqual(['00:00', '01:00', '02:00']);
  });

  it('puts the time of the field into its place', () => {
    expect(timesWith('09:37', { min: '09:30', max: '10:00' })).toEqual([
      '09:30',
      '09:37',
      '09:45',
      '10:00',
    ]);
    expect(timesWith(null, { min: '09:30', max: '09:45' })).toEqual(['09:30', '09:45']);
  });

  it('starts at the time people type', () => {
    expect(timesFrom('930').slice(0, 3)).toEqual(['09:30', '09:45', '10:00']);
    expect(timesFrom('937').slice(0, 3)).toEqual(['09:37', '09:45', '10:00']);
    expect(timesFrom('abc')).toEqual(timesIn());
  });

  it('stays where it is while a number is on its way', () => {
    expect(timesFrom('93')).toEqual(timesFrom('9'));
    expect(timesFrom('25').at(0)).toBe('02:00');
  });

  it('never offers a time outside its limits', () => {
    expect(timesFrom('1830', { max: '18:00' })).toEqual([]);
    expect(timesFrom('6', { min: '08:00', max: '08:30' })).toEqual(['08:00', '08:15', '08:30']);
  });
});
