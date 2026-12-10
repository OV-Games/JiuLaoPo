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
    private readonly colorCount = 3,
  ) {
    this.cells = Array.from({ length: rows }, () => Array<number>(columns).fill(-1));
    // Only the original 11x10 three-colour board keeps the verified 2.4
    // generation path (seed parity, including its rare empty cells). Every
    // other board uses a fill that guarantees a coloured cell everywhere,
    // available moves, and no opening triple.
    if (colorCount >= 3 && rows === 11 && columns === 10) this.populate();
    else this.populateSimple();
    const colors = [2, 1, 4];
    for (const row of this.cells) {
      for (let col = 0; col < columns; col++) row[col] = row[col] < 0 ? 0 : colors[row[col]];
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

  // Fill-based generation: no opening triple can form (a cell may only take
  // a colour that fits). A cell can occasionally fit no colour (boxed in by
  // two different pairs, common with two colours), so attempts are only
  // accepted with zero empty cells; retries keep the fewest holes, then the
  // most available moves.
  //
  // The rightmost three columns are planted with a guaranteed solution: in
  // every row the run's left cell is swapped with the cell just left of the
  // run, so swapping it back clears the run. Playing one such move per row
  // opens a full shaft under the stone entry (top-right), so stones can
  // always start falling — a random fill alone leaves ~10% of larger boards
  // with no move touching the entry cells at all.
  private populateSimple(): void {
    const wanted = Math.max(3, Math.floor(this.rows * this.columns / 10));
    const runStart = this.columns - 3;
    let best: number[][] | null = null;
    let bestHoles = Infinity;
    let bestPremade = Infinity;
    let bestShaft = false;
    let bestMoves = -1;
    for (let attempt = 0; attempt < 200; attempt++) {
      for (const row of this.cells) row.fill(-1);
      const reserved = new Set<number>();
      const reserve = (row: number, col: number) => reserved.add(row * this.columns + col);
      for (let row = 0; row < this.rows; row++) {
        const runColor = randomInt(this.random, 0, this.colorCount - 1);
        const others = Array.from({ length: this.colorCount }, (_, color) => color)
          .filter(color => color !== runColor);
        const outsideColor = others[randomInt(this.random, 0, others.length - 1)];
        this.put({ row, col: runStart - 1 }, runColor);
        this.put({ row, col: runStart }, outsideColor);
        this.put({ row, col: runStart + 1 }, runColor);
        this.put({ row, col: runStart + 2 }, runColor);
        reserve(row, runStart - 1);
        reserve(row, runStart);
        reserve(row, runStart + 1);
        reserve(row, runStart + 2);
      }
      let holes = 0;
      for (let row = 0; row < this.rows; row++) {
        for (let col = 0; col < this.columns; col++) {
          if (reserved.has(row * this.columns + col)) continue;
          const fits = Array.from({ length: this.colorCount }, (_, color) => color)
            .filter(color => this.fits({ row, col }, color));
          if (fits.length > 0) this.put({ row, col }, fits[randomInt(this.random, 0, fits.length - 1)]);
          else holes++;
        }
      }
      const premade = this.countPremade();
      const moves = this.countMoves();
      // A planted swap can incidentally clear a neighbouring row's planted
      // cells (vertical line through the swapped columns), so the shaft is
      // only guaranteed when some order of the planted moves clears every
      // run — verified by search, not assumed from construction.
      const shaft = holes === 0 && premade === 0 && this.plantedSolutionExists(runStart);
      const better = holes < bestHoles
        || (holes === bestHoles && (premade < bestPremade
          || (premade === bestPremade && (shaft !== bestShaft ? !bestShaft : moves > bestMoves))));
      if (better) {
        bestHoles = holes;
        bestPremade = premade;
        bestShaft = shaft;
        bestMoves = moves;
        best = this.cells.map(row => row.slice());
      }
      if (shaft && moves >= wanted) break;
    }
    if (best) {
      for (let row = 0; row < this.rows; row++) {
        for (let col = 0; col < this.columns; col++) this.put({ row, col }, best[row][col]);
      }
    }
  }

  private countPremade(): number {
    let triples = 0;
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.columns; col++) {
        const value = this.value({ row, col });
        if (value < 0) continue;
        if (col + 2 < this.columns && value === this.value({ row, col: col + 1 })
          && value === this.value({ row, col: col + 2 })) triples++;
        if (row + 2 < this.rows && value === this.value({ row: row + 1, col })
          && value === this.value({ row: row + 2, col })) triples++;
      }
    }
    return triples;
  }

  private countMoves(): number {
    let moves = 0;
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.columns; col++) {
        if (this.value({ row, col }) < 0) continue;
        for (const [dr, dc] of [[0, 1], [1, 0]]) {
          const from = { row, col };
          const to = { row: row + dr, col: col + dc };
          if (to.row >= this.rows || to.col >= this.columns) continue;
          if (this.value(to) < 0 || this.value(to) === this.value(from)) continue;
          this.swap(from, to);
          if (this.neighbors(to).length > 0 || this.neighbors(from).length > 0) moves++;
          this.swap(from, to);
        }
      }
    }
    return moves;
  }

  private neighborsIn(cells: number[][], match: Cell): Cell[] {
    const at = (row: number, col: number) => cells[row]?.[col] ?? 0;
    const color = at(match.row, match.col);
    const matches: Cell[] = [];
    for (const [dr, dc] of [[0, 1], [1, 0]]) {
      const line: Cell[] = [];
      for (const direction of OFFSETS) {
        for (let distance = 1; distance <= 2; distance++) {
          const row = match.row + direction * distance * dr;
          const col = match.col + direction * distance * dc;
          if (at(row, col) !== color) break;
          line.push({ row, col });
        }
      }
      if (line.length >= 2) matches.push(...line);
    }
    if (matches.length > 0) matches.push(match);
    return matches;
  }

  // Apply one planted swap on a copy; succeeds only if the row's run clears.
  private tryPlantedMove(cells: number[][], row: number, runStart: number): number[][] | null {
    const from = { row, col: runStart };
    const to = { row, col: runStart - 1 };
    const first = cells[from.row]?.[from.col] ?? 0;
    const second = cells[to.row]?.[to.col] ?? 0;
    if (!first || !second || first === second) return null;
    const grid = cells.map(r => r.slice());
    grid[from.row][from.col] = second;
    grid[to.row][to.col] = first;
    const cleared = this.neighborsIn(grid, to);
    for (const cell of cleared) grid[cell.row][cell.col] = 0;
    const secondMatch = this.neighborsIn(grid, from);
    for (const cell of secondMatch) grid[cell.row][cell.col] = 0;
    if (cleared.length === 0 && secondMatch.length === 0) return null;
    if (grid[row][runStart] || grid[row][runStart + 1] || grid[row][runStart + 2]) return null;
    return grid;
  }

  // Exists an order of planted moves that clears every planted run?
  private plantedSolutionExists(runStart: number): boolean {
    const full = (1 << this.rows) - 1;
    const seen = new Set<string>();
    const budget = { left: 4000 };
    const search = (cells: number[][], done: number): boolean => {
      if (done === full) return true;
      if (budget.left-- <= 0) return false;
      const key = done + ':' + cells.map(row => row.join(',')).join('/');
      if (seen.has(key)) return false;
      seen.add(key);
      for (let row = 0; row < this.rows; row++) {
        if (done & (1 << row)) continue;
        const next = this.tryPlantedMove(cells, row, runStart);
        if (next && search(next, done | (1 << row))) return true;
      }
      return false;
    };
    return search(this.cells.map(row => row.slice()), 0);
  }

  /** Best available exchange (most cells cleared), or null when stuck. */
  hintMove(): Move | null {
    let best: Move | null = null;
    let bestCleared = 0;
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.columns; col++) {
        const from = { row, col };
        if (!this.value(from)) continue;
        for (const [dr, dc] of [[0, 1], [1, 0]]) {
          const to = { row: row + dr, col: col + dc };
          if (to.row >= this.rows || to.col >= this.columns) continue;
          if (!this.value(to) || this.value(to) === this.value(from)) continue;
          this.swap(from, to);
          const cleared = this.neighbors(to).length + this.neighbors(from).length;
          this.swap(from, to);
          if (cleared > bestCleared) {
            bestCleared = cleared;
            best = { from, to };
          }
        }
      }
    }
    return best;
  }

  hasMoves(): boolean {
    return this.hintMove() !== null;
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
