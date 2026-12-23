import { defineChart } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { Chart } from '@/registry/default/ui/charts';

const used = 72;
const parts = pie(
  [
    { id: 'used', share: used },
    { id: 'free', share: 100 - used },
  ],
  { value: 'share', startAngle: -Math.PI * 0.6, endAngle: Math.PI * 0.6 }
);

const definition = defineChart({
  marks: [
    polar({
      scales: { angle: null, radius: null },
      marks: [
        radialArc(parts, {
          innerRadius: ({ radius }) => radius * 0.78,
          cornerRadius: 4,
          fill: ({ id }) => (id === 'used' ? 'var(--chart-petrol)' : 'var(--muted)'),
          key: 'id',
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  focus: focusDisabled,
  keyboard: false,
});

export function PieChart3() {
  return (
    <div className="relative">
      <Chart ariaLabel="72% of the storage is used" definition={definition} height={220} />
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="font-semibold text-3xl tabular-nums">{used}%</span>
        <span className="text-muted-foreground text-xs">of 80 TB used</span>
      </div>
    </div>
  );
}
