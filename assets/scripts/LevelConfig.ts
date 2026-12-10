export interface LevelDefinition {
  name: string;
  rows: number;
  columns: number;
  /** Distinct screw colours in play (2 or 3; the built-in art only has three). */
  colors: number;
  timeLimit: number;
  total: number;
  goal: number;
  reward: number;
}

export interface BoardRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface BoardLayout {
  cellSize: number;
  originX: number;
  originY: number;
}

/**
 * Preliminary six-level ramp. The board keeps the original 640x704 footprint,
 * so early levels use fewer, larger cells and reach the original 2.4 tuning
 * (11x10, three colours, 160 of 200 stones in 60 seconds) only at the end.
 * Goal ratios rise gradually; early goals stay generous on purpose.
 */
export const LEVELS: LevelDefinition[] = [
  { name: '新手引导', rows: 6, columns: 5, colors: 2, timeLimit: 60, total: 60, goal: 30, reward: 20 },
  { name: '初试身手', rows: 7, columns: 6, colors: 2, timeLimit: 60, total: 90, goal: 50, reward: 25 },
  { name: '三色登场', rows: 8, columns: 7, colors: 3, timeLimit: 60, total: 120, goal: 75, reward: 30 },
  { name: '步步紧逼', rows: 9, columns: 8, colors: 3, timeLimit: 60, total: 160, goal: 110, reward: 40 },
  { name: '石雨如织', rows: 10, columns: 9, colors: 3, timeLimit: 60, total: 180, goal: 135, reward: 45 },
  { name: '终局救援', rows: 11, columns: 10, colors: 3, timeLimit: 60, total: 200, goal: 160, reward: 50 },
];

export function levelAt(index: number): LevelDefinition {
  const clamped = Math.max(0, Math.min(LEVELS.length - 1, Math.floor(index)));
  return LEVELS[clamped];
}

/** Largest square cells that fit the level inside the fixed board rectangle, centred. */
export function boardLayout(level: LevelDefinition, rect: BoardRect): BoardLayout {
  const cellSize = Math.min(rect.width / level.columns, rect.height / level.rows);
  return {
    cellSize,
    originX: rect.x + (rect.width - level.columns * cellSize) / 2,
    originY: rect.y + (rect.height - level.rows * cellSize) / 2,
  };
}
