export type Direction = [number, number];

export const DIRECTIONS: Direction[] = [
  [0, 1],
  [1, 0],
  [1, 1],
  [0, -1],
  [-1, 0],
  [-1, -1],
];

export type Placement = {
  word: string;
  start: [number, number];
  end: [number, number];
  cells: [number, number][];
};

export type GridData = {
  size: number;
  letters: string[][];
  placements: Placement[];
};

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rand: () => number): T[] {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function tryPlace(
  grid: string[][],
  word: string,
  row: number,
  col: number,
  dr: number,
  dc: number,
  size: number,
): [number, number][] | null {
  const cells: [number, number][] = [];
  for (let i = 0; i < word.length; i++) {
    const r = row + dr * i;
    const c = col + dc * i;
    if (r < 0 || r >= size || c < 0 || c >= size) return null;
    const existing = grid[r][c];
    if (existing && existing !== word[i]) return null;
    cells.push([r, c]);
  }
  return cells;
}

export function generateGrid(
  words: string[],
  size = 14,
  seed = 1,
): GridData {
  const rand = mulberry32(seed);
  const grid: string[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ""),
  );
  const placements: Placement[] = [];
  const sortedWords = words.slice().sort((a, b) => b.length - a.length);

  for (const raw of sortedWords) {
    const word = raw.toUpperCase();
    if (word.length > size) continue;
    let placed = false;
    const dirs = shuffle(DIRECTIONS, rand);
    outer: for (const [dr, dc] of dirs) {
      const rows = shuffle(
        Array.from({ length: size }, (_, i) => i),
        rand,
      );
      const cols = shuffle(
        Array.from({ length: size }, (_, i) => i),
        rand,
      );
      for (const r of rows) {
        for (const c of cols) {
          const cells = tryPlace(grid, word, r, c, dr, dc, size);
          if (cells) {
            cells.forEach(([rr, cc], i) => {
              grid[rr][cc] = word[i];
            });
            placements.push({
              word,
              start: cells[0],
              end: cells[cells.length - 1],
              cells,
            });
            placed = true;
            break outer;
          }
        }
      }
    }
    if (!placed) {
      console.warn(`Could not place word: ${word}`);
    }
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!grid[r][c]) {
        grid[r][c] = ALPHABET[Math.floor(rand() * ALPHABET.length)];
      }
    }
  }

  return { size, letters: grid, placements };
}

export function lineCells(
  start: [number, number],
  end: [number, number],
): [number, number][] | null {
  const [r1, c1] = start;
  const [r2, c2] = end;
  const dr = r2 - r1;
  const dc = c2 - c1;
  if (dr === 0 && dc === 0) return [[r1, c1]];

  const absDr = Math.abs(dr);
  const absDc = Math.abs(dc);
  const isLine =
    dr === 0 || dc === 0 || absDr === absDc;
  if (!isLine) return null;

  const length = Math.max(absDr, absDc) + 1;
  const stepR = dr === 0 ? 0 : dr / absDr;
  const stepC = dc === 0 ? 0 : dc / absDc;
  const cells: [number, number][] = [];
  for (let i = 0; i < length; i++) {
    cells.push([r1 + stepR * i, c1 + stepC * i]);
  }
  return cells;
}

export function readCells(
  letters: string[][],
  cells: [number, number][],
): string {
  return cells.map(([r, c]) => letters[r][c]).join("");
}
