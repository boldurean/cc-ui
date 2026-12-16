'use client';

import { useState } from 'react';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const links = [
  { href: '#overview', label: 'Overview' },
  { href: '#activity', label: 'Activity' },
  { href: '#settings', label: 'Settings' },
];

export function Navigation3() {
  const [current, setCurrent] = useState('#overview');

  return (
    <SegmentedControl aria-label="Project sections" render={<nav />} size="lg">
      {links.map((link) => (
        <SegmentedControlItem
          className="max-[22.5rem]:px-2"
          key={link.href}
          render={({ children, ...props }) => (
            <a
              {...props}
              aria-current={link.href === current ? 'page' : undefined}
              href={link.href}
              onClick={() => setCurrent(link.href)}
            >
              {children}
            </a>
          )}
        >
          {link.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}
