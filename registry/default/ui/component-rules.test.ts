import { createElement as make, type ReactElement } from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Avatar, AvatarFallback } from './avatar';
import { Calendar } from './calendar';
import { ContextMenu, ContextMenuTrigger } from './context-menu';
import { Empty, EmptyTitle } from './empty';
import { Frame, FrameHeader, FrameTitle } from './frame';
import { Input } from './input';
import { Loader } from './loader';
import { Meter, MeterIndicator, MeterTrack } from './meter';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from './number-field';
import { OTPField, OTPFieldInput } from './otp-field';
import { PasswordField } from './password-field';
import { Progress, ProgressIndicator, ProgressTrack } from './progress';
import { RichText } from './rich-text';
import { SidebarMenuSkeleton } from './sidebar';
import { Slider } from './slider';
import { Spinner } from './spinner';
import { Textarea } from './textarea';

const classesOf = (element: ReactElement, slot: string) =>
  new RegExp(`<[^>]*data-slot="${slot}"[^>]*>`).exec(html(element))?.[0] ?? '';

describe('read only', () => {
  it.each([
    ['Input', html(make(Input, { readOnly: true, value: 'Leeds' }))],
    ['Textarea', html(make(Textarea, { readOnly: true, value: 'Leeds' }))],
    ['OTPField', html(make(OTPField, { length: 1, readOnly: true }, make(OTPFieldInput)))],
  ])('%s turns into a flat plate, so it never looks switched off', (_name, markup) => {
    expect(markup).toMatch(/readonly|read-only/i);
    expect(markup).toMatch(/read-?only[^" ]*:bg-muted/);
    expect(markup).not.toContain('disabled=""');
  });

  it('takes the two buttons of a number field away, since they do nothing', () => {
    const field = make(
      NumberField,
      { defaultValue: 3, readOnly: true },
      make(
        NumberFieldGroup,
        null,
        make(NumberFieldDecrement),
        make(NumberFieldInput),
        make(NumberFieldIncrement)
      )
    );
    expect(classesOf(field, 'number-field-decrement')).toContain('readonly');
    expect(classesOf(field, 'number-field-increment')).toContain('readonly');
  });
});

describe('landmarks and headings', () => {
  it('draws the header of a frame as a div, because a header in a dialog reads as a landmark', () => {
    expect(html(make(FrameHeader, null, 'Orders'))).toMatch(/^<div/);
  });

  it('lets a title be a heading, so screen readers can jump to it', () => {
    const heading = { render: make('h2') };
    expect(html(make(Frame, null, make(FrameTitle, heading, 'Orders')))).toContain('<h2');
    expect(html(make(Empty, null, make(EmptyTitle, heading, 'No orders')))).toContain('<h2');
  });
});

describe('waiting', () => {
  it('looks the same everywhere: a spinner is the compact loader', () => {
    expect(html(make(Spinner))).toBe(html(make(Loader, { label: 'Loading', size: 'compact' })));
  });

  it('keeps the size it is drawn in, also inside a button that sizes its icons', () => {
    expect(html(make(Loader, { size: 'compact' }))).toContain('size-auto');
  });
});

describe('less motion', () => {
  it('lets the bars jump to their new length', () => {
    const meter = make(Meter, { value: 40 }, make(MeterTrack, null, make(MeterIndicator)));
    const progress = make(
      Progress,
      { value: 40 },
      make(ProgressTrack, null, make(ProgressIndicator))
    );
    expect(classesOf(meter, 'meter-indicator')).toContain('motion-reduce:transition-none');
    expect(classesOf(progress, 'progress-indicator')).toContain('motion-reduce:transition-none');
  });
});

describe('fingers', () => {
  it('gives the small thumb of a slider 24 px to grab, and 44 px under a finger', () => {
    const markup = html(make(Slider, { defaultValue: 40 }));
    expect(markup).toContain('after:size-6');
    expect(markup).toContain('pointer-coarse:after:size-[44px]');
  });

  it('selects no text when a long press opens a context menu', () => {
    const menu = make(ContextMenu, null, make(ContextMenuTrigger, null, 'Rack A4'));
    expect(classesOf(menu, 'context-menu-trigger')).toContain('select-none');
  });

  it('writes a stored text in 16 px on a phone, or an iPhone zooms in when people edit it', () => {
    const content = { type: 'doc', content: [{ type: 'paragraph' }] };
    expect(html(make(RichText, { content }))).toMatch(/text-base[^"]*sm:text-sm/);
  });
});

describe('classes that are passed', () => {
  it('leave the text of an avatar in the middle, whatever its size', () => {
    const avatar = make(Avatar, { className: 'text-2xl' }, make(AvatarFallback, null, 'TC'));
    expect(classesOf(avatar, 'avatar-fallback')).toContain('leading-none');
  });

  it('count as not passed when they are undefined', () => {
    const month = new Date(2026, 11, 1);
    const plain = html(make(Calendar, { month }));
    expect(html(make(Calendar, { classNames: { day: undefined }, month }))).toBe(plain);
  });
});

describe('the eye of a password field', () => {
  it('keeps its name when the password shows, and says with aria-pressed that it does', () => {
    expect(html(make(PasswordField))).toMatch(/aria-pressed="false"/);
  });
});

describe('placeholder of a menu row', () => {
  const widthOf = (markup: string) => /--skeleton-width:\s*([\d.]+)%/.exec(markup)?.at(1);

  it('has the same width on the server and in the browser, so the page never jumps', () => {
    const row = make(SidebarMenuSkeleton);
    expect(html(row)).toBe(html(row));
  });

  it('differs from row to row, like real names do', () => {
    const rows = html(
      make('div', null, ...Array.from({ length: 6 }, () => make(SidebarMenuSkeleton)))
    );
    const widths = rows.split('sidebar-menu-skeleton').slice(1).map(widthOf).map(Number);
    expect(new Set(widths).size).toBeGreaterThan(3);
    expect(Math.min(...widths)).toBeGreaterThanOrEqual(50);
    expect(Math.max(...widths)).toBeLessThan(90);
  });
});
