// Data for the hero's "spilled" pile of subject pills.
//
// The heap is laid out by a seeded pseudo-random generator, not Math.random():
// the same seed always produces the same pile, so the server render, the build
// output and every visit match exactly (no hydration mismatch, no layout that
// shifts between deploys), while still looking hand-tossed.

export const PILL_TERMS = [
  "C++",
  "logic gates",
  "sensors",
  "3D design",
  "Blix Kits",
  "Git",
  "WRO",
  "word problems",
  'print("hello")',
  "functions",
  "gears",
  "matrices",
  "servo motors",
  "AI ethics",
  "scikit-learn",
  "for i in range(3):",
  "Python",
  "capstone",
  "chatbots",
  "ratios",
  "Scratch",
  "mini games",
  "algebra",
  "web apps",
  "image recognition",
  "neural networks",
  "probability",
  "loops",
  "def solve(",
  "circuits",
] as const;

export const PILL_TONES = ["yellow", "orange", "navy", "white"] as const;
export type PillTone = (typeof PILL_TONES)[number];

export type HeroPill = {
  term: string;
  tone: PillTone;
  /** Left edge, in % of the art layer's width (cqw). */
  x: number;
  /** Bottom edge, also in cqw, so the heap keeps its shape at every width. */
  y: number;
  /** Rotation in degrees. */
  tilt: number;
  /** Landing order for the spill animation: bottom of the heap first. */
  order: number;
};

// Pill metrics in cqw. They mirror the pill styles in HeroArt (font-size
// 1.15cqw, monospace, horizontal padding 0.8em), so the layout can estimate
// each pill's width without measuring the DOM.
const FONT = 1.15;
const CHAR_WIDTH = FONT * 0.6; // monospace advance is ~0.6em
const PAD_X = FONT * 0.8 * 2;
const PILL_HEIGHT = FONT * 2.1;
const ROW_STEP = PILL_HEIGHT * 0.82; // rows overlap a little, like a real pile

const estimateWidth = (term: string) => term.length * CHAR_WIDTH + PAD_X;

// Heap height (cqw) at a given x: a low ridge under the text on the left and a
// taller mound on the right, under the logo where the pills pour out. Kept
// low on the left so the reserved bottom padding in HeroSection stays small.
export const HEAP_LEFT_HEIGHT = 5.5;
const heapHeight = (x: number) => HEAP_LEFT_HEIGHT + 11 * Math.exp(-(((x - 79) / 13) ** 2));

// mulberry32: a tiny, well-known seeded PRNG returning floats in [0, 1).
function seededRandom(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (n: number) => Math.round(n * 100) / 100;

function layoutHeap(seed: number): HeroPill[] {
  const rand = seededRandom(seed);
  const pills: Omit<HeroPill, "order">[] = [];
  const sortKeys: number[] = [];
  let termIndex = Math.floor(rand() * PILL_TERMS.length);
  let lastTone: PillTone | undefined;

  const maxHeight = heapHeight(79);
  for (let row = 0; row * ROW_STEP + PILL_HEIGHT * 0.6 <= maxHeight; row++) {
    const y = row * ROW_STEP;
    // Brick-like offset per row, starting just off the left edge (the art
    // layer clips it) so the bottom row reads as continuous.
    let x = -rand() * 5;

    while (x < 100) {
      const term = PILL_TERMS[termIndex++ % PILL_TERMS.length];
      const width = estimateWidth(term);
      const centre = x + width / 2;

      if (heapHeight(centre) >= y + PILL_HEIGHT * 0.6) {
        let tone: PillTone;
        do tone = PILL_TONES[Math.floor(rand() * PILL_TONES.length)];
        while (tone === lastTone);
        lastTone = tone;

        // Higher pills sit less settled, so they tilt more.
        const maxTilt = 5 + row * 2;
        pills.push({
          term,
          tone,
          x: round(x),
          y: round(Math.max(0, y + (rand() - 0.5) * ROW_STEP * 0.5)),
          tilt: round((rand() * 2 - 1) * maxTilt),
        });
        // Land row by row, in a shuffled order within each row.
        sortKeys.push(row + rand());
      }

      x += width + (rand() - 0.35) * 2;
    }
  }

  const landingOrder = sortKeys
    .map((key, index) => ({ key, index }))
    .sort((a, b) => a.key - b.key)
    .map(({ index }) => index);

  const orderOf = new Map(landingOrder.map((pillIndex, order) => [pillIndex, order]));
  return pills.map((pill, index) => ({ ...pill, order: orderOf.get(index)! }));
}

export const HERO_PILLS: readonly HeroPill[] = layoutHeap(20261202);

// The short static strip shown under the CTAs on phones, where the full heap
// would be unreadable. One term per subject area keeps it representative.
export const MOBILE_PILLS: readonly { term: string; tone: PillTone; tilt: number }[] = [
  { term: "Python", tone: "yellow", tilt: -4 },
  { term: "servo motors", tone: "white", tilt: 3 },
  { term: "neural networks", tone: "navy", tilt: -2 },
  { term: "algebra", tone: "orange", tilt: 4 },
  { term: "Scratch", tone: "white", tilt: -3 },
  { term: "WRO", tone: "yellow", tilt: 2 },
  { term: 'print("hello")', tone: "navy", tilt: 3 },
  { term: "probability", tone: "yellow", tilt: -4 },
  { term: "3D design", tone: "orange", tilt: -2 },
  { term: "chatbots", tone: "white", tilt: 4 },
  { term: "circuits", tone: "navy", tilt: -3 },
  { term: "web apps", tone: "orange", tilt: 2 },
];
