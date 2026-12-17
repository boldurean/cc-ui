import { createElement as make, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Field, FieldLabel } from './field';
import {
  FileUpload,
  FileUploadArea,
  FileUploadDescription,
  type FileUploadProps,
  FileUploadTitle,
  FileUploadTrigger,
} from './file-upload';

const area = make(
  FileUploadArea,
  null,
  make(FileUploadTitle, { over: 'Let go' }, 'Drop the note here'),
  make(FileUploadDescription, null, 'PDF, up to 10 MB'),
  make(FileUploadTrigger, null, 'Choose file')
);
const html = (props: Partial<FileUploadProps> = {}, around = (part: ReactNode) => part) =>
  renderToStaticMarkup(around(make(FileUpload, props, area)));

const attribute = (markup: string, slot: string, name: string) =>
  new RegExp(`<[^>]*data-slot="${slot}"[^>]*>`)
    .exec(markup)
    ?.at(0)
    ?.match(new RegExp(` ${name}="([^"]*)"`))
    ?.at(1);

describe('FileUpload', () => {
  it('describes the button with the hint', () => {
    const markup = html();
    const hint = attribute(markup, 'file-upload-description', 'id');
    expect(hint).toBeTruthy();
    expect(attribute(markup, 'file-upload-trigger', 'aria-describedby')?.split(' ')).toContain(
      hint
    );
  });

  it('gives the rules to the file input, which nobody can reach with the keyboard', () => {
    const markup = html({ accept: '.pdf', multiple: true });
    expect(attribute(markup, 'file-upload-input', 'accept')).toBe('.pdf');
    expect(attribute(markup, 'file-upload-input', 'tabindex')).toBe('-1');
    expect(markup).toMatch(/<input[^>]* multiple=""/);
  });

  it('switches the area and the button off together', () => {
    const markup = html({ disabled: true });
    expect(attribute(markup, 'file-upload-area', 'data-disabled')).toBe('');
    expect(markup).toMatch(/<button[^>]* disabled=""/);
  });

  it('stands in a Field, with one button and one label for it', () => {
    const markup = html({}, (part) =>
      make(Field, null, make(FieldLabel, null, 'Delivery note'), part)
    );
    expect(markup.match(/<button/g)).toHaveLength(1);
    expect(markup).toContain('Delivery note</label>');
  });
});
