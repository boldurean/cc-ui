import { AnimatePresence, motion } from 'motion/react';
import { createElement as make } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { FileUploadItem, FileUploadList } from '@/registry/default/ui/file-upload';
import { useRowMotion, useStepMotion } from './motion';

const html = renderToStaticMarkup;

const Row = () => make(motion.li, useRowMotion(), 'Docking station');
const FileRow = () =>
  make(FileUploadItem, { render: make(motion.li, useRowMotion()), state: 'failed' }, 'Rack plan');
const Step = () => {
  const { content, frame, presence, slide } = useStepMotion(2);
  const step = make(motion.div, { key: 2, ...slide }, 'Where does it go?');
  return make(motion.div, frame, make('div', content, make(AnimatePresence, presence, step)));
};

describe('the motion of a row', () => {
  it('stands still when the page opens', () => {
    const markup = html(make(AnimatePresence, { initial: false }, make(Row, { key: 'dock' })));
    expect(markup).toMatch(/^<li/);
    expect(markup).not.toContain('opacity:0');
  });

  it('leaves the row of a file upload its look', () => {
    const markup = html(
      make(FileUploadList, null, make(AnimatePresence, { initial: false }, make(FileRow)))
    );
    expect(markup.match(/<li/g)).toHaveLength(1);
    expect(markup).toContain('min-h-14');
    expect(markup).toContain('data-state="failed"');
  });
});

describe('the motion of a step', () => {
  it('shows the step at once, in its own height', () => {
    const markup = html(make(Step));
    expect(markup).toContain('Where does it go?');
    expect(markup).toContain('height:auto');
    expect(markup).not.toContain('opacity:0');
  });
});
