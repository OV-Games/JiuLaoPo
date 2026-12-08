export type Cell = { row: number; col: number };
export type Move = { from: Cell; to: Cell };

const OFFSETS = [-1, 1];
const MATCH_PAIRS = [[-2, -1], [-1, 1], [1, 2]];

export function randomInt(random: () => number, min: number, max: number): number {
  return Math.floor(random() * (max - min + 1) + min);
}

export class RescueBoard {
  readonly cells: number[][];

  constructor(
    readonly rows: number,
    readonly columns: number,
    private readonly random: () => number,
  ) {
    this.cells = Array.from({ length: rows }, () => Array<number>(columns).fill(-1));
    this.populate();
    const colors = [2, 1, 4];
    for (const row of this.cells) {
      for (let col = 0; col < columns; col++) row[col] = colors[row[col]];
    }
  }

  value({ row, col }: Cell): number {
    return this.cells[row]?.[col] ?? 0;
  }

  private put({ row, col }: Cell, value: number): void {
    this.cells[row][col] = value;
  }

  private fits(cell: Cell, value: number, ignore?: Cell): boolean {
    const { row, col } = cell;
    const same = (r: number, c: number) =>
      (ignore?.row !== r || ignore.col !== c) && this.cells[r]?.[c] === value;
    return !MATCH_PAIRS.some(([a, b]) =>
      (same(row + a, col) && same(row + b, col)) ||
      (same(row, col + a) && same(row, col + b)));
  }

  private swap(a: Cell, b: Cell): void {
    const first = this.value(a);
    this.put(a, this.value(b));
    this.put(b, first);
  }

  private populate(): void {
    const random = (min: number, max: number) => randomInt(this.random, min, max);
    const runs: { row: number; col: number; across: boolean }[] = [];
    const order = [0, 1, 2];
    let col = this.columns - 3;
    let pathCol = col;
    let across = true;
    for (let row = this.rows - 1; row >= 4;) {
      if (row !== this.rows - 1) {
        if (across && row < this.rows - 2 && random(1, 100) < 80) {
          across = false;
          pathCol = col - 1;
        } else {
          across = true;
          if (pathCol >= this.columns - 3) pathCol--;
          else if (pathCol === 0) pathCol = 1;
          else if (pathCol < 0) pathCol = 0;
          else pathCol += random(0, 1) === 0 ? 1 : -1;
          col = pathCol;
        }
      }
      const pick = random(0, 1);
      const color = order[pick];
      order[pick] = order[2];
      order[2] = color;
      for (let slot = 0; slot < 3; slot++) {
        this.put({ row: across ? row : row - slot, col: across ? col + slot : col }, color);
      }
      runs.push({ row, col, across });
      row -= across ? 1 : 3;
    }

    const moved = new Set<number>();
    const key = ({ row, col }: Cell) => row * this.columns + col;
    for (const run of runs) {
      const choices: Move[] = [];
      const offer = (from: Cell, to: Cell, destination = to) => {
        const color = this.value(from);
        const neighbor = this.cells[to.row]?.[to.col];
        if (neighbor === undefined || neighbor === color) return;
        if (neighbor !== -1 && (moved.has(key(to)) || !this.fits(from, neighbor, to))) return;
        if (this.fits(to, color, from)) choices.push({ from, to: destination });
      };
      for (let offset = 0; offset < 3; offset++) {
        const row = run.across ? run.row : run.row - 2 + offset;
        const col = run.across ? run.col + offset : run.col;
        const cell = { row, col };
        if (moved.has(key(cell)) || this.value(cell) === -1) continue;
        if (run.across) {
          offer(cell, { row: row + 1, col });
          offer(cell, { row: row - 1, col });
          if (offset === 0) offer(cell, { row, col: col - 1 });
          if (offset === 2) offer(cell, { row, col: col + 1 });
        } else {
          offer(cell, { row, col: col + 1 });
          // The 2.4 generator tests the left neighbor here but records the right one.
          offer(cell, { row, col: col - 1 }, { row, col: col + 1 });
          if (offset === 0) offer(cell, { row: row - 1, col });
          if (offset === 2) offer(cell, { row: row + 1, col });
        }
      }
      if (choices.length > 0) {
        const { from, to } = choices[random(0, choices.length - 1)];
        this.swap(from, to);
        moved.add(key(from));
        moved.add(key(to));
      }
    }
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.columns; col++) {
        const cell = { row, col };
        if (this.value(cell) !== -1) continue;
        const colors = [0, 1, 2].filter(color => this.fits(cell, color));
        this.put(cell, colors[random(0, colors.length - 1)]);
      }
    }
  }

  neighbors(match: Cell): Cell[] {
    const color = this.value(match);
    const matches: Cell[] = [];
    for (const [dr, dc] of [[0, 1], [1, 0]]) {
      const line: Cell[] = [];
      for (const direction of OFFSETS) {
        for (let distance = 1; distance <= 2; distance++) {
          const row = match.row + direction * distance * dr;
          const col = match.col + direction * distance * dc;
          if (this.value({ row, col }) !== color) break;
          line.push({ row, col });
        }
      }
      if (line.length >= 2) matches.push(...line);
    }
    if (matches.length > 0) matches.push(match);
    return matches;
  }

  exchange({ from, to }: Move): Cell[] {
    const first = this.value(from);
    const second = this.value(to);
    const distance = Math.abs(from.row - to.row) + Math.abs(from.col - to.col);
    if (distance !== 1 || !first || !second || first === second) return [];
    this.swap(from, to);
    // The original evaluates the piece dragged by the player first.
    const cleared = this.neighbors(to);
    for (const cell of cleared) this.put(cell, 0);
    const secondMatch = this.neighbors(from);
    for (const cell of secondMatch) this.put(cell, 0);
    cleared.push(...secondMatch);
    if (cleared.length === 0) this.swap(from, to);
    return cleared;
  }
}
