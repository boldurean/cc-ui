import { createElement as make, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  ImageViewer,
  ImageViewerArrows,
  ImageViewerDownload,
  ImageViewerHeader,
  ImageViewerMap,
  ImageViewerPicture,
  ImageViewerPlace,
  type ImageViewerProps,
  ImageViewerTrigger,
  ImageViewerZoom,
} from './image-viewer';

const images = [
  { alt: 'A rack with 15 servers', name: 'Rack A4.jpg', note: '2.8 MB', src: '/rack.jpg' },
  { name: 'Disk 7.jpg', src: '/disk.jpg' },
  { name: 'Label.jpg', src: '/label.jpg' },
];

const html = (part: ReactNode, props: Partial<ImageViewerProps> = {}) =>
  renderToStaticMarkup(make(ImageViewer, { images, ...props }, part));

const buttonsIn = (markup: string) => markup.match(/<button[^>]*>/g) ?? [];
const isOff = (button?: string) => button?.includes('aria-disabled="true"') ?? false;

describe('the arrows', () => {
  it('stand still at both ends and stay in reach of the keyboard', () => {
    const [back, forward] = buttonsIn(html(make(ImageViewerArrows)));
    expect([isOff(back), isOff(forward)]).toEqual([true, false]);
    expect(back).not.toMatch(/ disabled=""/);

    const last = buttonsIn(html(make(ImageViewerArrows), { defaultValue: '/label.jpg' }));
    expect(last.map(isOff)).toEqual([false, true]);
  });

  it('are gone when there is only one image, and so is the count', () => {
    const one = { images: images.slice(0, 1) };
    expect(html(make(ImageViewerArrows), one)).toBe('');
    expect(html(make(ImageViewerPlace), one)).toMatch(/^<p[^>]*><\/p>$/);
  });

  it('have names, in the language that is passed', () => {
    expect(html(make(ImageViewerArrows))).toContain('aria-label="Next image"');
    expect(html(make(ImageViewerArrows), { words: { next: 'Nächstes Bild' } })).toContain(
      'aria-label="Nächstes Bild"'
    );
  });
});

describe('the count', () => {
  it('tells screen readers the name too, since only the picture changes', () => {
    const markup = html(make(ImageViewerPlace), { value: '/disk.jpg' });
    expect(markup).toContain('aria-live="polite"');
    expect(markup).toContain('2 of 3');
    expect(markup).toMatch(/sr-only[^>]*>, Disk 7\.jpg/);
  });
});

describe('the picture', () => {
  it('is described by its alt text, or by its name when there is none', () => {
    expect(html(make(ImageViewerPicture))).toContain('alt="A rack with 15 servers"');
    expect(html(make(ImageViewerPicture), { value: '/disk.jpg' })).toContain('alt="Disk 7.jpg"');
  });

  it('is seen whole at first, so nothing says how far people zoomed', () => {
    expect(html(make(ImageViewerZoom))).not.toContain('<output');
    expect(html(make(ImageViewerMap))).toBe('');
  });
});

describe('the download', () => {
  it('is a link that saves the file under its own name', () => {
    expect(html(make(ImageViewerDownload), { value: '/disk.jpg' })).toMatch(
      /<a[^>]*download="Disk 7\.jpg"[^>]*href="\/disk\.jpg"|<a[^>]*href="\/disk\.jpg"[^>]*download="Disk 7\.jpg"/
    );
  });
});

describe('the parts', () => {
  it('say where they belong when somebody uses one alone', () => {
    expect(() => renderToStaticMarkup(make(ImageViewerArrows))).toThrow('belong into ImageViewer');
  });

  it('take a header of your own', () => {
    expect(html(make(ImageViewerHeader, null, 'Before and after'))).toContain('Before and after');
  });

  it('open from any button', () => {
    const trigger = make(ImageViewerTrigger, { value: '/disk.jpg' }, 'Show');
    expect(html(trigger)).toMatch(/data-slot="image-viewer-trigger"/);
  });
});
