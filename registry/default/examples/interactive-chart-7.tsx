'use client';

import { barY, defineChart } from '@tanstack/charts';
import { downloadChartImage, downloadChartSvg } from '@tanstack/charts/export';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { CopyIcon, DownloadIcon, ImageIcon, PrinterIcon } from 'lucide-react';
import { useRef } from 'react';
import { chartPicture, copyPicture } from '@/registry/default/lib/chart-picture';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import { Menu, MenuItem, MenuPopup, MenuShortcut, MenuTrigger } from '@/registry/default/ui/menu';
import { toastManager } from '@/registry/default/ui/toast';

const sites = [
  { site: 'Dublin', tickets: 318 },
  { site: 'Leeds', tickets: 181 },
  { site: 'Bristol', tickets: 128 },
  { site: 'Cork', tickets: 103 },
];
const words = {
  title: 'New tickets by site',
  description: 'December 2026, 730 in all',
  source: 'Help desk, December 23, 2026',
};

const definition = defineChart({
  marks: [barY(sites, { x: 'site', y: 'tickets', maxThickness: 40, radius: { end: 4 } })],
  scales: {
    x: { scale: scaleBand },
    y: { scale: scaleLinear().domain([0, 400]), grid: true, axis: { ticks: { count: 2 } } },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Site' },
      { channel: 'y', label: 'Tickets' },
    ],
  },
});

const say = (title: string, type = 'success') => toastManager.add({ title, type });
const copied = () => say('Picture copied');
const failed = () => say('The picture could not be made', 'error');

export function InteractiveChart7() {
  const box = useRef<HTMLDivElement>(null);
  const withPicture = (use: (picture: Element) => void) => () =>
    box.current && use(chartPicture(box.current, words));

  return (
    <div className="grid w-full gap-3" ref={box}>
      <div className="flex items-center justify-between gap-4">
        <p className="font-semibold text-foreground text-sm">{words.title}</p>
        <Menu>
          <MenuTrigger
            render={<Button aria-label="Save the chart" size="icon-sm" variant="outline" />}
          >
            <DownloadIcon aria-hidden="true" />
          </MenuTrigger>
          <MenuPopup align="end" className="w-52">
            <MenuItem onClick={withPicture((picture) => copyPicture(picture).then(copied, failed))}>
              <CopyIcon aria-hidden="true" />
              Copy picture
            </MenuItem>
            <MenuItem
              onClick={withPicture((picture) =>
                downloadChartImage(picture, 'new-tickets.png').catch(failed)
              )}
            >
              <ImageIcon aria-hidden="true" />
              Save picture
              <MenuShortcut>PNG</MenuShortcut>
            </MenuItem>
            <MenuItem
              onClick={withPicture((picture) => downloadChartSvg(picture, 'new-tickets.svg'))}
            >
              <PrinterIcon aria-hidden="true" />
              Save for print
              <MenuShortcut>SVG</MenuShortcut>
            </MenuItem>
          </MenuPopup>
        </Menu>
      </div>
      <Chart
        ariaLabel="New tickets by site. Dublin has the most, 318"
        definition={definition}
        height={220}
      />
    </div>
  );
}
