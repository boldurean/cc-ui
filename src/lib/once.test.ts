import { expect, test } from 'vitest';
import { once } from '@/lib/once';

const answerOf = (promise: Promise<unknown>) => Object.fromEntries(Object.entries(promise));

test('gives the same promise for the same name', () => {
  const load = once((name) => Promise.resolve(`file of ${name}`));

  expect(load('button')).toBe(load('button'));
  expect(load('button')).not.toBe(load('table'));
});

test('carries the answer, so React reads it without a pause', async () => {
  const load = once((name) => Promise.resolve(`file of ${name}`));
  await load('button');

  expect(answerOf(load('button'))).toEqual({ status: 'fulfilled', value: 'file of button' });
});

test('carries the reason when a file is missing', async () => {
  const reason = new Error('gone');
  const load = once(() => Promise.reject(reason));
  await load('button').catch(() => undefined);

  expect(answerOf(load('button'))).toEqual({ status: 'rejected', reason });
});
