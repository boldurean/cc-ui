// A stamp for every component, for the pictures of shared links. Only shapes, 248 by 168, no words.
// A shape names its part and not its color, because a stamp is drawn twice: gray in the wall, and on
// Cobalt when the picture is about it.
//
//   soft    a quiet shape on the ground        plate   a white surface
//   strong  the shape that matters on it       line    a quiet shape on a plate
//   inside  a mark within a strong shape       key     the shape that matters on a plate

const rect = (part, x, y, width, height, round = 5) =>
  `<rect data-part="${part}" x="${x}" y="${y}" width="${width}" height="${height}" rx="${round}"/>`;
const dot = (part, x, y, radius) =>
  `<circle data-part="${part}" cx="${x}" cy="${y}" r="${radius}"/>`;
const stroke = (part, d, width = 5) =>
  `<path data-stroke="${part}" d="${d}" fill="none" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

const pointer = (part, x, y) => `<path data-part="${part}" d="M${x} ${y}l26 11l-11 4l-4 11z"/>`;

const each = (items, draw) => items.map(draw).join('');
const bar = (part, x, y, width, height = 10) => rect(part, x, y, width, height);
const chevron = (part, x, y) => stroke(part, `M${x - 6} ${y - 3}l6 6l6 -6`, 4);
const page = (left = 24, width = 200) =>
  bar('soft', left, 26, width * 0.45) +
  each([56, 84, 112, 140], (y) => bar('soft', left, y, width));
const field = (y, height = 44) => rect('plate', 24, y, 200, height, 12);
const rows = [44, 78, 112];
const month = (x, y, size, gap, columns, lines, picked) =>
  each(Array.from({ length: columns * lines }), (_, index) =>
    rect(
      index === picked ? 'key' : 'line',
      x + (index % columns) * gap,
      y + Math.floor(index / columns) * gap,
      size,
      size,
      size / 3
    )
  );

const shape = (part, d) => `<path data-part="${part}" d="${d}"/>`;
// Ends straight, for what touches another shape.
const band = (part, d, width) =>
  `<path data-stroke="${part}" d="${d}" fill="none" stroke-width="${width}"/>`;
const floor = band('soft', 'M24 142H224', 4);
const candle = ([part, x, top, bottom, high, low]) =>
  band(part, `M${x} ${high}V${low}`, 4) + rect(part, x - 11, top, 22, bottom - top, 4);

const charts = {
  charts:
    rect('plate', 34, 26, 180, 116, 16) +
    each([50, 34, 62], (height, index) =>
      rect(index === 2 ? 'key' : 'line', 56 + index * 34, 122 - height, 22, height, 4)
    ) +
    dot('line', 182, 96, 14),
  'line-chart': floor + stroke('strong', 'M30 112L78 86L118 100L166 56L218 34', 8),
  'area-chart':
    shape('soft', 'M24 142V104L74 76L124 92L174 50L224 62V142z') +
    stroke('strong', 'M28 102L74 76L124 92L174 50L220 61', 8),
  'bar-chart':
    floor +
    each([58, 82, 104, 40], (height, index) =>
      rect(index === 2 ? 'strong' : 'soft', 36 + index * 48, 140 - height, 32, height, 6)
    ),
  'pie-chart':
    band('soft', 'M124 40a44 44 0 1 0 0.1 0', 28) + band('strong', 'M124 40a44 44 0 0 1 38 66', 28),
  'radar-chart':
    shape('soft', 'M124 22L188 68L164 144H84L60 68z') +
    shape('strong', 'M124 40L160 76L152 126L98 122L88 76z'),
  'scatter-chart':
    each(
      [
        [44, 122],
        [70, 102],
        [92, 118],
        [108, 82],
        [140, 92],
        [156, 64],
        [188, 70],
        [206, 44],
      ],
      ([x, y]) => dot('soft', x, y, 9)
    ) + dot('strong', 84, 48, 13),
  'distribution-chart':
    shape('soft', 'M24 142C88 142 84 36 124 36S160 142 224 142z') +
    rect('strong', 120, 24, 8, 118, 4),
  heatmap: each(Array.from({ length: 24 }), (_, index) =>
    rect(
      [8, 9, 14, 15].includes(index) ? 'strong' : 'soft',
      29 + (index % 6) * 32,
      22 + Math.floor(index / 6) * 32,
      28,
      28,
      6
    )
  ),
  'gantt-chart':
    bar('soft', 24, 34, 92, 24) + bar('strong', 78, 72, 96, 24) + bar('soft', 138, 110, 86, 24),
  'candlestick-chart': each(
    [
      ['soft', 44, 84, 120, 72, 134],
      ['soft', 84, 70, 98, 56, 112],
      ['strong', 124, 54, 104, 38, 120],
      ['soft', 164, 48, 76, 34, 92],
      ['soft', 204, 36, 62, 24, 78],
    ],
    candle
  ),
  treemap:
    rect('strong', 24, 24, 100, 120, 10) +
    rect('soft', 132, 24, 92, 66, 10) +
    rect('soft', 132, 98, 52, 46, 10) +
    rect('soft', 192, 98, 32, 46, 10),
  sankey:
    band('soft', 'M40 52C124 52 124 44 208 44', 36) +
    band('soft', 'M40 86C124 86 124 124 208 124', 28) +
    band('soft', 'M40 124C124 124 124 76 208 76', 20) +
    each(
      [
        ['strong', 30, 32, 70],
        ['strong', 30, 112, 24],
        ['strong', 208, 26, 62],
        ['strong', 208, 108, 32],
      ],
      ([part, x, y, height]) => rect(part, x, y, 10, height, 3)
    ),
  network:
    band('soft', 'M124 84L52 44M124 84L60 130M124 84L190 36M124 84L204 112', 5) +
    each(
      [
        [52, 44],
        [60, 130],
        [190, 36],
        [204, 112],
      ],
      ([x, y]) => dot('soft', x, y, 14)
    ) +
    dot('strong', 124, 84, 20),
  map:
    rect('soft', 24, 24, 62, 46, 8) +
    rect('soft', 92, 24, 76, 46, 8) +
    rect('soft', 174, 24, 50, 46, 8) +
    rect('soft', 24, 98, 84, 46, 8) +
    rect('strong', 114, 98, 110, 46, 8),
  sparkline:
    rect('plate', 24, 48, 200, 72, 14) +
    bar('line', 42, 66, 44, 8) +
    bar('key', 42, 84, 56, 18) +
    stroke('key', 'M122 98L142 82L158 90L180 72L204 64', 5),
};

export const stamps = {
  accordion: each([38, 74, 110], (y, index) =>
    [
      rect('plate', 24, y, 200, 28, 9),
      bar(index === 0 ? 'key' : 'line', 38, y + 10, 70 + index * 14, 8),
      chevron(index === 0 ? 'key' : 'line', 204, y + 14),
    ].join('')
  ),
  alert:
    page() + rect('plate', 16, 46, 216, 48, 13) + dot('key', 40, 70, 9) + bar('line', 60, 65, 120),
  'alert-dialog':
    page() +
    rect('plate', 40, 42, 168, 86, 16) +
    bar('key', 56, 58, 96) +
    rect('line', 98, 92, 42, 20, 7) +
    rect('key', 148, 92, 44, 20, 7),
  'animated-list':
    rect('plate', 32, 24, 184, 120, 15) +
    bar('line', 48, 44, 96) +
    rect('key', 48, 72, 120, 24, 8) +
    bar('line', 48, 114, 80) +
    pointer('strong', 168, 82),
  'animated-steps':
    rect('soft', 20, 42, 96, 84, 13) +
    rect('plate', 84, 30, 140, 108, 15) +
    bar('key', 100, 48, 72) +
    rect('line', 100, 72, 108, 20, 7) +
    rect('key', 164, 106, 44, 20, 7),
  autocomplete:
    field(28, 36) +
    bar('key', 40, 41, 46) +
    rect('plate', 24, 72, 200, 72, 12) +
    rect('line', 32, 80, 184, 24, 8) +
    bar('line', 44, 118, 110),
  avatar: dot('soft', 60, 84, 27) + dot('strong', 124, 84, 27) + dot('soft', 188, 84, 27),
  badge:
    rect('soft', 36, 42, 70, 26, 9) +
    rect('strong', 116, 42, 96, 26, 9) +
    rect('soft', 36, 78, 110, 26, 9) +
    rect('soft', 156, 78, 56, 26, 9) +
    rect('soft', 36, 114, 84, 26, 9),
  breadcrumb:
    bar('soft', 24, 79, 50) +
    stroke('soft', 'M86 78l6 6l-6 6', 4) +
    bar('soft', 104, 79, 40) +
    stroke('soft', 'M156 78l6 6l-6 6', 4) +
    bar('strong', 174, 79, 50),
  button: rect('plate', 58, 56, 132, 56, 17) + bar('key', 88, 79, 72),
  calendar: rect('plate', 50, 16, 148, 136, 16) + month(68, 34, 16, 24, 5, 5, 12),
  card:
    rect('plate', 44, 26, 160, 116, 16) +
    bar('key', 60, 42, 70) +
    bar('line', 60, 66, 128) +
    bar('line', 60, 84, 100) +
    rect('line', 136, 108, 52, 20, 7),
  checkbox: rect('strong', 92, 52, 64, 64, 19) + stroke('inside', 'M110 85l10 10l19 -21', 8),
  'checkbox-group': each(rows, (y, index) =>
    [
      rect(index === 2 ? 'soft' : 'strong', 44, y - 10, 20, 20, 6),
      index === 2 ? '' : stroke('inside', `M49 ${y}l4 4l6 -7`, 3),
      bar('soft', 78, y - 5, 120 - index * 18),
    ].join('')
  ),
  collapsible:
    bar('strong', 24, 40, 96) +
    chevron('strong', 214, 45) +
    rect('plate', 24, 66, 200, 70, 12) +
    bar('line', 40, 84, 150) +
    bar('line', 40, 106, 110),
  combobox:
    field(58, 52) +
    rect('line', 36, 70, 56, 28, 9) +
    rect('line', 100, 70, 44, 28, 9) +
    stroke('key', 'M156 72v24', 4),
  command:
    rect('plate', 30, 22, 188, 124, 18) +
    dot('key', 52, 44, 6) +
    bar('line', 66, 39, 70) +
    rect('line', 40, 62, 168, 2, 1) +
    rect('line', 38, 72, 172, 28, 9) +
    bar('line', 52, 116, 100),
  'context-menu':
    page() +
    rect('plate', 106, 52, 104, 96, 13) +
    rect('line', 113, 59, 90, 24, 8) +
    bar('line', 122, 97, 60) +
    bar('key', 122, 121, 48) +
    pointer('strong', 78, 34),
  'data-table':
    rect('soft', 24, 22, 200, 124, 16) +
    rect('plate', 30, 48, 188, 92, 11) +
    rect('plate', 32, 28, 62, 15, 6) +
    rect('plate', 190, 28, 26, 15, 6) +
    each([58, 86, 114], (y, line) =>
      [
        rect(line === 1 ? 'key' : 'line', 42, y, 12, 12, 4),
        bar(line === 1 ? 'key' : 'line', 66, y + 2, 62, 8),
        bar(line === 1 ? 'key' : 'line', 176, y + 2, 30, 8),
      ].join('')
    ),
  'date-picker':
    field(18, 36) +
    bar('key', 40, 31, 72) +
    rect('line', 198, 28, 16, 16, 5) +
    rect('plate', 96, 62, 128, 92, 13) +
    month(110, 76, 12, 18, 6, 4, 8),
  'description-list': each(
    [
      [52, 92],
      [70, 64],
      [44, 104],
      [60, 78],
    ],
    ([label, value], index) =>
      bar('soft', 24, 38 + index * 28, label) + bar('strong', 112, 38 + index * 28, value)
  ),
  dialog:
    rect('plate', 44, 28, 160, 112, 16) +
    bar('key', 60, 44, 70) +
    rect('line', 60, 66, 128, 22, 7) +
    rect('key', 142, 104, 46, 22, 7),
  drawer:
    rect('soft', 78, 14, 92, 180, 18) +
    rect('plate', 78, 66, 92, 130, 18) +
    rect('line', 112, 74, 24, 5, 2) +
    bar('line', 92, 92, 64) +
    bar('line', 92, 110, 46) +
    rect('key', 92, 132, 64, 20, 7),
  empty: dot('soft', 124, 56, 22) + bar('soft', 80, 92, 88) + rect('strong', 94, 116, 60, 24, 8),
  field:
    bar('strong', 24, 40, 74) + field(60) + bar('line', 40, 77, 96) + bar('soft', 24, 118, 130),
  fieldset:
    bar('strong', 24, 32, 90) +
    each([54, 100], (y) => rect('plate', 24, y, 94, 36, 11) + rect('plate', 130, y, 94, 36, 11)),
  'file-upload':
    each(
      [-1, 1],
      (side) =>
        `<g transform="rotate(${side * 12} ${124 + side * 36} 78)">${rect('soft', 98 + side * 36, 46, 52, 66, 10)}</g>`
    ) +
    rect('strong', 95, 38, 58, 78, 12) +
    stroke('inside', 'M124 92v-30M111 75l13 -13l13 13', 6) +
    bar('soft', 64, 134, 120),
  form:
    rect('plate', 24, 26, 200, 34, 11) +
    rect('plate', 24, 70, 200, 34, 11) +
    bar('line', 40, 38, 80) +
    bar('line', 40, 82, 110) +
    rect('strong', 156, 116, 68, 28, 9),
  frame:
    rect('soft', 30, 22, 188, 124, 20) +
    bar('strong', 46, 34, 60) +
    rect('plate', 36, 54, 176, 86, 15) +
    bar('line', 52, 74, 120) +
    bar('line', 52, 100, 90),
  group:
    rect('plate', 34, 60, 180, 48, 14) +
    bar('key', 50, 79, 34) +
    bar('line', 108, 79, 34) +
    bar('line', 166, 79, 34) +
    rect('line', 95, 60, 2, 48, 0) +
    rect('line', 153, 60, 2, 48, 0),
  input: field(62) + bar('line', 42, 79, 84) + stroke('key', 'M138 74v20', 4),
  'input-group':
    field(62) + dot('key', 46, 84, 8) + bar('line', 64, 79, 70) + rect('line', 182, 72, 32, 24, 7),
  kbd:
    rect('plate', 62, 56, 58, 56, 15) +
    rect('plate', 130, 56, 58, 56, 15) +
    stroke('key', 'M84 84h14M91 77v14', 5) +
    stroke('line', 'M152 76v16M164 76l-10 8l10 8', 5),
  label: bar('strong', 24, 50, 100, 14) + field(76),
  listbox:
    rect('plate', 44, 18, 160, 132, 15) +
    each([36, 64, 92, 120], (y, index) =>
      bar(index === 1 ? 'key' : 'line', 86, y, [70, 92, 58, 80].at(index))
    ) +
    stroke('key', 'M60 69l5 5l9 -10', 4),
  menu:
    rect('plate', 60, 18, 128, 132, 15) +
    rect('line', 68, 26, 112, 28, 9) +
    bar('key', 80, 35, 56) +
    bar('line', 80, 68, 76) +
    bar('line', 80, 94, 60) +
    bar('line', 80, 120, 70),
  meter:
    bar('soft', 24, 54, 70) + rect('soft', 24, 78, 200, 18, 9) + rect('strong', 24, 78, 92, 18, 9),
  'navigation-menu':
    bar('strong', 24, 26, 44) +
    bar('soft', 84, 26, 44) +
    bar('soft', 144, 26, 44) +
    rect('plate', 24, 52, 200, 96, 15) +
    rect('line', 36, 64, 64, 72, 10) +
    bar('key', 114, 72, 70) +
    bar('line', 114, 96, 90) +
    bar('line', 114, 118, 60),
  'number-field':
    rect('plate', 40, 58, 168, 52, 14) +
    stroke('key', 'M60 84h14M174 84h14M181 77v14', 5) +
    bar('line', 108, 79, 32),
  'otp-field': each([0, 1, 2, 3, 4], (index) =>
    [
      rect('plate', 22 + index * 42, 58, 36, 52, 11),
      index < 3 ? dot('key', 40 + index * 42, 84, 6) : '',
    ].join('')
  ),
  pagination: each([0, 1, 2, 3, 4], (index) =>
    rect(index === 1 ? 'strong' : 'soft', 22 + index * 42, 66, 36, 36, 11)
  ),
  'paper-loader': each(
    [
      'strong',
      'soft',
      '',
      'strong',
      'strong',
      'soft',
      '',
      'strong',
      'strong',
      'soft',
      'strong',
      '',
    ],
    (part, index) =>
      part ? dot(part, 54 + (index % 6) * 28, 70 + Math.floor(index / 6) * 28, 11) : ''
  ),
  'password-field':
    field(62) +
    each([44, 60, 76, 92, 108], (x) => dot('line', x, 84, 5)) +
    stroke('key', 'M178 84c8 -14 24 -14 32 0c-8 14 -24 14 -32 0', 4) +
    dot('key', 194, 84, 4),
  popover:
    page() +
    rect('plate', 148, 18, 76, 24, 8) +
    rect('plate', 104, 50, 120, 92, 14) +
    bar('key', 120, 66, 60) +
    bar('line', 120, 88, 88) +
    bar('line', 120, 110, 50),
  'preview-card':
    bar('strong', 24, 30, 84) +
    rect('plate', 24, 54, 176, 92, 15) +
    dot('key', 52, 84, 13) +
    bar('line', 76, 72, 90) +
    bar('line', 76, 90, 60) +
    bar('line', 40, 120, 130),
  progress:
    bar('strong', 24, 54, 56) +
    bar('soft', 184, 54, 40) +
    rect('soft', 24, 80, 200, 14, 7) +
    rect('strong', 24, 80, 146, 14, 7),
  'radio-group': each(rows, (y, index) =>
    [
      dot(index === 0 ? 'strong' : 'soft', 54, y, 11),
      index === 0 ? dot('inside', 54, y, 4) : '',
      bar('soft', 78, y - 5, 90 + index * 16),
    ].join('')
  ),
  resizable:
    rect('soft', 20, 22, 76, 124, 13) +
    rect('soft', 120, 22, 108, 124, 13) +
    rect('strong', 103, 58, 10, 52, 5) +
    bar('strong', 34, 40, 42, 9) +
    bar('inside', 34, 64, 48, 9) +
    bar('inside', 34, 88, 36, 9) +
    bar('strong', 136, 40, 58, 9) +
    bar('inside', 136, 64, 76, 9) +
    bar('inside', 136, 88, 64, 9) +
    bar('inside', 136, 112, 40, 9),
  'scroll-area':
    rect('plate', 44, 20, 160, 148, 15) +
    each([38, 62, 86, 110, 134], (y, index) => bar('line', 60, y, 108 - (index % 2) * 26)) +
    rect('key', 190, 34, 6, 54, 3),
  'segmented-control':
    rect('soft', 24, 58, 200, 52, 17) +
    rect('plate', 30, 64, 92, 40, 12) +
    bar('key', 54, 79, 44) +
    bar('strong', 152, 79, 44),
  select:
    field(58, 52) + bar('line', 42, 79, 90) + stroke('key', 'M194 79l6 -6l6 6M194 89l6 6l6 -6', 4),
  separator:
    bar('soft', 24, 34, 130) +
    bar('soft', 24, 56, 180) +
    rect('strong', 24, 82, 200, 4, 2) +
    bar('soft', 24, 104, 150) +
    bar('soft', 24, 126, 90),
  sheet:
    page() +
    rect('plate', 130, 12, 106, 144, 14) +
    bar('key', 146, 30, 46) +
    bar('line', 146, 56, 74) +
    bar('line', 146, 76, 74) +
    bar('line', 146, 96, 50) +
    rect('key', 174, 122, 46, 20, 7),
  sidebar:
    rect('plate', 12, 12, 82, 144, 14) +
    rect('line', 20, 22, 66, 24, 8) +
    bar('key', 28, 29, 38) +
    each([60, 84, 108, 132], (y, index) => bar('line', 28, y, 48 - (index % 2) * 12)) +
    page(114, 110),
  skeleton: dot('soft', 50, 84, 26) + bar('strong', 92, 66, 130, 13) + bar('soft', 92, 92, 84, 13),
  slider:
    rect('soft', 24, 75, 200, 18, 9) +
    rect('strong', 24, 75, 128, 18, 9) +
    dot('plate', 146, 84, 18),
  spinner: each(['strong', 'soft', 'strong', '', 'strong', 'soft'], (part, index) =>
    part ? dot(part, 94 + (index % 3) * 30, 69 + Math.floor(index / 3) * 30, 12) : ''
  ),
  switch: rect('strong', 72, 54, 104, 60, 30) + dot('inside', 146, 84, 23),
  stepper:
    stroke('strong', 'M70 68h26', 5) +
    stroke('soft', 'M152 68h26', 5) +
    dot('strong', 44, 68, 17) +
    stroke('inside', 'M36 68l6 6 11-12', 4) +
    dot('strong', 124, 68, 20) +
    dot('inside', 124, 68, 7) +
    dot('soft', 204, 68, 17) +
    bar('strong', 28, 104, 32) +
    bar('strong', 98, 104, 52) +
    bar('soft', 188, 104, 32),
  table:
    rect('plate', 24, 24, 200, 120, 15) +
    each([34, 64, 92, 120], (y, line) =>
      each([40, 108, 176], (x) =>
        bar(line === 0 ? 'key' : 'line', x, y + 4, x === 176 ? 32 : 48, 8)
      )
    ) +
    rect('line', 24, 54, 200, 2, 0),
  tabs:
    bar('strong', 24, 26, 46) +
    bar('soft', 88, 26, 46) +
    bar('soft', 152, 26, 46) +
    rect('soft', 24, 48, 200, 3, 1) +
    rect('strong', 24, 47, 46, 5, 2) +
    each([72, 98, 124], (y) => bar('soft', 24, y, 200 - (y - 72))),
  'text-editor':
    rect('soft', 24, 22, 200, 124, 16) +
    rect('plate', 30, 50, 188, 90, 11) +
    stroke('strong', 'M44 30h6a3 3 0 0 1 0 6h-6zM44 36h7a3 3 0 0 1 0 6h-7z', 3) +
    stroke('strong', 'M74 30h7M70 42h7M78 30l-5 12', 3) +
    each([30, 36, 42], (y) => stroke('strong', `M98 ${y}h.01M104 ${y}h10`, 3)) +
    bar('line', 44, 64, 64, 8) +
    bar('key', 114, 64, 42, 8) +
    bar('line', 162, 64, 36, 8) +
    each([86, 104], (y) => dot('key', 50, y + 4, 3) + bar('line', 62, y, 90, 8)) +
    stroke('key', 'M162 100v16', 4),
  textarea:
    rect('plate', 24, 32, 200, 104, 14) +
    bar('line', 40, 50, 150) +
    bar('line', 40, 72, 120) +
    stroke('key', 'M40 94v16', 4) +
    stroke('line', 'M212 118l-8 8', 3),
  timeline:
    stroke('soft', 'M60 56v18M60 98v14', 5) +
    dot('strong', 60, 40, 9) +
    dot('strong', 60, 86, 12) +
    dot('inside', 60, 86, 5) +
    dot('soft', 60, 128, 9) +
    each(
      [
        ['strong', 40, 96],
        ['strong', 86, 112],
        ['soft', 128, 76],
      ],
      ([part, y, width]) => bar(part, 88, y - 5, width)
    ),
  toast:
    page() +
    rect('plate', 92, 104, 144, 48, 15) +
    dot('key', 116, 128, 10) +
    bar('line', 136, 123, 80),
  toggle:
    rect('strong', 92, 52, 64, 64, 18) +
    stroke('inside', 'M114 72h14a6 6 0 0 1 0 12h-14zM114 84h16a7 7 0 0 1 0 14h-16z', 5),
  'toggle-group':
    rect('strong', 30, 58, 56, 52, 15) +
    rect('plate', 96, 58, 56, 52, 15) +
    rect('plate', 162, 58, 56, 52, 15) +
    stroke('inside', 'M48 76h20M48 84h14M48 92h20', 4) +
    stroke('line', 'M114 76h20M117 84h14M114 92h20', 4) +
    stroke('line', 'M180 76h20M186 84h14M180 92h20', 4),
  toolbar:
    rect('plate', 20, 56, 208, 56, 17) +
    each([0, 1, 2, 3], (index) =>
      rect(index === 1 ? 'key' : 'line', 32 + index * 36, 70, 28, 28, 9)
    ) +
    rect('line', 178, 70, 38, 28, 9),
  tooltip:
    rect('plate', 78, 34, 92, 34, 11) +
    bar('key', 96, 46, 56) +
    rect('strong', 102, 80, 44, 44, 13),
  tree:
    chevron('strong', 40, 34) +
    bar('strong', 56, 29, 86) +
    chevron('strong', 62, 68) +
    bar('soft', 78, 63, 62) +
    rect('soft', 88, 85, 136, 26, 8) +
    bar('strong', 100, 93, 74) +
    bar('soft', 100, 127, 92),
  ...charts,
};
