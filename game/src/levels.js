// Level definitions: five paper places, each with its hidden differences.
// Coordinates are in panel space (560 x 460). `r` is the generous click radius.

export const PANEL_W = 560;
export const PANEL_H = 460;

const d = (id, x, y, label, r = 32) => ({ id, x, y, r, label });

export const LEVELS = [
  {
    name: 'Rooftop Observatory',
    subtitle: 'The astronomer has just stepped out for cocoa.',
    time: 180,
    hints: 3,
    diffs: [
      d('moon', 478, 72, 'The moon filled itself in'),
      d('flag', 198, 162, 'The pennant changed colour'),
      d('lens', 294, 166, 'The telescope lens went dark'),
      d('cat', 408, 244, 'The roof cat wandered off'),
      d('window', 92, 368, 'A window lamp went out'),
      d('clock', 450, 302, 'The tower clock tells a new time'),
      d('chart', 334, 346, 'A star joined the chart'),
    ],
  },
  {
    name: 'Moonlit Greenhouse',
    subtitle: 'Glowing plants, glass panes, and one sleepy snail.',
    time: 210,
    hints: 3,
    diffs: [
      d('lantern', 128, 122, 'A hanging lantern went out'),
      d('flower', 150, 328, 'The great bloom turned gold'),
      d('butterfly', 408, 150, 'The moth fluttered away'),
      d('can', 452, 392, 'The watering can was repainted'),
      d('mushrooms', 240, 404, 'A mushroom sprouted overnight'),
      d('pane', 262, 140, 'A star decal left the glass'),
      d('snail', 96, 402, 'The snail slid away'),
      d('pot', 358, 356, 'A pot lost its stripe'),
      d('comet', 332, 72, 'A comet slipped into the sky'),
    ],
  },
  {
    name: 'Clockwork Train Station',
    subtitle: 'The midnight express runs on gears and starlight.',
    time: 230,
    hints: 3,
    diffs: [
      d('clock', 150, 128, 'The station clock jumped ahead'),
      d('signal', 502, 208, 'The signal turned red'),
      d('passenger', 392, 320, 'A passenger left the carriage'),
      d('gear', 264, 180, 'A wall gear went missing'),
      d('suitcase', 98, 396, 'A suitcase changed colour'),
      d('steam', 452, 234, 'A puff of steam vanished'),
      d('poster', 66, 252, 'The poster lost its star'),
      d('lamp', 318, 150, 'A platform lamp went dark'),
      d('plate', 432, 362, 'The engine number changed'),
      d('bunting', 232, 94, 'A bunting flag changed colour'),
    ],
  },
  {
    name: 'Tide-Pool Shore',
    subtitle: 'Constellations above, small bright worlds below.',
    time: 250,
    hints: 3,
    diffs: [
      d('lighthouse', 86, 118, 'The lighthouse lamp went out'),
      d('starfish', 170, 368, 'The starfish turned teal'),
      d('crab', 438, 386, 'The crab scuttled off'),
      d('shell', 300, 420, 'A shell was washed away'),
      d('sail', 430, 168, 'The sail lost its stripe'),
      d('gull', 330, 82, 'A gull flew away'),
      d('constellation', 212, 68, 'A star joined the constellation'),
      d('bucket', 502, 330, 'The bucket changed colour'),
      d('fish', 250, 332, 'A pool fish darted away'),
      d('reflection', 478, 238, 'A moonlit ripple vanished'),
      d('anemone', 120, 302, 'The anemone changed colour'),
      d('footprint', 368, 430, 'A footprint faded from the sand'),
    ],
  },
  {
    name: 'Floating Library',
    subtitle: 'Every book here is shelved by constellation.',
    time: 280,
    hints: 3,
    diffs: [
      d('owl', 452, 148, 'The owl flew from its perch'),
      d('globe', 120, 328, 'The globe repainted a continent'),
      d('banner', 280, 112, 'The banner lost its star'),
      d('candle', 196, 260, 'A candle flame went out'),
      d('book', 332, 300, 'A book changed its spine'),
      d('apples', 84, 178, 'A golden apple was picked'),
      d('ladder', 394, 340, 'A ladder rung went missing'),
      d('hourglass', 472, 358, 'The hourglass sand ran down'),
      d('key', 150, 150, 'The brass key vanished'),
      d('comet', 498, 88, 'A comet appeared over the clouds'),
      d('window', 280, 212, 'The round window went dark'),
      d('cat', 212, 396, 'The library cat slipped away'),
      d('gear', 368, 168, 'A small gear changed colour'),
      d('teapot', 96, 408, 'The teapot stopped steaming'),
    ],
  },
];
